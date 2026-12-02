"""Regression: catalog completeness cannot be inferred from valid output links."""
import json
import shutil
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from test_travel_cli import ROOT, fixture
from travel_track_b.build import audit_build


class PublishedCompletenessTests(unittest.TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.catalog = fixture('04_CATALOG')
        row = self.catalog['entries'][0]
        row.update(implementation_status='implemented', research_status='reviewed',
                   publication_status='published')
        self.page = self.root / row['path']
        self.page.parent.mkdir()
        self.page.write_text('---\nentry_id: PLACE-0001\ndraft: false\n---\nSynthetic\n')
        self.out = self.root / 'public'
        shutil.copytree(ROOT / 'FIXTURES/TRACK_B/build', self.out)

    def audit(self):
        return audit_build(self.root, 'public', self.catalog, {'01-Destination'},
                           ['DRAFT_CANARY'], ['PRIVATE_CANARY'],
                           'https://travel.example.invalid/travel/')

    def kinds(self):
        result = self.audit()
        self.assertEqual(result['status'], 'fail')
        return {row['kind'] for row in result['findings']}

    def test_clean_published_catalog(self):
        self.assertEqual(self.audit()['status'], 'pass')

    def test_unlinked_published_page_missing_everywhere(self):
        (self.out / '01-Destination/Test-Place.html').unlink()
        (self.out / 'index.html').write_text('<html><body>Home</body></html>')
        (self.out / 'static/contentIndex.json').write_text(json.dumps({'index': {'title': 'Home', 'links': []}}))
        (self.out / 'sitemap.xml').write_text('<urlset><url><loc>https://travel.example.invalid/travel/</loc></url></urlset>')
        (self.out / 'index.xml').write_text('<rss><channel><title>Home</title><link>https://travel.example.invalid/travel/</link></channel></rss>')
        self.assertTrue({'published_html_missing', 'published_search_missing',
                         'published_sitemap_missing'} <= self.kinds())

    def test_search_omission_only(self):
        p = self.out / 'static/contentIndex.json'
        index = json.loads(p.read_text())
        del index['01-Destination/Test-Place']
        p.write_text(json.dumps(index))
        self.assertIn('published_search_missing', self.kinds())

    def test_sitemap_omission_only(self):
        (self.out / 'sitemap.xml').write_text('<urlset><url><loc>https://travel.example.invalid/travel/</loc></url></urlset>')
        self.assertIn('published_sitemap_missing', self.kinds())

    def test_published_source_inconsistent_or_missing(self):
        self.page.write_text('---\nentry_id: PLACE-0001\ndraft: true\n---\nSynthetic\n')
        self.assertIn('published_source_inconsistent', self.kinds())
        self.page.unlink()
        self.assertIn('published_source_missing', self.kinds())

    def test_eligible_draft_not_required_in_output(self):
        self.catalog['entries'][0]['publication_status'] = 'eligible'
        self.page.write_text('---\nentry_id: PLACE-0001\ndraft: true\n---\nSynthetic\n')
        (self.out / '01-Destination/Test-Place.html').unlink()
        (self.out / 'index.html').write_text('<html><body>Home</body></html>')
        (self.out / 'static/contentIndex.json').write_text(json.dumps({'index': {'title': 'Home', 'links': []}}))
        (self.out / 'sitemap.xml').write_text('<urlset><url><loc>https://travel.example.invalid/travel/</loc></url></urlset>')
        (self.out / 'index.xml').write_text('<rss><channel><title>Home</title><link>https://travel.example.invalid/travel/</link></channel></rss>')
        self.assertEqual(self.audit()['status'], 'pass')
