# AI / Codex Working Instructions

## Purpose

This repository is a reusable Hebrew travel knowledge vault. It serves first as an Obsidian vault, second as the content source for a Quartz site, and third as a GitHub repository published with GitHub Pages.

The Markdown vault is the source of truth. Publishing tooling must adapt to the vault, not force a content reorganization.

## Repository map

- `00-Index/`: navigation and thematic indexes.
- `01-Destination/`: destination places and background notes.
- `02-Day-Trips/`: regional/day-trip content.
- `60-Nature/`: nature topics when useful.
- `70-People/`: people who materially explain places or themes.
- `80-Routes/`: routes linking existing place notes in visit order.
- `90-Reference/`: policies, trip facts, decisions and verification queue.
- `Templates/`: canonical note templates.
- `assets/`: publishable images/photos and license registry.
- `quartz-overrides/`: only travel-site customizations over pinned Quartz.
- `scripts/`: local/CI preparation and build scripts.

## Content rules

- Keep Markdown valid in Obsidian and preserve WikiLinks.
- Use English/ASCII-friendly filenames; reader-facing content may be Hebrew.
- Do not invent coordinates, opening hours, ticket prices, ratings, dates or citations.
- Distinguish stable facts from time-sensitive operational information.
- Every substantive note should end with `## מקורות`.
- Tags supplement semantic WikiLinks; they do not replace them.
- Preserve front-matter meaning: `visit_status`, `content_status`, verification dates and `recheck_before_visit` are distinct concepts.

## Images

Follow `90-Reference/Image-and-License-Policy.md`. Do not publish an image unless reuse rights and attribution are known. Keep the central registry in `assets/licenses/images.yml`.

## Quartz / publishing

- Do not commit `.quartz-runtime/` or generated `public/` output.
- Keep Quartz pinned unless an explicit upgrade task validates a newer version.
- Do not move the vault into the runtime. Build scripts create a temporary content copy.
- For layout/configuration changes, validate both Obsidian authoring and rendered RTL pages.

## Scope discipline

Make the smallest change that satisfies the task. Do not rewrite unrelated travel content during tooling work. Before broad renames or link changes, scan affected WikiLinks.
