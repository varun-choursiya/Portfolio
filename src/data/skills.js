// ============================================================================
// TECHNICAL SKILLS — CATEGORIZED, NO ARBITRARY PERCENTAGE BARS
// Only include technologies demonstrated in projects, coursework, or credentials.
// ============================================================================

export const skillsData = {
  eyebrow: "Technical Skills",
  title: "Tools & Technologies",
  subtitle:
    "Organized by engineering domain rather than arbitrary proficiency scores. Every item reflects coursework, credentials, or hands-on project work.",
  categories: [
    {
      id: "programming",
      title: "Programming",
      icon: "code",
      description: "Core languages used across ML pipelines, scripting, web UIs, and systems code.",
      items: ["Python", "SQL", "JavaScript", "C/C++"],
    },
    {
      id: "data-science",
      title: "Data Science",
      icon: "barChart",
      description: "Data preparation, exploratory analysis, statistical reasoning, and BI reporting.",
      items: ["Pandas", "NumPy", "EDA", "Statistics", "Power BI", "Tableau"],
    },
    {
      id: "machine-learning",
      title: "Machine Learning",
      icon: "cpu",
      description: "Supervised modeling, pipeline design, validation, and error-tradeoff analysis.",
      items: ["Scikit-learn", "Model Evaluation", "Feature Engineering"],
    },
    {
      id: "deep-learning",
      title: "Deep Learning & Computer Vision",
      icon: "layers",
      description: "Neural architectures and controlled-dataset visual recognition workflows.",
      items: ["TensorFlow", "CNNs", "OpenCV"],
    },
    {
      id: "generative-ai",
      title: "Generative AI",
      icon: "sparkles",
      description: "LLM application integration and NLP text workflows.",
      items: ["LLMs", "Gemini API", "NLP"],
      // Editable note: Add "RAG" once a verified RAG project is added to projects.js.
    },
    {
      id: "backend",
      title: "Backend",
      icon: "server",
      description: "API design, model-serving endpoints, and code execution services.",
      items: ["FastAPI", "Flask", "Node.js", "REST APIs"],
    },
    {
      id: "frontend",
      title: "Frontend",
      icon: "layout",
      description: "Responsive single-page interfaces and interactive data/developer tools.",
      items: ["React", "HTML", "CSS"],
    },
    {
      id: "deployment",
      title: "Deployment & Tools",
      icon: "container",
      description: "Containerized multi-service setups, version control, and interactive ML apps.",
      items: ["Docker", "Docker Compose", "Git", "GitHub", "Streamlit"],
    },
  ],
}
