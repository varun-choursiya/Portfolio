// ============================================================================
// SINGLE SOURCE OF TRUTH FOR PORTFOLIO CONTENT - VARUN CHOURSIYA
// ============================================================================

export const content = {
  // Brand shown in the navbar (top-left)
  brand: "VARUN CHOURSIYA",

  // Navigation links
  nav: [
    { label: "Home", href: "#home" },
    { label: "Capabilities", href: "#services" },
    { label: "About & Skills", href: "#about" },
    { label: "Projects", href: "#portfolio" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ],

  // Hero section
  hero: {
    greeting: "Hello, I am",
    name: "Varun Choursiya",
    role: "AI/ML Developer & Data Analyst",
    badge: "B.Tech CSE '26 | Seeking AI/ML & Data Science Roles",
    bio: "Hands-on experience building GenAI SaaS products, computer vision systems, and full-stack developer tools. Finalist at Hackatron Infotsav '25 with 10+ certifications across ML, Data Analytics, and Cloud AI.",
    image: "/portrait.png",
    imageAlt: "Portrait of Varun Choursiya - AI/ML Developer & Data Analyst",
    primaryCta: { label: "Contact Me", href: "#contact" },
    secondaryCta: { label: "Download CV", href: "/Varun_Choursiya_Resume.pdf" },
    projectsCta: { label: "View Projects", href: "#portfolio" },
    githubCta: { label: "GitHub Profile", href: "https://github.com/varun-choursiya" },
  },

  // Header button (top-right)
  headerCta: { label: "Get In Touch", href: "#contact" },

  // Social links
  socials: [
    { icon: "github", label: "GitHub", href: "https://github.com/varun-choursiya" },
    { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/varun-choursiya-62b255266/" },
    { icon: "mail", label: "Email", href: "mailto:chourasiavarun16@gmail.com" },
    { icon: "phone", label: "Phone", href: "tel:+919303628140" },
  ],

  // Stats card shown under the hero buttons
  stats: [
    { value: "7.88 / 10", label: "B.Tech CSE CGPA" },
    { value: "3+", label: "Full-Stack AI Projects" },
    { value: "10+", label: "Certifications" },
    { value: "Finalist", label: "Infotsav '25 Hackathon" },
  ],

  // ---------------------------------------------------------------------------
  // SERVICES / CAPABILITIES SECTION
  // ---------------------------------------------------------------------------
  services: {
    eyebrow: "Specializations",
    title: "Capabilities & Technical Expertise",
    subtitle:
      "Bridging Machine Learning research and practical engineering to build scalable AI systems, data analytics pipelines, and developer tools.",
    items: [
      {
        icon: "sparkles",
        title: "Generative AI & LLMs",
        description:
          "Developing GenAI SaaS applications using Google Gemini API, OpenAI, Prompt Engineering, ATS resume benchmarking, and automated content generation.",
        tags: ["Google Gemini AI", "LLMs", "Prompt Engineering", "GenAI SaaS"],
      },
      {
        icon: "eye",
        title: "Computer Vision & Deep Learning",
        description:
          "Designing real-time face recognition and identification systems with OpenCV and Convolutional Neural Networks (CNNs), optimizing video pipelines for low-latency inference.",
        tags: ["OpenCV", "CNNs", "Deep Learning", "TensorFlow"],
      },
      {
        icon: "code",
        title: "Full-Stack Web Development",
        description:
          "Building responsive React frontends, Node.js execution engines, live syntax highlighting, and secure backend APIs for real-time code compilation and execution.",
        tags: ["React.js", "Node.js", "JavaScript", "REST APIs"],
      },
      {
        icon: "barChart",
        title: "Data Analytics & BI",
        description:
          "Crafting interactive Power BI and Tableau dashboards, performing Exploratory Data Analysis (EDA), statistical analysis, and designing ETL data pipelines.",
        tags: ["Power BI", "Tableau", "Pandas", "NumPy", "EDA"],
      },
      {
        icon: "cpu",
        title: "Backend & Microservices",
        description:
          "Developing lightweight, high-performance REST APIs with Flask and FastAPI to compile and stream outputs for C, C++, and Python backend services.",
        tags: ["Python", "Flask", "FastAPI", "C/C++", "Rapid API"],
      },
      {
        icon: "database",
        title: "Databases & Data Engineering",
        description:
          "Managing relational databases, designing normalized database schemas, and writing optimized queries in Oracle, SQLite, and MySQL.",
        tags: ["SQL", "Oracle", "MySQL", "SQLite", "ETL"],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // ABOUT & EXPANDED SKILLS SECTION
  // ---------------------------------------------------------------------------
  about: {
    eyebrow: "About me",
    title: "Passionate AI/ML Developer & Data Analyst",
    image: "/portrait.png",
    imageAlt: "Varun Choursiya",
    paragraphs: [
      "I'm Varun Choursiya, a Computer Science Engineering student (B.Tech CSE, 2022–2026) at Sushila Devi Bansal College of Engineering, Indore. I specialize in building Intelligent Systems, Generative AI SaaS applications, and Data Analytics solutions.",
      "My hands-on experience spans developing real-time face detection models with OpenCV/CNNs, full-stack GenAI tools leveraging Google Gemini AI, and web-based multi-language code execution platforms. I am an active Kaggle contributor and hold 10+ certifications across Machine Learning, Data Analytics, and Cloud AI.",
      "I excel at applying Data Structures & Algorithms, deep learning architectures, and modern web frameworks to convert complex technical problems into user-centric software.",
    ],
    info: [
      { label: "Name", value: "Varun Choursiya" },
      { label: "Degree", value: "B.Tech CSE (2022 – 2026)" },
      { label: "Institute", value: "SDBCE, Indore, MP" },
      { label: "CGPA", value: "7.88 / 10" },
      { label: "Email", value: "chourasiavarun16@gmail.com" },
      { label: "Phone", value: "+91 9303628140" },
      { label: "Location", value: "Indore, MP, India" },
      { label: "Target Roles", value: "AI / ML / Data Science / Full-Stack" },
    ],
    skillsCategories: [
      { id: "all", label: "All Skills" },
      { id: "aiml", label: "Machine Learning & AI" },
      { id: "analytics", label: "Data Analytics & BI" },
      { id: "dev", label: "Languages & Databases" },
      { id: "tools", label: "Tools & Deployment" },
    ],
    skills: [
      // AI / Machine Learning
      { name: "Deep Learning & CNNs", level: 90, category: "aiml", highlight: "OpenCV, Architecture Tuning" },
      { name: "Generative AI & LLMs", level: 88, category: "aiml", highlight: "Google Gemini AI, Prompting" },
      { name: "TensorFlow & Keras", level: 85, category: "aiml", highlight: "Model Training & Evaluation" },
      { name: "Scikit-learn", level: 90, category: "aiml", highlight: "Classification & Regression" },
      { name: "Natural Language Processing (NLP)", level: 84, category: "aiml", highlight: "Text Parsing, ATS Scoring" },
      { name: "Computer Vision (OpenCV)", level: 88, category: "aiml", highlight: "Face Match & Video Streams" },
      
      // Data Analytics & BI
      { name: "Power BI (Advanced)", level: 92, category: "analytics", highlight: "DAX, Interactive Dashboards" },
      { name: "Tableau", level: 85, category: "analytics", highlight: "Simplilearn Certified" },
      { name: "Pandas & NumPy", level: 92, category: "analytics", highlight: "Data Manipulation & Cleaning" },
      { name: "EDA & Feature Engineering", level: 88, category: "analytics", highlight: "Statistical Insights" },
      { name: "ETL Pipelines & Statistical Analysis", level: 86, category: "analytics", highlight: "Data Ingestion & Prep" },

      // Languages & Databases
      { name: "Python", level: 95, category: "dev", highlight: "Core ML, Data Science & APIs" },
      { name: "JavaScript & React.js", level: 85, category: "dev", highlight: "Modern SPA & Dynamic UIs" },
      { name: "SQL (Oracle, MySQL, SQLite)", level: 88, category: "dev", highlight: "Oracle Databases Certified" },
      { name: "C & C++", level: 82, category: "dev", highlight: "Low-level Logic & Engine APIs" },
      { name: "HTML5 / CSS3 / Tailwind", level: 90, category: "dev", highlight: "Responsive Modern Web" },

      // Tools & Deployment
      { name: "Git & GitHub", level: 90, category: "tools", highlight: "Version Control & Repos" },
      { name: "REST APIs & Rapid API", level: 88, category: "tools", highlight: "Integration & Live Job Data" },
      { name: "Flask & FastAPI", level: 85, category: "tools", highlight: "Microservices & Code Backend" },
      { name: "Streamlit & Heroku", level: 84, category: "tools", highlight: "Rapid AI App Deployment" },
      { name: "Data Structures & Algorithms", level: 86, category: "tools", highlight: "Problem Solving & Logic" },
    ],
  },

  // ---------------------------------------------------------------------------
  // PORTFOLIO SECTION
  // ---------------------------------------------------------------------------
  portfolio: {
    eyebrow: "My Work",
    title: "Featured Projects",
    subtitle: "Real-world projects showcasing computer vision models, GenAI SaaS platforms, and code execution environments.",
    projects: [
      {
        title: "Criminal Face Detection System",
        subtitle: "Real-time AI Face Recognition Engine",
        category: "Computer Vision & ML",
        date: "Jan 2026 – Feb 2026",
        tags: ["Python", "OpenCV", "CNN", "Deep Learning"],
        image: "/projects/face-detection.png",
        href: "https://github.com/varun-choursiya/Criminal-face-detection",
        highlights: [
          "Built a real-time face recognition system using OpenCV and a CNN-based deep learning model to identify individuals against a secure image database.",
          "Tuned face-matching thresholds to achieve high-precision identification while minimizing false positives.",
          "Optimized the video processing pipeline for low-latency inference on live camera feeds.",
        ],
      },
      {
        title: "LinkBrand AI — LinkedIn Optimization Tool",
        subtitle: "Full-Stack GenAI SaaS Platform",
        category: "GenAI & Full-Stack",
        date: "Dec 2025 – Present",
        tags: ["React", "Google Gemini AI", "REST API", "Rapid API"],
        image: "/projects/linkbrand-ai.png",
        href: "https://github.com/varun-choursiya/LinkBrandAI",
        highlights: [
          "Developed a full-stack GenAI SaaS product using React and Google Gemini AI to generate SEO-optimized LinkedIn profiles and posts.",
          "Built a Resume Parser and ATS Scorer module that benchmarks resumes against job descriptions to improve application success rates.",
          "Integrated Rapid API to power real-time job insights and career-matching recommendations.",
        ],
      },
      {
        title: "CodeRing — Web-Based Online Code Editor",
        subtitle: "Multi-Language Remote Code Execution Platform",
        category: "Full-Stack Developer Tool",
        date: "Nov 2025 – Dec 2025",
        tags: ["React", "Node.js", "C/C++", "Python", "REST APIs"],
        image: "/projects/codering-editor.png",
        href: "https://github.com/varun-chourasia/CodeRing",
        highlights: [
          "Built a full-stack code execution platform supporting real-time compilation and execution of C, C++, and Python.",
          "Developed secure backend APIs for real-time code compilation, execution, and output streaming.",
          "Created a responsive React frontend with syntax highlighting and live error logs.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // EDUCATION SECTION
  // ---------------------------------------------------------------------------
  education: {
    eyebrow: "Education",
    title: "Academic Qualification",
    institution: "Sushila Devi Bansal College of Engineering, Indore",
    degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
    duration: "2022 – 2026",
    cgpa: "7.88 / 10",
    coursework: [
      "Applied Deep Learning",
      "Natural Language Processing (NLP)",
      "Data Structures & Algorithms",
      "Database Management Systems",
    ],
  },

  // ---------------------------------------------------------------------------
  // CERTIFICATIONS & ACHIEVEMENTS SECTION
  // ---------------------------------------------------------------------------
  certifications: {
    eyebrow: "Achievements & Credentials",
    title: "Certifications & Recognition",
    subtitle: "Industry badges, professional certifications, and hackathon accomplishments.",
    items: [
      {
        title: "Google for Developers — TensorFlow Badge",
        issuer: "Google",
        category: "Machine Learning",
        icon: "award",
        description: "Verified competency in designing, training, and deploying TensorFlow neural networks.",
      },
      {
        title: "Oracle — Databases for Developers",
        issuer: "Oracle",
        category: "Databases & SQL",
        icon: "database",
        description: "Certified skills in relational databases, SQL queries, normalization, and data manipulation.",
      },
      {
        title: "Simplilearn — Intro to Tableau",
        issuer: "Simplilearn",
        category: "Data Analytics",
        icon: "barChart",
        description: "Hands-on mastery of business intelligence dashboard design and data storytelling.",
      },
      {
        title: "Finalist — Hackatron Infotsav '25",
        issuer: "ABV-IIITM Gwalior",
        category: "Hackathon Finalist",
        icon: "trophy",
        description: "Recognized as a finalist in the national-level technical hackathon Infotsav '25.",
      },
      {
        title: "10+ Certifications in ML, Data & Cloud AI",
        issuer: "Top Learning Platforms",
        category: "Continuous Learning",
        icon: "checkCircle",
        description: "Comprehensive certifications spanning AI algorithms, cloud tools, and statistical analysis.",
      },
      {
        title: "Active Kaggle Contributor",
        issuer: "Kaggle Community",
        category: "Data Science",
        icon: "sparkles",
        description: "Regularly participating in data science challenges, EDA notebook sharing, and model tuning.",
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // CONTACT SECTION
  // ---------------------------------------------------------------------------
  contact: {
    eyebrow: "Get in touch",
    title: "Let's work together",
    subtitle:
      "Have an opportunity or project in mind? Drop me a message and I'll get back to you promptly.",
    details: [
      { icon: "mail", label: "Email", value: "chourasiavarun16@gmail.com", href: "mailto:chourasiavarun16@gmail.com" },
      { icon: "phone", label: "Phone", value: "+91 9303628140", href: "tel:+919303628140" },
      { icon: "mapPin", label: "Location", value: "Indore, MP, India", href: null },
      { icon: "linkedin", label: "LinkedIn", value: "linkedin.com/in/varun-choursiya-62b255266", href: "https://www.linkedin.com/in/varun-choursiya-62b255266/" },
      { icon: "github", label: "GitHub", value: "github.com/varun-choursiya", href: "https://github.com/varun-choursiya" },
    ],
  },

  // Footer
  footer: {
    text: "Varun Choursiya. All rights reserved.",
  },
}
