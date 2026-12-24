// ============================================================================
// SITE CONFIGURATION & PROFILE DATA — VARUN CHOURSIYA
// Single editable source for positioning, navigation, education, and contact.
// ============================================================================

export const site = {
  brand: "Varun Choursiya",
  brandShort: "VC",
  roleTitle: "Python Developer | AI/ML Engineer | Software Developer",
  positioning: "Building practical software, intelligent systems, and open-source solutions.",
  domain: "https://www.varunchoursiya.dev",
  githubUsername: "varun-choursiya",
  githubUrl: "https://github.com/varun-choursiya",
  linkedinUrl: "https://www.linkedin.com/in/varun-choursiya-62b255266/",
  email: "chourasiavarun16@gmail.com",
  location: "Indore, Madhya Pradesh, India",
  resumePath: "/Varun_Choursiya_Resume.pdf",

  nav: [
    { label: "Home", href: "/#home", sectionId: "home" },
    { label: "About", href: "/#about", sectionId: "about" },
    { label: "Projects", href: "/#projects", sectionId: "projects" },
    { label: "Open Source", href: "/#open-source", sectionId: "open-source" },
    { label: "Publications", href: "/#publications", sectionId: "publications" },
    { label: "Contact", href: "/#contact", sectionId: "contact" },
  ],

  hero: {
    name: "Varun Choursiya",
    title: "Python Developer | AI/ML Engineer | Software Developer",
    headline: "Building Intelligent Systems. Engineering Practical Solutions.",
    supportingText:
      "I build software and AI/ML solutions that solve practical problems, explore emerging technologies, and contribute to the developer ecosystem.",
    portrait: "/portrait.jpg",
    portraitAlt:
      "Studio portrait of Varun Choursiya, Python Developer and AI/ML Engineer, with a dark monitor reading Build. Learn. Grow.",
    portraitWidth: 1024,
    portraitHeight: 1024,
    primaryCta: { label: "Explore My Work", href: "/#projects" },
    secondaryCta: { label: "Let's Connect", href: "/#contact" },
  },

  about: {
    eyebrow: "About",
    title: "Focused on building reliable software and practical ML systems.",
    paragraphs: [
      "I completed my B.Tech in Computer Science and Engineering at Sushila Devi Bansal College of Engineering, Indore (2022–2026). My engineering focus centers on Python development, machine learning pipelines, and full-stack software engineering.",
      "Across coursework and personal builds, I prioritize taking projects beyond isolated notebooks — designing APIs, evaluating models honestly against real trade-offs, packaging services with Docker, and shipping clean interfaces people can actually use.",
      "I am actively building toward open-source contributions in the Python ecosystem and sharing technical write-ups as my projects and experiments mature. My objective is straightforward: keep sharpening core engineering fundamentals while contributing to dependable software and applied AI systems.",
    ],
    facts: [
      { label: "Name", value: "Varun Choursiya" },
      { label: "Primary Focus", value: "Python · AI/ML · Software Engineering" },
      { label: "Education", value: "B.Tech CSE (2022–2026)" },
      { label: "Institution", value: "SDBCE, Indore" },
      { label: "Location", value: "Indore, Madhya Pradesh, India" },
      { label: "CGPA", value: "7.88 / 10" },
    ],
  },

  education: {
    eyebrow: "Education",
    title: "Academic Background",
    institution: "Sushila Devi Bansal College of Engineering, Indore",
    degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
    duration: "2022 – 2026",
    cgpa: "7.88 / 10",
    summary:
      "Undergraduate foundation across core computer science, applied deep learning, natural language processing, and relational database systems.",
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
    {
      icon: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/varun-choursiya-62b255266/",
    },
    { icon: "mail", label: "Email", href: "mailto:chourasiavarun16@gmail.com" },
  ],

  contact: {
    eyebrow: "Contact",
    title: "Let's Connect",
    subtitle:
      "Open to Python development, AI/ML engineering, and software engineering roles, project collaborations, and technical conversations.",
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
    tagline: "Python Developer · AI/ML Engineer · Software Developer",
    copyright: "Varun Choursiya. Built with React, Vite & Tailwind CSS.",
  },
}
