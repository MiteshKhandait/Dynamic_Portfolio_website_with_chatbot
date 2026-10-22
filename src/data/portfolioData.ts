import { TechSkill, Project, ExperienceItem } from '@/types/portfolio';

export const PERSONAL_INFO = {
  name: "Mitesh Khandait",
  shortName: "MK",
  title: "Data Scientist & AI / ML Engineer",
  tagline: "Analytical Computer Science graduate specializing in agentic LLM systems, scalable data deduplication pipelines, and predictive machine learning models.",
  summary: "Analytical CS graduate skilled in Python, SQL, data structures, and statistics, turning raw data into actionable insights via Pandas/NumPy EDA, scikit-learn modeling, and Seaborn/Matplotlib visualizations. Hands-on with supervised and unsupervised learning, feature engineering, and cross-validation, with clean, reproducible Git workflows and strong communication for stakeholder-facing impact.",
  email: "miteshkhandait1601@gmail.com",
  phone: "+91-9867435559",
  location: "Pune, MH, India",
  status: "Data Science Intern @ MITRA (State Data Authority)",
  education: {
    institution: "Sinhgad Academy of Engineering",
    degree: "B.E. Computer Science",
    period: "August 2019 — July 2023",
    score: "CGPA: 8.72 / 10.0",
    location: "Pune, MH"
  },
  certifications: [
    "IBM Data Science Professional Certificate (In Progress)",
    "Python Data Science: Regression and Forecasting",
    "Data Structures and Algorithms in Python"
  ],
  socials: {
    github: "https://github.com/MiteshK",
    linkedin: "https://linkedin.com",
    kaggle: "https://kaggle.com",
    huggingface: "https://huggingface.co",
    x: "https://x.com",
  },
  stats: [
    { label: "Records Deduplicated", value: "319K+" },
    { label: "B.E. Degree CGPA", value: "8.72 / 10" },
    { label: "Agentic Backbone", value: "Qwen3 8B" },
    { label: "Clean Master Dataset", value: "318,777" },
  ]
};

// 36 Skills structured in 4 Stepped Amphitheater Tiers (12, 10, 8, 6)
export const TECH_SKILLS: TechSkill[] = [
  // --- TIER 1: Foundations, Core Languages & Essential Data Tools (12 items) ---
  { id: 'python', name: 'Python', category: 'languages', tier: 1, level: 'Expert', description: 'Pandas, NumPy, Scikit-Learn, Pydantic, FastAPI, Ollama, Scripting' },
  { id: 'sql', name: 'SQL', category: 'data-eng', tier: 1, level: 'Expert', description: 'Complex queries, Joins, Aggregations, Schema design, Data manipulation' },
  { id: 'java', name: 'JAVA', category: 'languages', tier: 1, level: 'Advanced', description: 'Core OOP, Data structures, Algorithm implementation, Memory models' },
  { id: 'pandas', name: 'Pandas', category: 'data-eng', tier: 1, level: 'Expert', description: 'EDA, Data deduplication, Schema normalization, Dataframe wrangling' },
  { id: 'numpy', name: 'NumPy', category: 'data-eng', tier: 1, level: 'Expert', description: 'Vectorized computing, Array manipulation, Numeric filtering & metrics' },
  { id: 'git', name: 'Git', category: 'mlops-cloud', tier: 1, level: 'Expert', description: 'Version control, Atomic commits, Branching workflows, GitHub collaboration' },
  { id: 'vscode', name: 'VS Code', category: 'mlops-cloud', tier: 1, level: 'Expert', description: 'Primary IDE, Virtual environment configuration, Python debugging' },
  { id: 'linux', name: 'Linux / Ubuntu', category: 'mlops-cloud', tier: 1, level: 'Advanced', description: 'Ubuntu VM, Shell scripting, Headless environments, Package management' },
  { id: 'fastapi', name: 'FastAPI', category: 'mlops-cloud', tier: 1, level: 'Advanced', description: 'RESTful API architectures, Data platform connectors, Endpoint design' },
  { id: 'pydantic', name: 'Pydantic', category: 'data-eng', tier: 1, level: 'Expert', description: 'Data schema validation, AgentState structuring, Output deterministic parsing' },
  { id: 'jupyter', name: 'Jupyter', category: 'data-eng', tier: 1, level: 'Expert', description: 'Exploratory data analysis, Model experimentation, Visual diagnostics' },
  { id: 'colab', name: 'Google Colab', category: 'mlops-cloud', tier: 1, level: 'Advanced', description: 'Cloud GPU model prototyping, Rapid notebook experimentation' },

  // --- TIER 2: Machine Learning, Modeling & Evaluation (10 items) ---
  { id: 'scikitlearn', name: 'Scikit-Learn', category: 'ml-dl', tier: 2, level: 'Expert', description: 'RandomForestClassifier, Hyperparameter tuning, Cross-validation pipelines' },
  { id: 'randomforest', name: 'Random Forest', category: 'ml-dl', tier: 2, level: 'Expert', description: 'Ensemble decision trees, Gini impurity, Feature importance analysis' },
  { id: 'supervised', name: 'Supervised ML', category: 'ml-dl', tier: 2, level: 'Expert', description: 'Classification, Regression, Churn prediction, Cross-validation' },
  { id: 'unsupervised', name: 'Unsupervised ML', category: 'ml-dl', tier: 2, level: 'Advanced', description: 'Clustering, Customer segmentation, Pattern anomaly detection' },
  { id: 'feature-eng', name: 'Feature Eng.', category: 'ml-dl', tier: 2, level: 'Expert', description: 'Encoding, Scaling, Target leakage avoidance, Behavioral indicators' },
  { id: 'crossval', name: 'Cross-Validation', category: 'ml-dl', tier: 2, level: 'Expert', description: 'K-Fold stratified splits, Overfitting prevention, Model generalization' },
  { id: 'seaborn', name: 'Seaborn', category: 'data-eng', tier: 2, level: 'Expert', description: 'Correlation matrices, Factor plots, Statistical relationship heatmaps' },
  { id: 'matplotlib', name: 'Matplotlib', category: 'data-eng', tier: 2, level: 'Expert', description: 'Custom visualization pipelines, ROC curves, Multi-plot diagnostics' },
  { id: 'eda', name: 'EDA & Stats', category: 'ml-dl', tier: 2, level: 'Expert', description: 'Distribution analysis, Outlier detection, Statistical significance testing' },
  { id: 'dataquality', name: 'Data Quality', category: 'data-eng', tier: 2, level: 'Expert', description: 'YAML-driven validation rules, Sequential pattern removal, Audit logging' },

  // --- TIER 3: Agentic GenAI, LLMs & Databases (8 items) ---
  { id: 'ollama', name: 'Ollama', category: 'genai-llm', tier: 3, level: 'Advanced', description: 'Local LLM execution, Model orchestration, Low-latency inference' },
  { id: 'qwen', name: 'Qwen3 8B', category: 'genai-llm', tier: 3, level: 'Advanced', description: 'Document extraction backbone, Reasoning loops, Natural language parsing' },
  { id: 'agents', name: 'AI Agents', category: 'genai-llm', tier: 3, level: 'Advanced', description: 'Autonomous tool selection, Multi-step execution, Dynamic task routing' },
  { id: 'toolcalling', name: 'Tool Calling', category: 'genai-llm', tier: 3, level: 'Advanced', description: 'Function calling orchestration, Structured schema dispatch, Error recovery' },
  { id: 'docqa', name: 'Document Q&A', category: 'genai-llm', tier: 3, level: 'Advanced', description: 'Multi-format document parsing (PDF, DOCX, TXT), Segment indexing' },
  { id: 'provenance', name: 'Evidence Citing', category: 'genai-llm', tier: 3, level: 'Advanced', description: 'Source verification, Page/paragraph mapping, Hallucination mitigation' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'data-eng', tier: 3, level: 'Advanced', description: 'Relational databases, Enterprise schema design, Structured storage' },
  { id: 'mongodb', name: 'MongoDB', category: 'data-eng', tier: 3, level: 'Advanced', description: 'Document storage, Flexible BSON schemas, Aggregation pipelines' },

  // --- TIER 4: Data Governance, Architecture & Deduplication (6 items) ---
  { id: 'dedup', name: 'Data Dedup', category: 'data-eng', tier: 4, level: 'Expert', description: 'Weighted scoring matching across 6 enterprise fields on 319K+ records' },
  { id: 'kanonymity', name: 'k-Anonymity', category: 'data-eng', tier: 4, level: 'Advanced', description: 'Privacy-preserving data sharing, Pseudonymization, De-identification' },
  { id: 'governance', name: 'Data Governance', category: 'data-eng', tier: 4, level: 'Advanced', description: 'State Data Authority standards, Metadata cataloging, Interoperability' },
  { id: 'apis', name: 'API Architecture', category: 'mlops-cloud', tier: 4, level: 'Advanced', description: 'Data flow connectors, Ingestion pipelines, Structured data access' },
  { id: 'vm', name: 'Ubuntu VM', category: 'mlops-cloud', tier: 4, level: 'Advanced', description: 'Isolated execution environments, Reproducible computational pipelines' },
  { id: 'docker', name: 'Docker', category: 'mlops-cloud', tier: 4, level: 'Proficient', description: 'Containerized data pipelines, Reproducible runtime environments' },
];

export const PROJECTS: Project[] = [
  {
    id: 'ai-data-intelligence',
    title: 'AI-Powered Data Intelligence System',
    category: 'Agentic GenAI & LLMs',
    tagline: 'Autonomous agentic document-processing system utilizing Qwen3 8B, Ollama, and multi-step tool-calling orchestration.',
    description: 'Engineered an autonomous agentic LLM document-processing platform in Python and Ollama with local Qwen3 8B. Enables dynamic tool selection for structured information extraction, document summarization, and interactive Q&A across PDF, DOCX, and TXT files with deterministic validation and strict evidence verification.',
    architectureDetails: [
      'Engineered an agentic LLM document-processing system using Python, Ollama, and Qwen3 8B for autonomous multi-tool selection across PDF, DOCX, and TXT files',
      'Implemented an LLM tool-calling architecture with multi-step orchestration, allowing the agent to dynamically select and execute specialized analytical tools based on natural-language user queries',
      'Built structured execution and validation layers using Pydantic and AgentState, tracking tool calls, results, iterations, execution status, and deterministic response formatting',
      'Developed source-provenance and evidence verification, mapping generated answers back to verified document segments (PDF pages, DOCX paragraphs, TXT lines) to reduce unsupported outputs and improve traceability'
    ],
    metrics: [
      { label: 'Model Backbone', value: 'Qwen3 8B' },
      { label: 'Inference Engine', value: 'Ollama' },
      { label: 'File Formats', value: 'PDF / DOCX / TXT' }
    ],
    techStack: ['Python', 'AI Agents', 'LLM', 'Qwen3 8B', 'Ollama', 'Pydantic', 'AgentState', 'FastAPI'],
    demoUrl: '#',
    githubUrl: 'https://github.com/MiteshK',
    badge: 'In Progress // Featured AI'
  },
  {
    id: 'udyam-deduplication',
    title: 'Enterprise De-duplication Pipeline for Udyam Registrations',
    category: 'Enterprise Data Engineering',
    tagline: 'End-to-end data pipeline consolidating and deduplicating 319K+ multi-year Udyam business enterprise records.',
    description: 'Built a production-grade data deduplication and schema consolidation pipeline at MITRA (Maharashtra Institution for Transformation) under the State Data Authority (SDA) to process 319K+ multi-year Udyam business registration records, with automated corrupted record detection, weighted duplicate scoring, and audit survivorship workflows.',
    architectureDetails: [
      'Built an end-to-end data deduplication pipeline to consolidate and process 319K+ multi-year Udyam business records, including data ingestion, schema standardization, preprocessing, and invalid record detection',
      'Developed a YAML-driven data quality framework to identify and remove corrupted and sequential-pattern records, reducing the dataset from 319,117 to 318,777 valid records',
      'Designed a Udyam number-based duplicate detection and weighted scoring system, comparing enterprise name, owner name, mobile number, email ID, investment, and turnover to identify duplicate and updated business records',
      'Implemented rule-based record survivorship and audit workflows, retaining the latest valid business record while generating separate datasets for the deduplicated master, removed duplicate records with decision reasons, and low-confidence records representing different economic activities'
    ],
    metrics: [
      { label: 'Ingested Records', value: '319,117' },
      { label: 'Clean Master Dataset', value: '318,777' },
      { label: 'Scoring Comparison', value: '6 Key Fields' }
    ],
    techStack: ['Python', 'Pandas', 'NumPy', 'YAML', 'VS Code', 'GitHub', 'Data Quality'],
    demoUrl: '#',
    githubUrl: 'https://github.com/MiteshK',
    badge: 'Government Scale Pipeline'
  },
  {
    id: 'customer-churn-predictor',
    title: 'Customer Churn Predictor & Retention Engine',
    category: 'Predictive Machine Learning',
    tagline: 'Supervised machine learning classification pipeline forecasting customer churn with hyperparameter-tuned Random Forest.',
    description: 'Developed an end-to-end predictive machine learning solution using historical customer data to help businesses proactively identify and retain at-risk customers, analyzing behavioral and service-related drivers to inform targeted commercial retention strategies.',
    architectureDetails: [
      'Conducted comprehensive Exploratory Data Analysis (EDA) on customer behavioral and service-related features, uncovering critical churn risk patterns',
      'Engineered behavioral features including contract type, payment method, internet service, and customer support usage, applying scaling and categorical encoding',
      'Implemented and hyperparameter-tuned a RandomForestClassifier with cross-validation to maximize decision boundary generalization and prevent overfitting',
      'Evaluated model performance using Accuracy, Precision, Recall, and F1-score, delivering actionable feature importance insights to support targeted customer retention interventions'
    ],
    metrics: [
      { label: 'Algorithm', value: 'RandomForest' },
      { label: 'Evaluation Metrics', value: 'Precision / Recall / F1' },
      { label: 'Driver Analysis', value: 'Contract & Usage' }
    ],
    techStack: ['Python', 'NumPy', 'Pandas', 'Scikit-Learn', 'Seaborn', 'Matplotlib'],
    demoUrl: '#',
    githubUrl: 'https://github.com/MiteshK',
    badge: 'Supervised ML Model'
  },
  {
    id: 'gov-data-architecture',
    title: 'Government Data Platform & Privacy-Preserving Architecture',
    category: 'Data Architecture & Governance',
    tagline: 'Backend data flow and privacy-preserving data monetization research under the State Data Authority (SDA) at MITRA.',
    description: 'Conducted technical research and architecture design under the State Data Authority (SDA) at MITRA. Focused on anonymization and pseudonymization techniques, connector architectures, schema standardization, and data monetization frameworks for public sector datasets.',
    architectureDetails: [
      'Conducted extensive research on government data monetization and privacy-preserving data sharing, studying anonymization and pseudonymization techniques including k-anonymity',
      'Explored practical mechanisms to transform raw administrative government datasets into secure, usable data products and services',
      'Worked on backend and data architecture for a government data platform, designing the end-to-end flow from multiple data sources through connectors, APIs, schema standardization, data ingestion, storage, cataloging, and interoperability',
      'Established structured schema cataloging to enable seamless, governed access across government departments'
    ],
    metrics: [
      { label: 'Privacy Framework', value: 'k-Anonymity' },
      { label: 'Architecture Type', value: 'Data Platform' },
      { label: 'Authority', value: 'MITRA (SDA)' }
    ],
    techStack: ['Python', 'SQL', 'Data Governance', 'k-Anonymity', 'PostgreSQL', 'FastAPI'],
    demoUrl: '#',
    githubUrl: 'https://github.com/MiteshK',
    badge: 'GovTech Architecture'
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-mitra',
    role: 'Data Science Intern',
    company: 'Maharashtra Institution for Transformation (MITRA)',
    period: '2026 — Present',
    location: 'Pune / Mumbai, MH',
    summary: 'Working under the STATE DATA AUTHORITY (SDA) in MITRA on high-impact public sector data platforms, enterprise deduplication pipelines, and privacy-preserving data sharing architectures.',
    highlights: [
      'Designed and developed an automated data cleaning and de-duplication pipeline for the Kolhapur Udyam enterprise dataset (319K+ records), involving datatype standardization, corrupted data removal, data quality checks, and multi-field duplicate identification using Enterprise Name, Owner Name, Mobile Number, and Email ID.',
      'Conducted extensive research on government data monetization and privacy-preserving data sharing, studying anonymization and pseudonymization techniques including k-anonymity, and exploring how government datasets can be transformed into usable data products and services.',
      'Worked on backend and data architecture for a government data platform, designing the flow from multiple data sources through connectors, APIs, schema standardization, data ingestion, storage, cataloging, and interoperability to enable structured access to government datasets.'
    ],
    skills: ['Python', 'Pandas', 'NumPy', 'SQL', 'Data Governance', 'k-Anonymity', 'Pipeline Architecture', 'Git']
  },
  {
    id: 'exp-education',
    role: 'B.E. in Computer Science (CGPA: 8.72 / 10.0)',
    company: 'Sinhgad Academy of Engineering (SAOE)',
    period: 'August 2019 — July 2023',
    location: 'Pune, MH',
    summary: 'Graduated with First Class with Distinction. Focused on data structures, algorithms, database management, statistical analysis, and software engineering foundations.',
    highlights: [
      'Achieved academic excellence with an overall CGPA of 8.72 / 10.0 in Computer Science Engineering.',
      'Active member of ACES (Computer Department Student Council), organizing technical events, student meetings, leadership initiatives, and technical recruitment interviews.',
      'Active member of NSS (National Service Scheme), organizing community welfare programs, public awareness meetings, and leadership drives.',
      'Completed certifications in Python Data Science (Regression and Forecasting) and Data Structures & Algorithms in Python.'
    ],
    skills: ['Python', 'JAVA', 'SQL', 'Data Structures', 'Algorithms', 'Statistics', 'Leadership']
  }
];
