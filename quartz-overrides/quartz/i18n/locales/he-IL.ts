import { Translation } from "./definition"
import enUs from "./en-US"

export default {
  ...enUs,
  propertyDefaults: { title: "ללא כותרת", description: "אין תיאור" },
  components: {
    ...enUs.components,
    callout: {
      note: "הערה",
      abstract: "תקציר",
      info: "מידע",
      todo: "לביצוע",
      tip: "טיפ",
      success: "הצלחה",
      question: "שאלה",
      warning: "אזהרה",
      failure: "כישלון",
      danger: "סכנה",
      bug: "תקלה",
      example: "דוגמה",
      quote: "ציטוט",
    },
    backlinks: { title: "קישורים לדף", noBacklinksFound: "אין קישורים לדף" },
    themeToggle: { lightMode: "מצב בהיר", darkMode: "מצב כהה" },
    explorer: { title: "תוכן האתר" },
    footer: { createdWith: "נבנה באמצעות" },
    graph: { title: "מפת קישורים" },
    recentNotes: { title: "דפים אחרונים", seeRemainingMore: ({ remaining }) => `עוד ${remaining} דפים ←` },
    transcludes: { transcludeOf: ({ targetSlug }) => `תוכן מתוך ${targetSlug}`, linkToOriginal: "לדף המקורי" },
    search: { title: "חיפוש", searchBarPlaceholder: "חיפוש באתר" },
    tableOfContents: { title: "תוכן עניינים" },
    contentMeta: { readingTime: ({ minutes }) => `${minutes} דקות קריאה` },
  },
  pages: {
    rss: { recentNotes: "דפים אחרונים", lastFewNotes: ({ count }) => `${count} הדפים האחרונים` },
    error: { title: "הדף לא נמצא", notFound: "הדף אינו זמין.", home: "חזרה לדף הבית" },
    folderContent: { folder: "תיקייה", itemsUnderFolder: ({ count }) => `פריטים בתיקייה: ${count}` },
    tagContent: {
      tag: "תגית",
      tagIndex: "אינדקס תגיות",
      itemsUnderTag: ({ count }) => `פריטים עם התגית: ${count}`,
      showingFirst: ({ count }) => `מוצגות ${count} התגיות הראשונות`,
      totalTags: ({ count }) => `סך התגיות: ${count}`,
    },
  },
} satisfies Translation
