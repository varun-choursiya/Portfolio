// ============================================================================
// TECHNICAL SKILLS — HONEST PROFICIENCY TIERS, NO PERCENTAGE BARS
// Allowed levels: "Core" | "Working Knowledge" | "Foundational"
// Only include technologies verified in existing projects, coursework, or resume.
// ============================================================================

export const proficiencyLegend = [
  {
    level: "Core",
    description: "Used frequently across projects and technical workflows.",
  },
  {
    level: "Working Knowledge",
    description: "Applied directly in implemented projects or credentials.",
  },
  {
    level: "Foundational",
    description: "Coursework or early hands-on familiarity; actively deepening.",
  },
]

export const skillsData = {
  eyebrow: "Technical Skills",
  title: "Capabilities & Tools",
  subtitle:
    "Grouped by engineering area with honest proficiency tiers rather than arbitrary percentages.",
  categories: [
    {
      id: "programming-data",
      title: "Programming & Data",
      icon: "code",
      description: "Core languages and libraries for data processing, scripting, and querying.",
      items: [
        { name: "Python", level: "Core" },
        { name: "Pandas", level: "Core" },
        { name: "NumPy", level: "Core" },
        { name: "SQL", level: "Working Knowledge" },
        { name: "JavaScript", level: "Working Knowledge" },
        { name: "C / C++", level: "Foundational" },
      ],
    },
    {
      id: "ml-ai",
      title: "Machine Learning & AI",
      icon: "cpu",
      description: "Classical ML, neural modeling, vision pipelines, and LLM integration.",
      items: [
        { name: "Machine Learning", level: "Working Knowledge" },
        { name: "Scikit-learn", level: "Working Knowledge" },
        { name: "TensorFlow", level: "Working Knowledge" },
        { name: "Computer Vision", level: "Working Knowledge" },
        { name: "GenAI / LLM Fundamentals", level: "Working Knowledge" },
        { name: "Deep Learning", level: "Foundational" },
        { name: "NLP", level: "Foundational" },
      ],
    },
    {
      id: "backend-swe",
      title: "Backend & Software Engineering",
      icon: "server",
      description: "APIs, frontend interfaces, version control, and containerized serving.",
      items: [
        { name: "FastAPI", level: "Working Knowledge" },
        { name: "REST APIs", level: "Working Knowledge" },
        { name: "React", level: "Working Knowledge" },
        { name: "Flask", level: "Working Knowledge" },
        { name: "Git & GitHub", level: "Core" },
        { name: "Docker", level: "Foundational" },
        { name: "Docker Compose", level: "Foundational" },
        { name: "Node.js", level: "Foundational" },
      ],
    },
    {
      id: "analytics-viz",
      title: "Analytics & Visualization",
      icon: "barChart",
      description: "Exploratory analysis, dashboards, and interactive ML frontends.",
      items: [
        { name: "Data Analysis", level: "Working Knowledge" },
        { name: "Power BI", level: "Working Knowledge" },
        { name: "Streamlit", level: "Working Knowledge" },
        { name: "Tableau", level: "Foundational" },
      ],
    },
  ],
}
