-- ============================================================================
-- 002_seed_existing_content.sql
-- Idempotent migration of all verified existing portfolio content.
-- `BharatMandi Intelligence` is seeded as DRAFT (is_published = false) so it
-- stays hidden publicly until completed and published via /admin.
-- ============================================================================

-- 1. Profile Settings
INSERT INTO public.profile_settings (
  id, brand, brand_short, role_title, positioning, headline, supporting_text,
  portrait_url, portrait_alt, resume_url, github_username, github_url,
  linkedin_url, hashnode_url, email, location, about_eyebrow, about_title,
  about_paragraphs, about_facts, contact_subtitle, footer_tagline,
  seo_title, seo_description, is_published
) VALUES (
  1,
  'Varun Choursiya',
  'VC',
  'Python Developer | AI/ML Engineer | Software Developer',
  'Building practical software, intelligent systems, and open-source solutions.',
  'Building Intelligent Systems. Engineering Practical Solutions.',
  'I build software and AI/ML solutions that solve practical problems, explore emerging technologies, and contribute to the developer ecosystem.',
  '/portrait.jpg',
  'Studio portrait of Varun Choursiya, Python Developer and AI/ML Engineer, with a dark monitor reading Build. Learn. Grow.',
  '/Varun_Choursiya_Resume.pdf',
  'varun-choursiya',
  'https://github.com/varun-choursiya',
  'https://www.linkedin.com/in/varun-choursiya-62b255266/',
  'https://varunstechnotes.hashnode.dev/',
  'chourasiavarun16@gmail.com',
  'Indore, Madhya Pradesh, India',
  'About',
  'Focused on building reliable software and practical ML systems.',
  '[
    "I completed my B.Tech in Computer Science and Engineering at Sushila Devi Bansal College of Engineering, Indore (2022–2026). My engineering focus centers on Python development, machine learning pipelines, and full-stack software engineering.",
    "Across coursework and personal builds, I prioritize taking projects beyond isolated notebooks — designing APIs, evaluating models honestly against real trade-offs, packaging services with Docker, and shipping clean interfaces people can actually use.",
    "I am actively building toward open-source contributions in the Python ecosystem and sharing technical write-ups as my projects and experiments mature. My objective is straightforward: keep sharpening core engineering fundamentals while contributing to dependable software and applied AI systems."
  ]'::jsonb,
  '[
    {"label": "Name", "value": "Varun Choursiya"},
    {"label": "Primary Focus", "value": "Python · AI/ML · Software Engineering"},
    {"label": "Education", "value": "B.Tech CSE (2022–2026)"},
    {"label": "Institution", "value": "SDBCE, Indore"},
    {"label": "Location", "value": "Indore, Madhya Pradesh, India"},
    {"label": "CGPA", "value": "7.88 / 10"}
  ]'::jsonb,
  'Open to Python development, AI/ML engineering, and software engineering roles, project collaborations, and technical conversations.',
  'Python Developer · AI/ML Engineer · Software Developer',
  'Varun Choursiya — Python Developer, AI/ML Engineer & Software Developer',
  'Official portfolio of Varun Choursiya — Python Developer, AI/ML Engineer, and Software Developer building practical software, intelligent systems, and open-source solutions.',
  true
)
ON CONFLICT (id) DO NOTHING;

-- 2. Projects
INSERT INTO public.projects (
  slug, index_label, title, tagline, category, kind, status, date_label,
  featured, is_archived, cover_variant, cover_label, stack, repo_url, live_url,
  overview, problem_statement, why_it_matters, implementation, contribution,
  architecture, metrics, technical_decisions, challenges, limitations,
  learnings, future_improvements, notes, is_published, sort_order
) VALUES
(
  'customer-churn-prediction',
  '01',
  'Customer Churn Prediction',
  'Containerized Random Forest churn service with FastAPI, Streamlit, and Docker Compose.',
  'Machine Learning & MLOps',
  'Prototype',
  'Completed',
  NULL,
  true, false,
  'ml-pipeline', 'CHURN / MLOPS',
  ARRAY['Python', 'Scikit-learn', 'Random Forest', 'FastAPI', 'Streamlit', 'Docker', 'Docker Compose'],
  NULL, NULL,
  'A two-service machine learning application pairing a Random Forest classifier with a FastAPI inference backend and a Streamlit user interface, orchestrated through Docker and Docker Compose.',
  'Predict customer churn as an end-to-end ML systems problem where API design, reproducible packaging, and honest metric interpretation matter as much as fitting a model.',
  'On imbalanced churn datasets, relying on raw accuracy hides missed churners and costly false positives. Framing predictions with precision, recall, F1, and ROC-AUC makes model trade-offs transparent before anything approaches real business decisions.',
  'Implemented a Scikit-learn Random Forest binary classification workflow, wrapped inference inside a FastAPI service, built an interactive Streamlit client communicating with the API, and packaged both services with Docker and Docker Compose.',
  NULL,
  '{"summary":"Decoupled two-container setup separating model inference (FastAPI) from user interaction (Streamlit) so either layer can evolve or be replaced independently.","layers":[{"name":"Model Layer","detail":"Random Forest classifier trained with Scikit-learn for binary churn prediction."},{"name":"Inference API","detail":"FastAPI backend exposing structured prediction endpoints."},{"name":"Client UI","detail":"Streamlit interface sending input records to the FastAPI service."},{"name":"Orchestration","detail":"Docker and Docker Compose for consistent multi-service local execution."}]}'::jsonb,
  '{"model":"Random Forest","headline":"Verified Offline Evaluation Metrics","values":[{"label":"Accuracy","value":"0.7630","note":"Overall share of correct predictions."},{"label":"Precision","value":"0.5392","note":"Share of flagged accounts that churned."},{"label":"Recall","value":"0.7353","note":"Share of actual churners captured."},{"label":"F1-score","value":"0.6222","note":"Harmonic mean of precision and recall."},{"label":"ROC-AUC","value":"0.8356","note":"Ranking separation across thresholds."}],"tradeoffNote":"The model favors recall (0.7353) over precision (0.5392), catching nearly three-quarters of actual churners while producing a meaningful false-positive rate (about 46% of flagged accounts may not churn). ROC-AUC (0.8356) indicates solid ranking behavior, while accuracy (0.7630) alone masks class imbalance. Before production use, thresholds would need tuning against real retention costs."}'::jsonb,
  '[{"title":"Separating FastAPI from Streamlit","detail":"Keeping model loading and request validation behind FastAPI decouples inference from UI code and allows other clients to consume the same API."},{"title":"Docker Compose orchestration","detail":"Standardizes environment dependencies and container networking across development machines."}]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  '["Accuracy alone obscures precision–recall trade-offs in imbalanced classification problems.","Separating inference and UI containers clarifies API contracts and debugging."]'::jsonb,
  '["Add threshold optimization curves tied to explicit false-positive / false-negative cost assumptions.","Document dataset provenance, preprocessing pipeline steps, and automated API tests."]'::jsonb,
  NULL,
  true, 1
),
(
  'truzon-solar-crm',
  '02',
  'Truzon Solar CRM',
  'Deployed full-stack business CRM web application.',
  'Full-Stack Business Application',
  'Deployed',
  'Deployed',
  NULL,
  true, false,
  'grid-crm', 'TRUZON / CRM',
  ARRAY['Web Application'],
  NULL, 'https://truzon-solarcrm.vercel.com',
  'Truzon Solar CRM is a deployed full-stack business CRM web application.',
  NULL, NULL, NULL, NULL,
  '{"summary":null,"layers":[]}'::jsonb,
  NULL,
  '[]'::jsonb, '[]'::jsonb, '[]'::jsonb, '[]'::jsonb, '[]'::jsonb,
  NULL,
  true, 2
),
(
  're-set',
  '03',
  'RE:SET',
  'Android productivity and life-management application.',
  'Android Application',
  'In Development',
  'In Development',
  NULL,
  true, false,
  'flow-mobile', 'RE:SET / ANDROID',
  ARRAY['Android'],
  NULL, NULL,
  'RE:SET is an Android productivity and life-management application featuring notification controls and sound preferences.',
  NULL, NULL, NULL, NULL,
  '{"summary":null,"layers":[]}'::jsonb,
  NULL,
  '[{"title":"Notifications & Sound Preferences","detail":"Included notification handling and sound preference controls as core implemented features."}]'::jsonb,
  '[]'::jsonb,
  '["Health Connect synchronization is not represented as universally complete or bug-free.","Home-screen widgets are not part of the current implementation."]'::jsonb,
  '[]'::jsonb,
  '["Stabilize and document verified Health Connect synchronization edge cases.","Add verified architecture breakdown, screenshots, and repository link once finalized."]'::jsonb,
  NULL,
  true, 3
),
(
  'codering',
  '04',
  'CODERING',
  'Web-based multi-language online code editor and execution tool.',
  'Developer Tool',
  'Prototype',
  'Completed',
  'Nov 2025 – Dec 2025',
  true, false,
  'code-system', 'CODERING / EDITOR',
  ARRAY['React', 'Node.js', 'C/C++', 'Python', 'REST APIs'],
  NULL, NULL,
  'A browser-based code editor supporting compilation and execution of C, C++, and Python through backend REST APIs, complete with syntax highlighting and live error logs.',
  'Provide a lightweight browser environment to write, compile, and run C, C++, and Python snippets without configuring local compilers.',
  'Reducing setup friction helps students and developers quickly test snippets, verify syntax, and debug compiler errors directly in the browser.',
  'Built a responsive React frontend with syntax highlighting and error-output display, paired with Node.js REST APIs that coordinate code compilation, execution, and output streaming.',
  'Built the React editor interface, backend execution APIs, and live compilation/runtime error reporting flow.',
  '{"summary":"Client-server architecture connecting a React editor UI to Node.js REST APIs handling compilation, execution, and output delivery.","layers":[{"name":"Editor Frontend","detail":"React UI with syntax highlighting and live error logs."},{"name":"Execution Backend","detail":"REST APIs running C, C++, and Python snippets and returning structured output."}]}'::jsonb,
  NULL,
  '[]'::jsonb, '[]'::jsonb, '[]'::jsonb, '[]'::jsonb,
  '["Add sandboxed container isolation, execution resource limits, and verified repository link."]'::jsonb,
  'Repository link is pending verification under github.com/varun-choursiya.',
  true, 4
),
(
  'linkbrand-ai',
  '05',
  'LinkBrandAI',
  'Generative AI LinkedIn optimization and ATS scoring web app.',
  'Generative AI Application',
  'Prototype',
  'In Development',
  'Dec 2025 – Present',
  true, false,
  'genai-nodes', 'LINKBRAND / GENAI',
  ARRAY['React', 'Google Gemini API', 'REST API', 'Rapid API'],
  'https://github.com/varun-choursiya/LinkBrandAI', NULL,
  'A full-stack Generative AI application built with React and the Google Gemini API to generate SEO-oriented LinkedIn profile content and posts, alongside a resume parser and ATS scoring module.',
  'Help candidates compare resumes against target job descriptions and refine LinkedIn positioning in a more structured, repeatable workflow.',
  'Purely open-ended LLM rewriting lacks feedback. Pairing generation with resume-to-JD scoring gives users concrete signals on missing keywords and alignment.',
  'Implemented the React frontend, Gemini API generation workflows, a Resume Parser and ATS Scorer module, and Rapid API integration for job insights and career-matching recommendations.',
  'Developed the React interface, Gemini API prompts/flows, ATS scoring module, and Rapid API integration.',
  '{"summary":"Frontend-driven web application combining LLM generation via Google Gemini API with external career data fetched through REST APIs / Rapid API.","layers":[{"name":"Frontend UI","detail":"React interface for profile/post generation and resume-to-JD review."},{"name":"Generative Layer","detail":"Google Gemini API producing tailored profile summaries and posts."},{"name":"Scoring Module","detail":"Resume parser and ATS scorer benchmarking resumes against job descriptions."},{"name":"External Data","detail":"Rapid API integration for job insights and career matching."}]}'::jsonb,
  NULL,
  '[{"title":"Pairing rewriting with ATS benchmarking","detail":"Combines generative editing with structured keyword-alignment feedback rather than relying on unguided LLM outputs alone."}]'::jsonb,
  '[]'::jsonb, '[]'::jsonb, '[]'::jsonb,
  '["Add deployment hosting, structured evaluation of parsing accuracy, and live screenshots."]'::jsonb,
  NULL,
  true, 5
),
(
  'bharatmandi-intelligence',
  '06',
  'BharatMandi Intelligence',
  'Case study details pending verification and documentation.',
  'Applied AI / Data Project',
  'Draft',
  'Planned',
  NULL,
  true, false,
  'data-stream', 'BHARATMANDI / DRAFT',
  ARRAY[]::text[],
  NULL, NULL,
  'Reserved case-study entry for BharatMandi Intelligence. Implementation details, verified technology stack, architecture, and links will be added once confirmed.',
  NULL, NULL, NULL, NULL,
  '{"summary":null,"layers":[]}'::jsonb,
  NULL,
  '[]'::jsonb, '[]'::jsonb, '[]'::jsonb, '[]'::jsonb, '[]'::jsonb,
  'Draft entry — complete verified details in /admin before publishing.',
  false, 6
),
(
  'face-recognition-cv',
  'A1',
  'Face Recognition System (Controlled Dataset)',
  'Controlled-dataset computer vision experiment using OpenCV and CNNs.',
  'Computer Vision · Archived Project',
  'Prototype',
  'Archived',
  'Jan 2026 – Feb 2026',
  false, true,
  'vision-matrix', 'CV / ARCHIVE',
  ARRAY['Python', 'OpenCV', 'CNNs', 'Deep Learning'],
  'https://github.com/varun-choursiya/Criminal-face-detection', NULL,
  'An earlier academic computer vision exercise exploring face detection and matching against a small, controlled reference dataset using OpenCV and a CNN-based deep learning pipeline.',
  'Explore how face detection, CNN feature matching thresholds, and OpenCV video processing pipelines behave on controlled test inputs.',
  'Understanding threshold trade-offs and failure modes in visual recognition builds grounding in why controlled-dataset accuracy does not translate automatically to unconstrained real-world settings.',
  'Implemented the OpenCV frame-capture pipeline, CNN-based matching workflow, and manual threshold-tuning experiments against a local reference set.',
  'Built the OpenCV preprocessing pipeline, matching workflow, and threshold evaluation scripts.',
  '{"summary":"OpenCV frame capture feeding a CNN representation step and distance-threshold comparison against a local reference image set.","layers":[{"name":"Input Pipeline","detail":"OpenCV frame extraction and preprocessing."},{"name":"Model Layer","detail":"CNN-based deep learning representation and comparison."},{"name":"Thresholding","detail":"Distance threshold tuning between false accepts and misses."}]}'::jsonb,
  NULL,
  '[]'::jsonb, '[]'::jsonb,
  '["Tested only on a controlled dataset — not validated for real-world deployment, law enforcement, or criminal identification.","Face recognition pipelines are sensitive to lighting, pose, occlusion, dataset size, and demographic bias.","Kept in the archive strictly as a foundational OpenCV and CNN learning project."]'::jsonb,
  '["Matching thresholds directly trade off false positives against false negatives.","Controlled-dataset behavior does not generalize reliably to unconstrained environments."]'::jsonb,
  '[]'::jsonb,
  'The repository URL preserves the original GitHub repository name for link accuracy; the project is framed here as an educational computer vision prototype.',
  true, 99
)
ON CONFLICT (slug) DO NOTHING;

-- 3. Publication Series & Verified Hashnode Article
INSERT INTO public.publication_series (
  slug, name, publication, platform, url, description, is_published, sort_order
) VALUES (
  'machine-learning-in-practice',
  'Machine Learning in Practice',
  'Beyond The Model',
  'Hashnode',
  'https://varunstechnotes.hashnode.dev/series/machine-learning-in-practice',
  'A practical journey through Machine Learning, from understanding fundamental concepts and building predictive models to deploying real-world ML applications. Explore projects, experiments, technical challenges, and lessons learned along the way.',
  true, 1
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.publications (
  slug, title, summary, publication, publication_url, platform, author,
  series_id, part, total_parts, categories, tags, date_label, iso_date,
  reading_time, external_url, related_project_slugs, is_published, sort_order
)
SELECT
  'building-an-end-to-end-customer-churn-prediction-system-using-machine-learning-and-docker',
  'Building an End-to-End Customer Churn Prediction System Using Machine Learning and Docker',
  'A practical walkthrough exploring how to frame customer churn prediction, train and evaluate a classification model, expose predictions behind an API, and package the system with Docker.',
  'Beyond The Model',
  'https://varunstechnotes.hashnode.dev/',
  'Hashnode',
  'Varun Choursiya',
  s.id,
  1, 1,
  ARRAY['Machine Learning', 'MLOps'],
  ARRAY['Machine Learning', 'Docker', 'MLOps', 'Customer Churn'],
  'Updated Dec 21, 2026',
  '2026-12-21',
  '5 min read',
  'https://varunstechnotes.hashnode.dev/building-an-end-to-end-customer-churn-prediction-system-using-machine-learning-and-docker',
  ARRAY['customer-churn-prediction'],
  true, 1
FROM public.publication_series s
WHERE s.slug = 'machine-learning-in-practice'
ON CONFLICT (slug) DO NOTHING;

-- 4. Open Source Repositories
INSERT INTO public.open_source_items (
  item_type, title, repo_name, url, description, topics, is_published, sort_order
) VALUES
('own_repo', 'LinkBrandAI', 'varun-choursiya/LinkBrandAI', 'https://github.com/varun-choursiya/LinkBrandAI', 'AI-powered LinkedIn optimization tool with Google Gemini API integration, resume parsing, and ATS scoring.', ARRAY['React', 'Gemini API', 'REST API'], true, 1),
('own_repo', 'Criminal-face-detection', 'varun-choursiya/Criminal-face-detection', 'https://github.com/varun-choursiya/Criminal-face-detection', 'Archived controlled-dataset computer vision exercise using OpenCV and CNNs (educational prototype only).', ARRAY['Python', 'OpenCV', 'CNN'], true, 2),
('own_repo', 'Data-Analytics-Projects', 'varun-choursiya/Data-Analytics-Projects', 'https://github.com/varun-choursiya/Data-Analytics-Projects', 'Jupyter Notebook-based data analysis and exploratory notebooks.', ARRAY['Jupyter', 'Data Analytics'], true, 3),
('own_repo', 'Machine-Learning-Tutorial', 'varun-choursiya/Machine-Learning-Tutorial', 'https://github.com/varun-choursiya/Machine-Learning-Tutorial', 'Notebooks and implementation tutorials exploring machine learning algorithms.', ARRAY['Python', 'Machine Learning'], true, 4),
('own_repo', 'Chronoly', 'varun-choursiya/Chronoly', 'https://github.com/varun-choursiya/Chronoly', 'Schedule tracker application built with JavaScript.', ARRAY['JavaScript'], true, 5)
ON CONFLICT (item_type, url) DO NOTHING;

-- 5. Skill Groups & Skills
INSERT INTO public.skill_groups (slug, title, icon, description, is_published, sort_order) VALUES
('programming-data', 'Programming & Data', 'code', 'Core languages and libraries for data processing, scripting, and querying.', true, 1),
('ml-ai', 'Machine Learning & AI', 'cpu', 'Classical ML, neural modeling, vision pipelines, and LLM integration.', true, 2),
('backend-swe', 'Backend & Software Engineering', 'server', 'APIs, frontend interfaces, version control, and containerized serving.', true, 3),
('analytics-viz', 'Analytics & Visualization', 'barChart', 'Exploratory analysis, dashboards, and interactive ML frontends.', true, 4)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.skills (group_id, name, level, is_published, sort_order)
SELECT g.id, v.name, v.level, true, v.sort_order
FROM (VALUES
  ('programming-data', 'Python', 'Core', 1),
  ('programming-data', 'Pandas', 'Core', 2),
  ('programming-data', 'NumPy', 'Core', 3),
  ('programming-data', 'SQL', 'Working Knowledge', 4),
  ('programming-data', 'JavaScript', 'Working Knowledge', 5),
  ('programming-data', 'C / C++', 'Foundational', 6),
  ('ml-ai', 'Machine Learning', 'Working Knowledge', 1),
  ('ml-ai', 'Scikit-learn', 'Working Knowledge', 2),
  ('ml-ai', 'TensorFlow', 'Working Knowledge', 3),
  ('ml-ai', 'Computer Vision', 'Working Knowledge', 4),
  ('ml-ai', 'GenAI / LLM Fundamentals', 'Working Knowledge', 5),
  ('ml-ai', 'Deep Learning', 'Foundational', 6),
  ('ml-ai', 'NLP', 'Foundational', 7),
  ('backend-swe', 'FastAPI', 'Working Knowledge', 1),
  ('backend-swe', 'REST APIs', 'Working Knowledge', 2),
  ('backend-swe', 'React', 'Working Knowledge', 3),
  ('backend-swe', 'Flask', 'Working Knowledge', 4),
  ('backend-swe', 'Git & GitHub', 'Core', 5),
  ('backend-swe', 'Docker', 'Foundational', 6),
  ('backend-swe', 'Docker Compose', 'Foundational', 7),
  ('backend-swe', 'Node.js', 'Foundational', 8),
  ('analytics-viz', 'Data Analysis', 'Working Knowledge', 1),
  ('analytics-viz', 'Power BI', 'Working Knowledge', 2),
  ('analytics-viz', 'Streamlit', 'Working Knowledge', 3),
  ('analytics-viz', 'Tableau', 'Foundational', 4)
) AS v(group_slug, name, level, sort_order)
JOIN public.skill_groups g ON g.slug = v.group_slug
ON CONFLICT (group_id, name) DO NOTHING;

-- 6. Timeline Entries (Experience, Education, Achievements, Certifications)
INSERT INTO public.timeline_entries (
  entry_type, title, organization, period, location, category_label,
  summary, highlights, verify_url, meta, is_published, sort_order
) VALUES
(
  'experience',
  'Full Stack Developer Intern',
  'VELoop Rewards',
  'September 2026 – October 2026',
  NULL,
  'Internship',
  'Worked on development and research during the internship tenure.',
  ARRAY['Focus areas: software development and research.', 'Letter of Recommendation received.'],
  NULL,
  '{}'::jsonb,
  true, 1
),
(
  'education',
  'Bachelor of Technology (B.Tech) in Computer Science and Engineering',
  'Sushila Devi Bansal College of Engineering, Indore',
  '2022 – 2026',
  'Indore, Madhya Pradesh, India',
  'Undergraduate Degree',
  'Undergraduate foundation across core computer science, applied deep learning, natural language processing, and relational database systems.',
  ARRAY['Applied Deep Learning', 'Natural Language Processing (NLP)', 'Data Structures & Algorithms', 'Database Management Systems', 'Software Engineering'],
  NULL,
  '{"cgpa": "7.88 / 10"}'::jsonb,
  true, 1
),
(
  'achievement',
  'Finalist — Hackatron Infotsav ''25',
  'ABV-IIITM Gwalior',
  '2025',
  'Gwalior, MP, India',
  'Hackathon',
  'Selected as a finalist at Hackatron Infotsav ''25, hosted by ABV-IIITM Gwalior.',
  ARRAY[]::text[],
  NULL,
  '{}'::jsonb,
  true, 1
),
(
  'certification',
  'Google TensorFlow Badge',
  'Google for Developers',
  NULL,
  NULL,
  'Certification',
  'Credential covering neural network training, evaluation, and model fundamentals using TensorFlow.',
  ARRAY[]::text[],
  NULL,
  '{}'::jsonb,
  true, 2
),
(
  'certification',
  'Databases for Developers',
  'Oracle',
  NULL,
  NULL,
  'Certification',
  'Relational database design, SQL querying, normalization, and schema fundamentals.',
  ARRAY[]::text[],
  NULL,
  '{}'::jsonb,
  true, 3
),
(
  'certification',
  'Introduction to Tableau',
  'Simplilearn',
  NULL,
  NULL,
  'Certification',
  'Data visualization design and interactive dashboard fundamentals using Tableau.',
  ARRAY[]::text[],
  NULL,
  '{}'::jsonb,
  true, 4
),
(
  'community',
  'Kaggle Contributor',
  'Kaggle',
  NULL,
  NULL,
  'Community',
  'Participates in data science notebooks, exploratory data analysis, and machine learning practice.',
  ARRAY[]::text[],
  NULL,
  '{}'::jsonb,
  true, 5
)
ON CONFLICT (entry_type, title, organization) DO NOTHING;
