// ============================================================================
// ENGINEERING JOURNAL — TECHNICAL WRITING & IMPLEMENTATION BREAKDOWNS
// Add articles to `articles` below. Code blocks and structured sections render
// cleanly on `/journal/:slug`.
// ============================================================================

export const journalCategories = [
  "Machine Learning",
  "Deep Learning",
  "Generative AI",
  "MLOps",
  "Backend Engineering",
  "Data Science",
  "Engineering Lessons",
]

export const journalData = {
  eyebrow: "Engineering Journal",
  title: "Technical Writing & Field Notes",
  subtitle:
    "Implementation breakdowns, evaluation notes, architecture decisions, and engineering lessons drawn from real projects. Articles will be published here as drafts are finalized.",

  // Published articles go here.
  // Empty state is displayed intentionally until real articles are written.
  articles: [
    /*
    // ARTICLE TEMPLATE — copy and populate with your own writing:
    {
      slug: "random-forest-churn-tradeoffs",
      title: "Evaluating a Churn Classifier Beyond Accuracy",
      description: "Notes on precision, recall, and ROC-AUC from building the Customer Churn Prediction service.",
      category: "Machine Learning",
      date: "2026-12-21",
      readingTime: "6 min read",
      coverImage: null,
      tags: ["Scikit-learn", "Evaluation", "FastAPI"],
      relatedProjects: ["customer-churn-prediction"],
      githubLinks: [],
      // Structured markdown-like blocks supported by the article reader:
      // { type: "heading", level: 2 | 3, text: "..." }
      // { type: "paragraph", text: "..." }
      // { type: "list", items: ["..."] }
      // { type: "code", language: "python", filename: "eval.py", code: "..." }
      // { type: "callout", title: "Note", text: "..." }
      // { type: "diagram", caption: "...", content: "ASCII or text flow diagram" }
      content: [
        { type: "paragraph", text: "Write your real technical notes here." },
      ],
    },
    */
  ],

  upcomingDraftTopics: [
    "Precision vs. recall trade-offs from Customer Churn Prediction",
    "Containerizing FastAPI + Streamlit with Docker Compose",
    "Implementation lessons from LinkBrandAI and CODERING",
  ],
}

export function getArticleBySlug(slug) {
  return journalData.articles.find((a) => a.slug === slug) ?? null
}
