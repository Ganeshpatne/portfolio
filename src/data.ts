// All the text on the site lives here.
// To update the portfolio, edit this file. The components only handle layout.

export const profile = {
  name: 'Ganesh Patne',
  title: 'AI/ML & Backend Systems Engineer',
  intro:
    'I build production AI/LLM pipelines, multi-stage RAG search systems, and fault-tolerant Python backends that bridge applied machine learning with reliable infrastructure.',
  status:
    'B.E. in Information Technology (2026). Open to full-time SDE, AI/ML and backend roles anywhere in India, and happy to relocate.',
  photo: '/images/portrait.jpg',
  email: 'ganeshpatne044@gmail.com',
  // pre-filled subject when someone emails you from the site
  emailSubject: 'Hello Ganesh',
  phone: '+91-8624895945',
  github: 'https://github.com/Ganeshpatne',
  linkedin: 'https://www.linkedin.com/in/ganesh-patne',
  languages: ['English', 'Hindi', 'Marathi'],
}

// What I'm available for, shown in the contact section at the end of the page
export const openTo = [
  {
    title: 'Full-time roles',
    text: 'SDE, AI/ML and backend roles anywhere in India. Happy to relocate.',
  },
  {
    title: 'Freelance work',
    text: 'Research projects, and building software and websites for teams and individuals.',
  },
]

export const experience = [
  {
    role: 'Research Assistant, Applied AI & Formal Methods',
    company: 'Circadian Connect LLP',
    period: '2025 – Present',
    location: 'Remote (under Dr. Jaya Goyal, PhD)',
    summary:
      'Translated complex AI workflows into formal mathematical optimization models for an IEEE journal submission and built social network analysis pipelines for institutional governance.',
    highlights: [
      {
        title: 'GeoAI Satellite Imagery Constrained Optimization',
        text: 'Transformed a real-world satellite imagery AI workflow into a constrained nonlinear optimization framework modeling parallelism, batch size, and image tile size so runtime, operational cost, hardware limits, and quality could be reasoned about jointly (IEEE journal submission backbone).',
      },
      {
        title: 'Social Network Analysis & GenAI for Governance',
        text: 'Built Python data pipelines and graph analytics (CivicMap SNA) analyzing institutional roles on public data to expose coordination gaps, bridges, and single points of failure.',
        link: { href: 'https://lnkd.in/d3r_AZNN', label: 'View Governance POC' },
      },
      {
        title: 'Socio-Technical AI Evaluation Frameworks',
        text: 'Co-developed research design and Responsible AI evaluation frameworks connecting longitudinal study methodology, data governance, and statistical sensitivity testing.',
      },
    ],
    stack: ['Python', 'SciPy', 'Nonlinear Optimization', 'Network Analysis', 'GenAI', 'TypeScript', 'React', 'Research Methodology'],
  },
  {
    role: 'AI / Backend Developer Intern',
    company: 'Home First Finance Company (HFFC)',
    period: 'Mar 2026 – Jul 2026',
    location: 'Mumbai, India',
    summary:
      'Engineered production document intelligence, semantic RAG retrieval, automated CRM ingestion, and observability pipelines across containerized workers.',
    highlights: [
      {
        title: 'AI/LLM Document Intelligence Pipeline',
        text: 'Chained OCR (with script-aware routing across Mistral & Sarvam OCR), Gemini 2.5 Flash classification, and structured field extraction using Django, Celery, WebSockets, and PostgreSQL with idempotent status management across 10+ containerized workers.',
      },
      {
        title: '3-Stage Enterprise RAG Search System',
        text: 'Built semantic Q&A over 50+ document types combining pgvector cosine recall, sentence-transformers cross-encoder reranking, and context-window expansion, backed by Redis-cached OpenAI embeddings and Langfuse prompt tracing/cost tracking.',
      },
      {
        title: 'Incremental CRM Document Ingestion',
        text: 'Implemented checkpoint-based Salesforce incremental sync using Celery Beat fan-out task groups, configurable SOQL/Python filtering, file-type guards, and duplicate detection processing thousands of records per opportunity.',
      },
      {
        title: 'Production Observability Stack',
        text: 'Configured Grafana, Prometheus, and Loki with Promtail log shipping, Docker-level metrics exporters, and remote write to track pipeline throughput, latency, and reliability in UAT and production.',
      },
    ],
    stack: ['Python', 'Django', 'Celery', 'PostgreSQL', 'pgvector', 'Redis', 'Gemini API', 'OpenAI Embeddings', 'Langfuse', 'Docker', 'Grafana', 'Prometheus', 'Loki'],
  },
  {
    role: 'Data Analyst & AI Automations Intern',
    company: 'CryoCorp O2 LLP',
    period: 'Apr 2025 – Oct 2025',
    location: 'Mumbai, India',
    summary:
      'Automated operational workflows, deployed a live customer-query LLM chatbot, shipped structured web quiz funnels, and built executive KPI dashboards.',
    highlights: [
      {
        title: 'LLM Customer Query Chatbot',
        text: 'Integrated a live LLM-powered conversational assistant into the company web portal using Python and REST APIs with fallback handling, automating real-time query resolution for the operations team.',
      },
      {
        title: 'Data Automation & Live Web Quiz Funnels',
        text: 'Built Python/Pandas cleaning scripts, Make.com AI automation flows, and live structured data-capture quiz pages (cryocorp.in/quiz/) structuring job roles and company telemetry for analytics.',
        link: { href: 'http://cryocorp.in/quiz/', label: 'cryocorp.in/quiz' },
      },
      {
        title: 'Executive Logistics Dashboards',
        text: 'Created Power BI, Tableau, and R statistical dashboards tracking shipping timelines, delivery KPIs, and fulfillment bottlenecks for faster stakeholder decisions.',
      },
    ],
    stack: ['Python', 'Pandas', 'SQL', 'R', 'Power BI', 'Tableau', 'REST APIs', 'Make.com', 'JavaScript'],
  },
]

export const projects = [
  {
    name: 'AI Fraud Detection & Risk Profiling System v3.0',
    tagline: 'Hybrid ML + LangGraph Agentic Investigation + NVIDIA NIM Platform',
    github: 'https://github.com/Ganeshpatne/AI-Fraud-Detection',
    image: '/images/fraud.webp',
    alt: 'A tight cluster of grey spheres with one red sphere sitting apart from them',
    description:
      'A production-grade multi-domain fraud intelligence platform combining deterministic heuristics, Isolation Forest anomaly detection, and XGBoost/Random Forest ensemble classifiers with ROC-AUC evaluation and schema-aware CSV training.',
    points: [
      'Hybrid 0–100 risk engine fusing rule heuristics, Isolation Forest anomaly scores, and XGBoost/Random Forest probabilities',
      'NVIDIA NIM LLM explainer generating human-readable risk rationales and downloadable PDF investigation reports',
      'LangGraph multi-step investigation agent with pgvector semantic case lookup and conversational memory',
      'Async FastAPI + SQLAlchemy backend with JWT bcrypt authentication, Admin/Analyst/User RBAC, and rotating 7-category logging',
    ],
    stack: ['FastAPI', 'XGBoost', 'Isolation Forest', 'Random Forest', 'LangGraph', 'NVIDIA NIM', 'PostgreSQL', 'pgvector', 'React', 'WebSockets', 'Docker', 'JWT RBAC'],
  },
  {
    name: 'AgriIQ (Harvestify)',
    tagline: 'Multi-Model Crop, Fertilizer & 38-Class Leaf Disease Diagnosis Engine',
    github: 'https://github.com/Ganeshpatne/Harvestify',
    image: '/images/agriiq.webp',
    alt: 'A green sprout growing from a terracotta pot, with two yellow seeds beside it',
    description:
      'End-to-end precision agriculture platform serving three specialized predictive models behind a unified Flask REST interface enriched with live environmental weather telemetry.',
    points: [
      'Scikit-learn crop recommendation classifier achieving 92% validation accuracy using N-P-K, pH, humidity, rainfall, and live Weather API context',
      'Nutrient-gap fertilizer advisory engine computing exact N-P-K deficits and recommending targeted soil corrections',
      'PyTorch Convolutional Neural Network classifying 38+ plant diseases across 14 crop varieties at 94% accuracy',
    ],
    stack: ['PyTorch', 'CNN', 'Scikit-learn', 'Flask', 'Python', 'Weather API', 'REST APIs', 'Bootstrap'],
  },
]

export const research = {
  intro:
    'Constrained optimization modeling for IEEE GeoAI research, network analysis for governance, and visual methodology communication.',
  items: [
    {
      title: 'Constrained Nonlinear Optimization for GeoAI (IEEE Backbone)',
      badge: 'Circadian Connect LLP',
      description:
        'Formulated a mathematical decision framework for satellite imagery AI workflows—jointly modeling parallelism, batch size, and image tile size against runtime, operational cost, infrastructure ceilings, and analytical accuracy for an IEEE journal submission.',
      tags: ['Nonlinear Optimization', 'Satellite Imagery AI', 'IEEE Submission'],
    },
    {
      title: 'Institutional Governance SNA & Substack Writeup',
      badge: 'Public CivicTech POC',
      description:
        'Developed network-level analysis and GenAI experimentation over public institutional datasets to reveal bridges, coordination gaps, and bottlenecks—published with a companion Substack breakdown.',
      link: 'https://lnkd.in/dD6yvwjZ',
      linkLabel: 'Read Substack Writeup',
      tags: ['Social Network Analysis', 'Public Policy', 'CivicTech'],
    },
    {
      title: 'Academic Recommendation — Dr. Jaya Goyal (PhD)',
      badge: 'Letter of Recommendation',
      description:
        'Awarded formal Letter of Recommendation by Dr. Jaya Goyal (PhD), Founder Director at Circadian Connect LLP, recognizing technical rigor on ambiguous multidisciplinary AI & formal-methods research.',
      tags: ['Research Rigor', 'Formal Methods', 'Applied AI'],
    },
  ],
  visuals: [
    {
      title: 'How Methodology Guides Socio-Technical AI Evaluation',
      caption:
        'A mixed-methods framework connecting research design, data quality & pre-registration, applied statistical sensitivity testing, and Responsible AI ethics governance.',
      image: '/images/methodology-visual.jpg',
      tag: 'Research Methodology',
    },
    {
      title: 'From Signals to Safety: Validating Wellbeing AI',
      caption:
        'Turning noisy human behavioral signals into trustworthy, transparent AI through construct clarity, sampling boundaries, bias audits, and human-escalation safety gates.',
      image: '/images/wellbeing-ai-visual.jpg',
      tag: 'AI Validation & Safety',
    },
  ],
}

export const skills = [
  {
    group: 'AI, LLMs & Agentic RAG',
    items: [
      'LangGraph', 'LangChain', 'OpenAI API', 'Gemini 2.5 Flash', 'NVIDIA NIM',
      'pgvector', 'Cross-Encoder Reranking', 'Sentence-Transformers', 'Hugging Face',
      'Document Intelligence & OCR', 'Mistral / Sarvam OCR', 'Langfuse Tracing', 'Prompt Engineering',
    ],
  },
  {
    group: 'Machine Learning & Quant',
    items: [
      'PyTorch', 'Scikit-learn', 'TensorFlow', 'XGBoost', 'Random Forest',
      'Isolation Forest', 'CNN (Computer Vision)', 'SHAP Explainability',
      'ROC-AUC Evaluation', 'Feature Engineering', 'Nonlinear Optimization', 'Social Network Analysis',
    ],
  },
  {
    group: 'Backend & Distributed Systems',
    items: [
      'Python (OOP & asyncio)', 'Django & DRF', 'FastAPI', 'Flask', 'Celery & Celery Beat',
      'REST APIs', 'WebSockets', 'Node.js / Express', 'JWT & RBAC', 'pytest', 'Pydantic v2',
    ],
  },
  {
    group: 'Databases, Cloud & Observability',
    items: [
      'PostgreSQL', 'MongoDB (Aggregations)', 'Redis', 'MySQL', 'SQL (CTEs & Window Fns)',
      'Docker & Compose', 'AWS (EC2, S3, RDS)', 'Linux / Shell', 'CI/CD',
      'Grafana', 'Prometheus', 'Loki & Promtail', 'SAP Joule Studio',
    ],
  },
  {
    group: 'Analytics, BI & Frontend',
    items: [
      'React.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5 / CSS3', 'Tailwind CSS',
      'Pandas', 'NumPy', 'SciPy', 'Power BI', 'Tableau', 'R', 'Selenium WebDriver',
    ],
  },
]

export const certifications = [
  {
    name: 'SAP Certified – Joule Studio Developer',
    issuer: 'SAP',
    date: 'Dec 2026',
    url: 'https://www.credly.com/badges/8b58840f-05a6-4988-8113-219c46cb45e3',
  },
  {
    name: 'AWS Academy Graduate – Cloud Foundations',
    issuer: 'Amazon Web Services',
    date: 'May 2026',
    url: 'https://www.credly.com/badges/72641c8c-afa0-48d9-81a7-a4a266c83aa5/public_url',
  },
  {
    name: 'BCG X – Data Science Job Simulation',
    issuer: 'Forage / BCG X',
    date: 'Mar 2025',
    url: 'https://www.theforage.com/completion-certificates/SKZxezskWgmFjRvj9/Tcz8gTtprzAS4xSoK_SKZxezskWgmFjRvj9_cBdnmMW8crLFW65iz_1743236531815_completion_certificate.pdf',
  },
  {
    name: 'Deloitte Australia – Data Analytics Simulation',
    issuer: 'Forage / Deloitte',
    date: 'Sep 2025',
    url: 'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_cBdnmMW8crLFW65iz_1759054585555_completion_certificate.pdf',
  },
]

export const education = [
  {
    school: 'Shah And Anchor Kutchhi Engineering College',
    degree: 'B.E. / B.Tech in Information Technology',
    period: 'Nov 2022 – May 2026',
    place: 'Mumbai, Maharashtra',
    note: 'Coursework: Machine Learning, Deep Learning, Data Structures & Algorithms, DBMS, Operating Systems, Probability & Statistics, Formal Language & Automata Theory.',
  },
  {
    school: 'St. George Junior College (Nagpur University)',
    degree: 'Higher Secondary Certificate (HSC) — 84%',
    period: '2020 – 2022',
    place: 'Nagpur, Maharashtra',
  },
  {
    school: 'Sanjuba High School',
    degree: 'Secondary School Certificate (SSC) — 87%',
    period: 'Completed 2020',
    place: 'Nagpur, Maharashtra',
  },
]
