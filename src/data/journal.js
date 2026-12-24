// ============================================================================
// PUBLICATIONS — VERIFIED HASHNODE INTEGRATION & TECHNICAL WRITING
// Preserves Hashnode as the original canonical source (no copied articles).
// Supports multiple publications, series, and future articles cleanly.
// `/journal` remains a backward-compatible alias for `/publications`.
// ============================================================================

export const publicationCategories = [
  "Machine Learning",
  "Python Engineering",
  "MLOps",
  "AI & LLM Engineering",
  "Software Architecture",
]

// Backwards-compatible alias
export const journalCategories = publicationCategories

export const publicationsData = {
  eyebrow: "Publications",
  title: "Technical Writing & Beyond The Model",
  subtitle:
    "Published engineering articles on Hashnode covering machine learning in practice, model evaluation, Python systems, and containerized deployment.",

  // Primary external publication
  publication: {
    name: "Beyond The Model",
    platform: "Hashnode",
    author: "Varun Choursiya",
    url: "https://varunstechnotes.hashnode.dev/",
  },

  // Series registry — add new series here as writing expands
  series: [
    {
      slug: "machine-learning-in-practice",
      name: "Machine Learning in Practice",
      publication: "Beyond The Model",
      url: "https://varunstechnotes.hashnode.dev/series/machine-learning-in-practice",
      description:
        "A practical journey through Machine Learning, from understanding fundamental concepts and building predictive models to deploying real-world ML applications. Explore projects, experiments, technical challenges, and lessons learned along the way.",
    },
  ],

  // Verified published articles (external links preserve Hashnode as source of truth)
  articles: [
    {
      slug: "building-an-end-to-end-customer-churn-prediction-system-using-machine-learning-and-docker",
      title:
        "Building an End-to-End Customer Churn Prediction System Using Machine Learning and Docker",
      summary:
        "A practical walkthrough exploring how to frame customer churn prediction, train and evaluate a classification model, expose predictions behind an API, and package the system with Docker.",
      description:
        "A practical walkthrough exploring how to frame customer churn prediction, train and evaluate a classification model, expose predictions behind an API, and package the system with Docker.",
      publication: "Beyond The Model",
      publicationUrl: "https://varunstechnotes.hashnode.dev/",
      platform: "Hashnode",
      author: "Varun Choursiya",
      series: "Machine Learning in Practice",
      seriesUrl: "https://varunstechnotes.hashnode.dev/series/machine-learning-in-practice",
      part: 1,
      totalParts: 1,
      category: "Machine Learning",
      categories: ["Machine Learning", "MLOps"],
      date: "December 21, 2026",
      dateLabel: "Updated Dec 21, 2026",
      isoDate: "2026-12-21",
      readingTime: "5 min read",
      externalUrl:
        "https://varunstechnotes.hashnode.dev/building-an-end-to-end-customer-churn-prediction-system-using-machine-learning-and-docker",
      coverImage: null, // Uses editorial PublicationCover SVG (no custom cover on Hashnode yet)
      tags: ["Machine Learning", "Docker", "MLOps", "Customer Churn"],
      relatedProjects: ["customer-churn-prediction"],
    },
  ],

  upcomingDraftTopics: [
    "More entries in the Machine Learning in Practice series",
    "Python engineering and API design notes",
    "Lessons from building LinkBrandAI and CODERING",
  ],
}

export const journalData = publicationsData

export function matchesPublicationCategory(article, category) {
  if (category === "All") return true
  if (Array.isArray(article.categories)) {
    return article.categories.includes(category)
  }
  return article.category === category
}

export function getPublicationBySlug(slug) {
  return publicationsData.articles.find((a) => a.slug === slug) ?? null
}

export const getArticleBySlug = getPublicationBySlug
