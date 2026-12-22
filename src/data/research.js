// ============================================================================
// RESEARCH & EXPERIMENTS — DATA-DRIVEN, HONEST STATUS TRACKING
// Allowed statuses: "Exploring" | "In Progress" | "Completed" | "Published"
// Never label an experiment "Published" unless it has actually been published.
// ============================================================================

export const researchStatuses = ["Exploring", "In Progress", "Completed", "Published"]

export const researchData = {
  eyebrow: "Research & Experiments",
  title: "Investigations & Applied ML Notes",
  subtitle:
    "Structured space for reproducible ML experiments, ablations, evaluations, and technical reports. Entries are added here only when actual experimental work begins.",

  // Active or completed experiments go here.
  // Empty until real, documented experiments are ready to publish.
  entries: [
    /*
    // ENTRY TEMPLATE — copy and populate with verified work:
    {
      slug: "gridpulse-india-forecasting",
      title: "GridPulse India — Electricity Demand Forecasting",
      status: "Exploring", // "Exploring" | "In Progress" | "Completed" | "Published"
      date: "2026",
      problem: "Short-term electricity demand forecasting problem description.",
      motivation: "Why this problem matters.",
      researchQuestion: "Exact question being investigated.",
      dataset: "Dataset source, date range, and preprocessing notes.",
      methodology: "Models, baselines, validation strategy (e.g. rolling window).",
      experiments: [
        { name: "Baseline", summary: "Describe baseline experiment." },
      ],
      evaluationMetrics: [
        { name: "MAE", value: "TBD" },
      ],
      results: "Verified results only.",
      limitations: ["Document real limitations clearly."],
      futureWork: ["Planned next iterations."],
      repoUrl: null,
      reportUrl: null,
      tags: ["Time Series", "Forecasting"],
    },
    */
  ],

  // Upcoming areas you plan to investigate — strictly shown as planned,
  // never labeled as active research or published work.
  plannedTopics: [
    {
      title: "GridPulse India — Electricity Demand Forecasting",
      focus: "Time-series modeling, baselines, and forecast error analysis",
    },
    {
      title: "Machine Learning & MLOps Experiments",
      focus: "Reproducible evaluation pipelines, threshold calibration, and serving benchmarks",
    },
  ],
}

export function getResearchBySlug(slug) {
  return researchData.entries.find((e) => e.slug === slug) ?? null
}
