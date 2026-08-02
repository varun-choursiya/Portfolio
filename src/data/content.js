// ============================================================================
// SINGLE SOURCE OF TRUTH FOR PORTFOLIO CONTENT - VARUN CHOURSIYA
// ============================================================================

export const content = {
  // Brand shown in the navbar (top-left)
  brand: "VARUN CHOURSIYA",

  // Navigation links matching section sequence: Hero -> About -> Skills -> Projects -> Experience -> Education -> Contact
  nav: [
    { label: "Home", href: "#home" },
    { label: "About Me", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#portfolio" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  // ---------------------------------------------------------------------------
  // 1. HERO SECTION
  // ---------------------------------------------------------------------------
  hero: {
    greeting: "Hello, I am",
    name: "Varun Choursiya",
    role: "AI/ML Developer & Data Analyst",
    badge: "B.Tech CSE '26 | AI/ML & Data Science Roles",
    bio: "Hands-on experience building GenAI SaaS products, computer vision systems, and full-stack developer tools. Finalist at Hackatron Infotsav '25 with 10+ certifications across ML, Data Analytics, and Cloud AI.",
    image: "/portrait.jpg",
    imageAlt: "Portrait of Varun Choursiya - AI/ML Developer & Data Analyst",
    primaryCta: { label: "Contact Me", href: "#contact" },
    secondaryCta: { label: "Download CV", href: "/Varun_Choursiya_Resume.pdf" },
    projectsCta: { label: "View Projects", href: "#portfolio" },
    githubCta: { label: "GitHub Profile", href: "https://github.com/varun-choursiya" },
  },

  headerCta: { label: "Get In Touch", href: "#contact" },

  socials: [
    { icon: "github", label: "GitHub", href: "https://github.com/varun-choursiya" },
    { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/varun-choursiya-62b255266/" },
    { icon: "mail", label: "Email", href: "mailto:chourasiavarun16@gmail.com" },
    { icon: "phone", label: "Phone", href: "tel:+919303628140" },
  ],

  stats: [
    { value: "7.88 / 10", label: "B.Tech CSE CGPA" },
    { value: "3+", label: "Full-Stack AI Projects" },
    { value: "10+", label: "Certifications" },
    { value: "Finalist", label: "Infotsav '25 Hackathon" },
  ],

  // ---------------------------------------------------------------------------
  // 2. ABOUT ME SECTION
  // ---------------------------------------------------------------------------
  about: {
    eyebrow: "About me",
    title: "Passionate AI/ML Developer & Data Analyst",
    image: "/portrait.jpg",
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
  },

  // ---------------------------------------------------------------------------
  // 3. SKILLS SECTION (GROUPED INTO DISTINCT CATEGORY BOXES)
  // ML Box, DL Box, Data Analytics Box, Languages & Databases Box, Tools Box
  // ---------------------------------------------------------------------------
  skills: {
    eyebrow: "Technical Proficiency",
    title: "Grouped Skills & Tech Stack",
    subtitle: "Structured skill boxes categorized by Deep Learning, Machine Learning, Data Analytics, Web Development, and Cloud Tools.",
    groups: [
      {
        id: "dl",
        title: "Deep Learning & AI",
        badge: "DL & AI Box",
        icon: "sparkles",
        description: "Neural Networks, Computer Vision, Generative AI models, and NLP pipelines.",
        skills: [
          { name: "Deep Learning & CNNs", level: 90, highlight: "OpenCV, Architecture Tuning" },
          { name: "Generative AI & LLMs", level: 88, highlight: "Google Gemini AI, Prompting" },
          { name: "Computer Vision (OpenCV)", level: 88, highlight: "Face Match & Video Streams" },
          { name: "TensorFlow & Keras", level: 85, highlight: "Model Training & Evaluation" },
          { name: "Natural Language Processing (NLP)", level: 84, highlight: "Text Parsing, ATS Scoring" },
        ],
      },
      {
        id: "ml",
        title: "Machine Learning",
        badge: "ML Box",
        icon: "cpu",
        description: "Classical ML algorithms, model optimization, feature engineering, and statistical learning.",
        skills: [
          { name: "Scikit-learn Framework", level: 90, highlight: "Classification & Regression" },
          { name: "Feature Engineering & Prep", level: 88, highlight: "Dimensionality & Selection" },
          { name: "Model Evaluation & Tuning", level: 88, highlight: "Threshold & Precision Tuning" },
          { name: "Statistical Analysis & Testing", level: 86, highlight: "Hypothesis Testing & Insights" },
        ],
      },
      {
        id: "analytics",
        title: "Data Analytics & BI",
        badge: "Data & BI Box",
        icon: "barChart",
        description: "Exploratory data analysis, interactive dashboard creation, and ETL data pipelines.",
        skills: [
          { name: "Power BI (Advanced)", level: 92, highlight: "DAX, Interactive Dashboards" },
          { name: "Pandas & NumPy", level: 92, highlight: "Data Manipulation & Cleaning" },
          { name: "Exploratory Data Analysis (EDA)", level: 88, highlight: "Statistical Insights & Trends" },
          { name: "Tableau", level: 85, highlight: "Simplilearn Certified" },
          { name: "ETL Pipelines & SQL Analytics", level: 86, highlight: "Data Ingestion & Transformation" },
        ],
      },
      {
        id: "dev",
        title: "Languages & Databases",
        badge: "Dev Box",
        icon: "code",
        description: "Core programming languages, web engineering frameworks, and database systems.",
        skills: [
          { name: "Python", level: 95, highlight: "Core ML, Data Science & APIs" },
          { name: "SQL (Oracle, MySQL, SQLite)", level: 88, highlight: "Oracle Databases Certified" },
          { name: "JavaScript & React.js", level: 85, highlight: "Modern SPA & Dynamic UIs" },
          { name: "HTML5 / CSS3 / Tailwind", level: 90, highlight: "Responsive & Clean Design" },
          { name: "C & C++", level: 82, highlight: "Low-Level Logic & Engines" },
        ],
      },
      {
        id: "tools",
        title: "Tools & Deployment",
        badge: "Tools & Cloud Box",
        icon: "database",
        description: "Version control, REST APIs, microservices, cloud deployment, and problem solving.",
        skills: [
          { name: "Git & GitHub", level: 90, highlight: "Version Control & Repos" },
          { name: "REST APIs & Rapid API", level: 88, highlight: "Integration & Career Insights" },
          { name: "Flask & FastAPI", level: 85, highlight: "Microservices & Code Backend" },
          { name: "Streamlit & Heroku", level: 84, highlight: "Rapid AI App Deployment" },
          { name: "Data Structures & Algorithms", level: 86, highlight: "Problem Solving & Logic" },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. FEATURED PROJECTS SECTION
  // ---------------------------------------------------------------------------
  /* =========================================================================
   * HOW TO ADD A NEW PROJECT:
   * Copy the template block below and paste it inside the `projects` array!
   * =========================================================================
   * {
   *   title: "Your New Project Title",
   *   subtitle: "Short tagline or sub-heading",
   *   category: "Machine Learning | GenAI | Full-Stack | Data Analytics",
   *   date: "Month Year – Month Year",
   *   tags: ["Python", "TensorFlow", "React", "FastAPI"],
   *   image: "/projects/your-project-image.png",
   *   href: "https://github.com/varun-choursiya/your-repo-name",
   *   highlights: [
   *     "Bullet point 1: Describe the main objective or model architecture built.",
   *     "Bullet point 2: Highlight key technologies, datasets, or accuracy metrics.",
   *     "Bullet point 3: Describe the UI/UX, backend API, or deployment result.",
   *   ],
   * },
   * ========================================================================= */
  portfolio: {
    eyebrow: "My Work",
    title: "Featured Projects",
    subtitle: "Real-world applications showcasing computer vision models, GenAI SaaS platforms, and code execution environments.",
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
      /* ADD YOUR NEW PROJECTS HERE FOLLOWING THE TEMPLATE BELOW:
      {
        title: "Your Project Name",
        subtitle: "Sub-heading or summary",
        category: "AI/ML",
        date: "2026",
        tags: ["Python", "ML"],
        image: "/projects/placeholder.png",
        href: "https://github.com/varun-choursiya/your-repo",
        highlights: [
          "Feature description 1",
          "Feature description 2",
        ],
      },
      */
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. EXPERIENCE & HACKATHONS SECTION
  // ---------------------------------------------------------------------------
  experience: {
    eyebrow: "Experience & Recognition",
    title: "Practical Experience & Hackathons",
    subtitle: "Hands-on product development, hackathon achievements, and domain certifications.",
    items: [
      {
        role: "Finalist — Hackatron Infotsav '25",
        organization: "ABV-IIITM Gwalior",
        duration: "2025",
        location: "Gwalior, MP, India",
        type: "Hackathon Finalist",
        description:
          "Selected as a top finalist in the national-level hackathon Infotsav '25 hosted by ABV-IIITM Gwalior.",
        highlights: [
          "Developed innovative software solutions under strict time constraints.",
          "Presented technical architecture and real-time live demo to expert judges.",
        ],
      },
      {
        role: "Active Kaggle Contributor",
        organization: "Kaggle Data Science Community",
        duration: "2024 – Present",
        location: "Remote",
        type: "Open Source / Data Science",
        description:
          "Regularly participating in data science challenges, publishing exploratory data analysis (EDA) notebooks, and tuning ML models.",
        highlights: [
          "Built data pipelines using Pandas, NumPy, and Scikit-learn.",
          "Shared structured data analytics visualizations.",
        ],
      },
      {
        role: "Google TensorFlow Certified Badge",
        organization: "Google for Developers",
        duration: "Verified",
        location: "Online",
        type: "Certification",
        description:
          "Earned Google TensorFlow Badge demonstrating proficiency in training, evaluating, and deploying neural network models.",
        highlights: [
          "Trained Convolutional Neural Networks for image classification.",
          "Applied model evaluation and hyperparameter tuning.",
        ],
      },
      {
        role: "Oracle Databases for Developers",
        organization: "Oracle Corporation",
        duration: "Verified",
        location: "Online",
        type: "Certification",
        description:
          "Certified competence in relational database design, SQL queries, normalization, and backend schema management.",
        highlights: [
          "Wrote complex SQL queries in Oracle, MySQL, and SQLite.",
          "Designed normalized database tables for software backends.",
        ],
      },
      {
        role: "Simplilearn — Intro to Tableau",
        organization: "Simplilearn",
        duration: "Verified",
        location: "Online",
        type: "Certification",
        description:
          "Mastered business intelligence reporting, data visualization design, and interactive Tableau dashboards.",
        highlights: [
          "Transformed raw datasets into interactive visual reports.",
          "Built BI metrics to guide decision-making.",
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 6. EDUCATION SECTION
  // ---------------------------------------------------------------------------
  education: {
    eyebrow: "Academic Background",
    title: "Education & Qualifications",
    institution: "Sushila Devi Bansal College of Engineering, Indore",
    degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
    duration: "2022 – 2026",
    cgpa: "7.88 / 10",
    summary: "Solid foundation in Data Structures, Algorithms, Machine Learning, Deep Learning, and Database Management Systems.",
    coursework: [
      "Applied Deep Learning",
      "Natural Language Processing (NLP)",
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Software Engineering",
    ],
  },

  // ---------------------------------------------------------------------------
  // 7. CONTACT SECTION
  // ---------------------------------------------------------------------------
  contact: {
    eyebrow: "Get in touch",
    title: "Let's work together",
    subtitle:
      "Looking for an entry-level role in Machine Learning, Data Science, or AI/Full-Stack Development? Drop me a message!",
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
