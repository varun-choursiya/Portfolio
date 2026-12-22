// ============================================================================
// PROJECTS DATA — SINGLE SOURCE OF TRUTH
// Leave unverified fields as `null` or `[]` so nothing is fabricated.
// Add real screenshots under `public/projects/` and reference them as
// "/projects/your-image.png".
// ============================================================================

export const projects = [
  {
    slug: "truzon-solar-crm",
    index: "01",
    title: "Truzon Solar CRM",
    tagline: "Full-stack business CRM web application",
    category: "Full-Stack Business Application",
    status: "Deployed",
    date: null, // Editable placeholder: e.g. "2026"
    featured: true,
    coverVariant: "grid-crm",
    coverLabel: "TRUZON / CRM",
    stack: ["Web Application"], // Editable placeholder: add exact verified stack
    repoUrl: null, // Editable placeholder: add verified GitHub repo URL if public
    liveUrl: "https://truzon-solarcrm.vercel.com",
    overview:
      "Truzon Solar CRM is a deployed full-stack business CRM web application.",
    problemStatement: null,
    contribution: null,
    architecture: {
      summary: null,
      layers: [],
    },
    technicalDecisions: [],
    challenges: [],
    learnings: [],
    metrics: null,
    screenshots: [],
    notes: null, // Add verified stack, architecture notes, and repo URL when ready.
  },
  {
    slug: "re-set",
    index: "02",
    title: "RE:SET",
    tagline: "Android productivity and life-management application",
    category: "Android Productivity & Life-Management Application",
    status: "In Development",
    date: null, // Editable placeholder
    featured: true,
    coverVariant: "flow-mobile",
    coverLabel: "RE:SET / ANDROID",
    stack: ["Android"], // Editable placeholder: add exact verified Android stack (e.g. Kotlin, Jetpack Compose, Room)
    repoUrl: null, // Editable placeholder: add only if verified
    liveUrl: null, // Editable placeholder: add only if verified
    overview:
      "RE:SET is an Android productivity and life-management application featuring notifications and sound preferences.",
    problemStatement: null,
    contribution: null,
    architecture: {
      summary: null,
      layers: [],
    },
    technicalDecisions: [
      {
        title: "Notifications & Sound Preferences",
        detail:
          "Built notification and sound preference controls as core user-facing capabilities.",
      },
    ],
    challenges: [],
    learnings: [],
    limitations: [
      "Health Connect synchronization behavior is not represented as universally complete or bug-free.",
      "Home-screen widgets are not part of the current implementation.",
    ],
    metrics: null,
    screenshots: [],
    notes: null, // Replace stack placeholder with verified Android libraries/languages when confirmed.
  },
  {
    slug: "customer-churn-prediction",
    index: "03",
    title: "Customer Churn Prediction",
    tagline: "End-to-end Random Forest churn prediction service with FastAPI, Streamlit, and Docker Compose",
    category: "Machine Learning & MLOps",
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
    liveUrl: null, // Editable placeholder: add live demo URL if hosted
    overview:
      "A containerized machine learning application pairing a Random Forest classifier with a FastAPI inference backend and a Streamlit frontend, orchestrated using Docker and Docker Compose.",
    problemStatement:
      "Frame customer churn prediction as a practical ML systems problem where serving, reproducibility, and honest metric interpretation matter as much as model training.",
    contribution: null,
    architecture: {
      summary:
        "Decoupled two-service architecture orchestrated with Docker Compose so the model inference API and UI can run consistently across environments.",
      layers: [
        {
          name: "Model Layer",
          detail: "Random Forest classifier trained with Scikit-learn for binary churn prediction.",
        },
        {
          name: "Inference API",
          detail: "FastAPI service exposing structured prediction endpoints.",
        },
        {
          name: "User Interface",
          detail: "Streamlit frontend communicating with the FastAPI backend.",
        },
        {
          name: "Orchestration",
          detail: "Docker and Docker Compose for reproducible multi-container local deployment.",
        },
      ],
    },
    metrics: {
      model: "Random Forest",
      headline: "Verified Offline Evaluation Metrics",
      values: [
        { label: "Accuracy", value: "0.7630", note: "Overall proportion of correct predictions." },
        { label: "Precision", value: "0.5392", note: "Share of predicted churners who actually churned." },
        { label: "Recall", value: "0.7353", note: "Share of actual churners captured by the model." },
        { label: "F1-score", value: "0.6222", note: "Harmonic mean balancing precision and recall." },
        { label: "ROC-AUC", value: "0.8356", note: "Ranking separation across decision thresholds." },
      ],
      tradeoffNote:
        "The model prioritizes recall (0.7353) over precision (0.5392). In churn workflows, that means it catches nearly three-quarters of actual churners at the cost of a noticeable false-positive rate (roughly 46% of flagged accounts may not actually churn). While ROC-AUC (0.8356) indicates solid ranking ability, overall accuracy (0.7630) alone hides class imbalance, and the decision threshold should be tuned against real retention-campaign costs before production use.",
    },
    technicalDecisions: [
      {
        title: "Decoupling FastAPI from Streamlit",
        detail:
          "Keeping inference behind a FastAPI service separates model loading and API validation from UI rendering, allowing other clients to reuse the same backend.",
      },
      {
        title: "Docker Compose orchestration",
        detail:
          "Running the API and UI as separate containers standardizes dependencies and networking for reproducible execution.",
      },
    ],
    challenges: [],
    learnings: [
      "Accuracy can mask precision–recall trade-offs on imbalanced binary classification tasks.",
      "Containerizing inference and UI separately clarifies API contracts and deployment debugging.",
    ],
    screenshots: [],
    notes: null, // Add dataset citation, preprocessing notes, and verified repo URL when confirmed.
  },
  {
    slug: "linkbrand-ai",
    index: "04",
    title: "LinkBrandAI",
    tagline: "AI-powered LinkedIn optimization and ATS scoring web application",
    category: "Generative AI Application",
    status: "In Progress",
    date: "Dec 2025 – Present",
    featured: true,
    coverVariant: "genai-nodes",
    coverLabel: "LINKBRAND / GENAI",
    stack: ["React", "Google Gemini API", "REST API", "Rapid API"],
    repoUrl: "https://github.com/varun-choursiya/LinkBrandAI",
    liveUrl: null, // No verified deployment URL yet
    overview:
      "A full-stack Generative AI application using React and the Google Gemini API to generate SEO-oriented LinkedIn profile content and posts, alongside a resume parser and ATS scoring module.",
    problemStatement:
      "Job seekers and students often struggle to align resumes and LinkedIn profiles with target job descriptions in a structured, repeatable way.",
    contribution:
      "Built the React frontend, Gemini API generation flows, Resume Parser and ATS Scorer module, and Rapid API integration for job insights and career-matching recommendations.",
    architecture: {
      summary:
        "Frontend-driven SaaS workflow integrating LLM generation via the Google Gemini API and external career data through REST APIs / Rapid API.",
      layers: [
        {
          name: "Frontend UI",
          detail: "React interface for profile/post generation and resume-to-JD comparison.",
        },
        {
          name: "Generative Layer",
          detail: "Google Gemini API used for generating SEO-oriented LinkedIn profiles and posts.",
        },
        {
          name: "Evaluation Module",
          detail: "Resume Parser and ATS Scorer benchmarking resumes against job descriptions.",
        },
        {
          name: "External Data",
          detail: "Rapid API integration for real-time job insights and career-matching recommendations.",
        },
      ],
    },
    technicalDecisions: [
      {
        title: "Structured resume-to-JD benchmarking",
        detail:
          "Pairing generative rewriting with an ATS scoring check gives users concrete feedback instead of purely open-ended text output.",
      },
    ],
    challenges: [],
    learnings: [],
    metrics: null,
    screenshots: [],
    notes: null, // LinkBrandAI has no verified deployment URL yet.
  },
  {
    slug: "codering",
    index: "05",
    title: "CODERING",
    tagline: "Web-based multi-language online code editor",
    category: "Developer Tool / Online Code Editor",
    status: "Completed",
    date: "Nov 2025 – Dec 2025",
    featured: true,
    coverVariant: "code-system",
    coverLabel: "CODERING / EDITOR",
    stack: ["React", "Node.js", "C/C++", "Python", "REST APIs"],
    // Note: The previous repo link used `github.com/varun-chourasia/CodeRing`
    // (different username spelling). Left null until verified under `varun-choursiya`.
    repoUrl: null,
    liveUrl: null,
    overview:
      "A web-based online code editor supporting compilation and execution of C, C++, and Python through backend REST APIs, with syntax highlighting and live error logs.",
    problemStatement:
      "Provide a lightweight browser-based environment to write, compile, and run C, C++, and Python snippets without local toolchain setup.",
    contribution:
      "Built the responsive React editor interface with syntax highlighting and live error logs, plus backend APIs for compilation, execution, and output streaming.",
    architecture: {
      summary:
        "Client-server architecture connecting a React editor frontend to Node.js REST APIs handling code compilation, execution, and output delivery.",
      layers: [
        {
          name: "Editor Frontend",
          detail: "Responsive React UI with syntax highlighting and live error logs.",
        },
        {
          name: "Execution Backend",
          detail: "Backend APIs coordinating compilation, execution, and output streaming for C, C++, and Python.",
        },
      ],
    },
    technicalDecisions: [],
    challenges: [],
    learnings: [],
    metrics: null,
    screenshots: [],
    notes:
      "Repository link is pending verification under github.com/varun-choursiya.",
  },
]

export const archivedProjects = [
  {
    slug: "face-recognition-cv",
    index: "A1",
    title: "Face Recognition System (Controlled Dataset)",
    tagline: "Controlled-dataset computer vision experiment with OpenCV and CNNs",
    category: "Computer Vision · Archived Project",
    status: "Archived",
    date: "Jan 2026 – Feb 2026",
    featured: false,
    coverVariant: "vision-matrix",
    coverLabel: "CV / ARCHIVE",
    stack: ["Python", "OpenCV", "CNNs", "Deep Learning"],
    repoUrl: "https://github.com/varun-choursiya/Criminal-face-detection",
    liveUrl: null,
    overview:
      "An earlier academic computer vision project exploring face detection and matching against a small, controlled reference image dataset using OpenCV and a CNN-based deep learning pipeline. It is archived here accurately as an educational computer vision exercise rather than a real-world identification tool.",
    problemStatement:
      "Explore how face detection, embedding/feature matching thresholds, and real-time OpenCV video pipelines behave on a controlled dataset.",
    contribution:
      "Implemented the OpenCV video processing pipeline, CNN-based matching workflow, and threshold tuning experiments on controlled inputs.",
    architecture: {
      summary:
        "Frame capture with OpenCV feeding a CNN-based face recognition pipeline and distance-threshold matching against a local reference set.",
      layers: [
        { name: "Input Pipeline", detail: "OpenCV frame extraction and preprocessing." },
        { name: "Model Layer", detail: "CNN-based deep learning representation and comparison." },
        { name: "Thresholding", detail: "Manual matching-threshold tuning to balance false accepts and misses." },
      ],
    },
    technicalDecisions: [],
    challenges: [],
    learnings: [
      "Matching thresholds trade off false positives against false negatives and require careful validation.",
      "Controlled-dataset performance does not generalize to unconstrained real-world environments.",
    ],
    limitations: [
      "Trained and tested only on a controlled dataset — not validated for real-world deployment, law enforcement, or criminal identification.",
      "Face recognition models are sensitive to lighting, pose, occlusion, dataset size, and demographic bias.",
      "Kept in the archive strictly as a foundational OpenCV and CNN learning project.",
    ],
    metrics: null,
    screenshots: [],
    notes:
      "The repository URL retains its original GitHub repository name for link accuracy; the project is framed accurately here as a controlled-dataset computer vision exercise.",
  },
]

export const allProjects = [...projects, ...archivedProjects]

export function getProjectBySlug(slug) {
  return allProjects.find((p) => p.slug === slug) ?? null
}
