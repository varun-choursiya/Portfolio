// ============================================================================
// SITE CONFIGURATION & PROFILE DATA — VARUN CHOURSIYA
// Single editable module for positioning, navigation, education, and contact.
// ============================================================================

export const site = {
  brand: "Varun Choursiya",
  brandShort: "VC",
  domain: "https://www.varunchoursiya.dev",
  githubUsername: "varun-choursiya",
  githubUrl: "https://github.com/varun-choursiya",
  linkedinUrl: "https://www.linkedin.com/in/varun-choursiya-62b255266/",
  email: "chourasiavarun16@gmail.com",
  location: "Indore, Madhya Pradesh, India",
  resumePath: "/Varun_Choursiya_Resume.pdf",

  nav: [
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/#projects" },
    { label: "Research", href: "/#research" },
    { label: "Journal", href: "/#journal" },
    { label: "Open Source", href: "/#open-source" },
    { label: "Experience", href: "/#experience" },
    { label: "Contact", href: "/#contact" },
  ],

  hero: {
    eyebrow: "Machine Learning Engineer · AI/ML Systems Builder · Applied AI Research Enthusiast",
    headline: "Building Intelligent Systems. Exploring What Comes Next.",
    supportingText:
      "I'm Varun Choursiya, a Computer Science graduate focused on Machine Learning, Applied AI, and production-oriented software engineering. I build practical applications, experiment with intelligent systems, and document what I learn.",
    meta: [
      { label: "Degree", value: "B.Tech CSE · 2022–2026" },
      { label: "Focus", value: "ML · Applied AI · Backend · MLOps" },
      { label: "Based in", value: "Indore, India" },
    ],
    actions: {
      projects: { label: "Explore Projects", href: "/#projects" },
      research: { label: "Research & Writing", href: "/#research" },
      github: { label: "GitHub", href: "https://github.com/varun-choursiya" },
      resume: { label: "Download Resume", href: "/Varun_Choursiya_Resume.pdf" },
    },
  },

  about: {
    eyebrow: "About",
    title: "Engineering systems to understand how they actually work.",
    portrait: "/portrait.jpg",
    portraitAlt: "Portrait of Varun Choursiya",
    paragraphs: [
      "I am a 2026 Computer Science and Engineering graduate from Sushila Devi Bansal College of Engineering, Indore. My work centers on the intersection of Machine Learning, Applied AI, and dependable software engineering.",
      "Rather than stopping at model notebooks or isolated tutorials, I focus on taking ideas through data exploration, modeling, evaluation, backend API design, containerization, and usable interfaces. That habit shapes everything from classical ML pipelines to GenAI tools and full-stack web applications.",
      "Right now, I am deepening my work in MLOps, applied AI experimentation, and technical writing — documenting both what succeeds and where models, data, or engineering choices fall short.",
    ],
    facts: [
      { label: "Name", value: "Varun Choursiya" },
      { label: "Location", value: "Indore, Madhya Pradesh, India" },
      { label: "Education", value: "B.Tech CSE (2022–2026)" },
      { label: "Institution", value: "SDBCE, Indore" },
      { label: "CGPA", value: "7.88 / 10" },
      {
        label: "Interests",
        value: "ML, Deep Learning, GenAI/LLMs, Applied Research, Backend & MLOps",
      },
    ],
  },

  education: {
    eyebrow: "Education",
    title: "Academic Foundation",
    institution: "Sushila Devi Bansal College of Engineering, Indore",
    degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
    duration: "2022 – 2026",
    cgpa: "7.88 / 10",
    summary:
      "Core academic grounding across computer science fundamentals, applied deep learning, natural language processing, and relational databases.",
    coursework: [
      "Applied Deep Learning",
      "Natural Language Processing (NLP)",
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Software Engineering",
    ],
  },

  socials: [
    { icon: "github", label: "GitHub", href: "https://github.com/varun-choursiya" },
    { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/varun-choursiya-62b255266/" },
    { icon: "mail", label: "Email", href: "mailto:chourasiavarun16@gmail.com" },
  ],

  contact: {
    eyebrow: "Contact",
    title: "Start a conversation",
    subtitle:
      "Open to Machine Learning Engineering, AI/ML Systems, Data Science, and Software Engineering opportunities, technical collaborations, and research discussions.",
    details: [
      {
        icon: "mail",
        label: "Email",
        value: "chourasiavarun16@gmail.com",
        href: "mailto:chourasiavarun16@gmail.com",
      },
      {
        icon: "linkedin",
        label: "LinkedIn",
        value: "linkedin.com/in/varun-choursiya-62b255266",
        href: "https://www.linkedin.com/in/varun-choursiya-62b255266/",
      },
      {
        icon: "github",
        label: "GitHub",
        value: "github.com/varun-choursiya",
        href: "https://github.com/varun-choursiya",
      },
      {
        icon: "mapPin",
        label: "Location",
        value: "Indore, Madhya Pradesh, India",
        href: null,
      },
    ],
  },

  footer: {
    tagline: "Machine Learning, Applied AI, and software engineering.",
    copyright: "Varun Choursiya. Built with React, Vite & Tailwind CSS.",
  },
}
