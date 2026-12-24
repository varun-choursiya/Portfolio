// ============================================================================
// PROJECTS DATA — ENGINEERING CASE STUDIES
// Leave unverified fields as `null` or `[]` so nothing is fabricated.
// Add real screenshots under `public/projects/` and reference them as
// "/projects/your-image.png".
// ============================================================================

export const projects = [
  {
    slug: "customer-churn-prediction",
    index: "01",
    title: "Customer Churn Prediction",
    tagline: "Containerized Random Forest churn service with FastAPI, Streamlit, and Docker Compose.",
    category: "Machine Learning & MLOps",
    kind: "Prototype",
    status: "Completed",
    date: null, // Editable placeholder
    featured: true,
    coverVariant: "ml-pipeline",
    coverLabel: "CHURN / MLOPS",
    stack: [
      "Python",
      "Scikit-learn",
      "Random Forest",
      "FastAPI",
      "Streamlit",
      "Docker",
      "Docker Compose",
    ],
    repoUrl: null, // Editable placeholder: add verified GitHub repo URL
    liveUrl: null, // Editable placeholder: add hosted demo URL if deployed
    overview:
      "A two-service machine learning application pairing a Random Forest classifier with a FastAPI inference backend and a Streamlit user interface, orchestrated through Docker and Docker Compose.",
    problemStatement:
      "Predict customer churn as an end-to-end ML systems problem where API design, reproducible packaging, and honest metric interpretation matter as much as fitting a model.",
    whyItMatters:
      "On imbalanced churn datasets, relying on raw accuracy hides missed churners and costly false positives. Framing predictions with precision, recall, F1, and ROC-AUC makes model trade-offs transparent before anything approaches real business decisions.",
    implementation:
      "Implemented a Scikit-learn Random Forest binary classification workflow, wrapped inference inside a FastAPI service, built an interactive Streamlit client communicating with the API, and packaged both services with Docker and Docker Compose.",
    contribution: null,
    architecture: {
      summary:
        "Decoupled two-container setup separating model inference (FastAPI) from user interaction (Streamlit) so either layer can evolve or be replaced independently.",
      layers: [
        {
          name: "Model Layer",
          detail: "Random Forest classifier trained with Scikit-learn for binary churn prediction.",
        },
        {
          name: "Inference API",
          detail: "FastAPI backend exposing structured prediction endpoints.",
        },
        {
          name: "Client UI",
          detail: "Streamlit interface sending input records to the FastAPI service.",
        },
        {
          name: "Orchestration",
          detail: "Docker and Docker Compose for consistent multi-service local execution.",
        },
      ],
    },
    metrics: {
      model: "Random Forest",
      headline: "Verified Offline Evaluation Metrics",
      values: [
        { label: "Accuracy", value: "0.7630", note: "Overall share of correct predictions." },
        { label: "Precision", value: "0.5392", note: "Share of flagged accounts that churned." },
        { label: "Recall", value: "0.7353", note: "Share of actual churners captured." },
        { label: "F1-score", value: "0.6222", note: "Harmonic mean of precision and recall." },
        { label: "ROC-AUC", value: "0.8356", note: "Ranking separation across thresholds." },
      ],
      tradeoffNote:
        "The model favors recall (0.7353) over precision (0.5392), catching nearly three-quarters of actual churners while producing a meaningful false-positive rate (about 46% of flagged accounts may not churn). ROC-AUC (0.8356) indicates solid ranking behavior, while accuracy (0.7630) alone masks class imbalance. Before production use, thresholds would need tuning against real retention costs.",
    },
    technicalDecisions: [
      {
        title: "Separating FastAPI from Streamlit",
        detail:
          "Keeping model loading and request validation behind FastAPI decouples inference from UI code and allows other clients to consume the same API.",
      },
      {
        title: "Docker Compose orchestration",
        detail:
          "Standardizes environment dependencies and container networking across development machines.",
      },
    ],
    challenges: [],
    learnings: [
      "Accuracy alone obscures precision–recall trade-offs in imbalanced classification problems.",
      "Separating inference and UI containers clarifies API contracts and debugging.",
    ],
    futureImprovements: [
      "Add threshold optimization curves tied to explicit false-positive / false-negative cost assumptions.",
      "Document dataset provenance, preprocessing pipeline steps, and automated API tests.",
    ],
    screenshots: [],
    notes: null,
  },
  {
    slug: "truzon-solar-crm",
    index: "02",
    title: "Truzon Solar CRM",
    tagline: "Deployed full-stack business CRM web application.",
    category: "Full-Stack Business Application",
    kind: "Deployed",
    status: "Deployed",
    date: null,
    featured: true,
    coverVariant: "grid-crm",
    coverLabel: "TRUZON / CRM",
    stack: ["Web Application"], // Editable placeholder: add exact verified stack
    repoUrl: null,
    liveUrl: "https://truzon-solarcrm.vercel.com",
    overview:
      "Truzon Solar CRM is a deployed full-stack business CRM web application.",
    problemStatement: null,
    whyItMatters: null,
    implementation: null,
    contribution: null,
    architecture: {
      summary: null,
      layers: [],
    },
    technicalDecisions: [],
    challenges: [],
    learnings: [],
    futureImprovements: [],
    metrics: null,
    screenshots: [],
    notes: null,
  },
  {
    slug: "re-set",
    index: "03",
    title: "RE:SET",
    tagline: "Android productivity and life-management application.",
    category: "Android Application",
    kind: "In Development",
    status: "In Development",
    date: null,
    featured: true,
    coverVariant: "flow-mobile",
    coverLabel: "RE:SET / ANDROID",
    stack: ["Android"], // Editable placeholder: add verified Android stack
    repoUrl: null,
    liveUrl: null,
    overview:
      "RE:SET is an Android productivity and life-management application featuring notification controls and sound preferences.",
    problemStatement: null,
    whyItMatters: null,
    implementation: null,
    contribution: null,
    architecture: {
      summary: null,
      layers: [],
    },
    technicalDecisions: [
      {
        title: "Notifications & Sound Preferences",
        detail:
          "Included notification handling and sound preference controls as core implemented features.",
      },
    ],
    challenges: [],
    learnings: [],
    limitations: [
      "Health Connect synchronization is not represented as universally complete or bug-free.",
      "Home-screen widgets are not part of the current implementation.",
    ],
    futureImprovements: [
      "Stabilize and document verified Health Connect synchronization edge cases.",
      "Add verified architecture breakdown, screenshots, and repository link once finalized.",
    ],
    metrics: null,
    screenshots: [],
    notes: null,
  },
  {
    slug: "codering",
    index: "04",
    title: "CODERING",
    tagline: "Web-based multi-language online code editor and execution tool.",
    category: "Developer Tool",
    kind: "Prototype",
    status: "Completed",
    date: "Nov 2025 – Dec 2025",
    featured: true,
    coverVariant: "code-system",
    coverLabel: "CODERING / EDITOR",
    stack: ["React", "Node.js", "C/C++", "Python", "REST APIs"],
    // Note: Older link referenced `github.com/varun-chourasia/CodeRing` (different spelling).
    // Kept null until verified under `varun-choursiya`.
    repoUrl: null,
    liveUrl: null,
    overview:
      "A browser-based code editor supporting compilation and execution of C, C++, and Python through backend REST APIs, complete with syntax highlighting and live error logs.",
    problemStatement:
      "Provide a lightweight browser environment to write, compile, and run C, C++, and Python snippets without configuring local compilers.",
    whyItMatters:
      "Reducing setup friction helps students and developers quickly test snippets, verify syntax, and debug compiler errors directly in the browser.",
    implementation:
      "Built a responsive React frontend with syntax highlighting and error-output display, paired with Node.js REST APIs that coordinate code compilation, execution, and output streaming.",
    contribution:
      "Built the React editor interface, backend execution APIs, and live compilation/runtime error reporting flow.",
    architecture: {
      summary:
        "Client-server architecture connecting a React editor UI to Node.js REST APIs handling compilation, execution, and output delivery.",
      layers: [
        {
          name: "Editor Frontend",
          detail: "React UI with syntax highlighting and live error logs.",
        },
        {
          name: "Execution Backend",
          detail: "REST APIs running C, C++, and Python snippets and returning structured output.",
        },
      ],
    },
    technicalDecisions: [],
    challenges: [],
    learnings: [],
    futureImprovements: [
      "Add sandboxed container isolation, execution resource limits, and verified repository link.",
    ],
    metrics: null,
    screenshots: [],
    notes: "Repository link is pending verification under github.com/varun-choursiya.",
  },
  {
    slug: "linkbrand-ai",
    index: "05",
    title: "LinkBrandAI",
    tagline: "Generative AI LinkedIn optimization and ATS scoring web app.",
    category: "Generative AI Application",
    kind: "Prototype",
    status: "In Development",
    date: "Dec 2025 – Present",
    featured: true,
    coverVariant: "genai-nodes",
    coverLabel: "LINKBRAND / GENAI",
    stack: ["React", "Google Gemini API", "REST API", "Rapid API"],
    repoUrl: "https://github.com/varun-choursiya/LinkBrandAI",
    liveUrl: null,
    overview:
      "A full-stack Generative AI application built with React and the Google Gemini API to generate SEO-oriented LinkedIn profile content and posts, alongside a resume parser and ATS scoring module.",
    problemStatement:
      "Help candidates compare resumes against target job descriptions and refine LinkedIn positioning in a more structured, repeatable workflow.",
    whyItMatters:
      "Purely open-ended LLM rewriting lacks feedback. Pairing generation with resume-to-JD scoring gives users concrete signals on missing keywords and alignment.",
    implementation:
      "Implemented the React frontend, Gemini API generation workflows, a Resume Parser and ATS Scorer module, and Rapid API integration for job insights and career-matching recommendations.",
    contribution:
      "Developed the React interface, Gemini API prompts/flows, ATS scoring module, and Rapid API integration.",
    architecture: {
      summary:
        "Frontend-driven web application combining LLM generation via Google Gemini API with external career data fetched through REST APIs / Rapid API.",
      layers: [
        {
          name: "Frontend UI",
          detail: "React interface for profile/post generation and resume-to-JD review.",
        },
        {
          name: "Generative Layer",
          detail: "Google Gemini API producing tailored profile summaries and posts.",
        },
        {
          name: "Scoring Module",
          detail: "Resume parser and ATS scorer benchmarking resumes against job descriptions.",
        },
        {
          name: "External Data",
          detail: "Rapid API integration for job insights and career matching.",
        },
      ],
    },
    technicalDecisions: [
      {
        title: "Pairing rewriting with ATS benchmarking",
        detail:
          "Combines generative editing with structured keyword-alignment feedback rather than relying on unguided LLM outputs alone.",
      },
    ],
    challenges: [],
    learnings: [],
    futureImprovements: [
      "Add deployment hosting, structured evaluation of parsing accuracy, and live screenshots.",
    ],
    metrics: null,
    screenshots: [],
    notes: null,
  },
  {
    slug: "bharatmandi-intelligence",
    index: "06",
    title: "BharatMandi Intelligence",
    tagline: "Case study details pending verification and documentation.",
    category: "Applied AI / Data Project",
    kind: "Draft",
    status: "Planned",
    date: null,
    featured: true,
    coverVariant: "data-stream",
    coverLabel: "BHARATMANDI / DRAFT",
    stack: [], // Editable placeholder: populate verified stack only
    repoUrl: null,
    liveUrl: null,
    overview:
      "Reserved case-study entry for BharatMandi Intelligence. Implementation details, verified technology stack, architecture, and links will be added once confirmed.",
    problemStatement: null,
    whyItMatters: null,
    implementation: null,
    contribution: null,
    architecture: {
      summary: null,
      layers: [],
    },
    technicalDecisions: [],
    challenges: [],
    learnings: [],
    futureImprovements: [],
    metrics: null,
    screenshots: [],
    notes:
      "No unverified metrics, features, or claims are published here. Populate verified details in src/data/projects.js.",
  },
]

export const archivedProjects = [
  {
    slug: "face-recognition-cv",
    index: "A1",
    title: "Face Recognition System (Controlled Dataset)",
    tagline: "Controlled-dataset computer vision experiment using OpenCV and CNNs.",
    category: "Computer Vision · Archived Project",
    kind: "Prototype",
    status: "Archived",
    date: "Jan 2026 – Feb 2026",
    featured: false,
    coverVariant: "vision-matrix",
    coverLabel: "CV / ARCHIVE",
    stack: ["Python", "OpenCV", "CNNs", "Deep Learning"],
    repoUrl: "https://github.com/varun-choursiya/Criminal-face-detection",
    liveUrl: null,
    overview:
      "An earlier academic computer vision exercise exploring face detection and matching against a small, controlled reference dataset using OpenCV and a CNN-based deep learning pipeline.",
    problemStatement:
      "Explore how face detection, CNN feature matching thresholds, and OpenCV video processing pipelines behave on controlled test inputs.",
    whyItMatters:
      "Understanding threshold trade-offs and failure modes in visual recognition builds grounding in why controlled-dataset accuracy does not translate automatically to unconstrained real-world settings.",
    implementation:
      "Implemented the OpenCV frame-capture pipeline, CNN-based matching workflow, and manual threshold-tuning experiments against a local reference set.",
    contribution:
      "Built the OpenCV preprocessing pipeline, matching workflow, and threshold evaluation scripts.",
    architecture: {
      summary:
        "OpenCV frame capture feeding a CNN representation step and distance-threshold comparison against a local reference image set.",
      layers: [
        { name: "Input Pipeline", detail: "OpenCV frame extraction and preprocessing." },
        { name: "Model Layer", detail: "CNN-based deep learning representation and comparison." },
        { name: "Thresholding", detail: "Distance threshold tuning between false accepts and misses." },
      ],
    },
    technicalDecisions: [],
    challenges: [],
    learnings: [
      "Matching thresholds directly trade off false positives against false negatives.",
      "Controlled-dataset behavior does not generalize reliably to unconstrained environments.",
    ],
    limitations: [
      "Tested only on a controlled dataset — not validated for real-world deployment, law enforcement, or criminal identification.",
      "Face recognition pipelines are sensitive to lighting, pose, occlusion, dataset size, and demographic bias.",
      "Kept in the archive strictly as a foundational OpenCV and CNN learning project.",
    ],
    futureImprovements: [],
    metrics: null,
    screenshots: [],
    notes:
      "The repository URL preserves the original GitHub repository name for link accuracy; the project is framed here as an educational computer vision prototype.",
  },
]

export const allProjects = [...projects, ...archivedProjects]

export function getProjectBySlug(slug) {
  return allProjects.find((p) => p.slug === slug) ?? null
}
