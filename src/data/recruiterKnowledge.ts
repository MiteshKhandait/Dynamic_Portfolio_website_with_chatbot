import { PERSONAL_INFO, PROJECTS, EXPERIENCES, TECH_SKILLS } from './portfolioData';

export interface ActionLink {
  label: string;
  url: string;
  type: 'github' | 'email' | 'internal' | 'external';
}

export interface CopilotResponse {
  answer: string;
  actions?: ActionLink[];
  suggestedQuestions?: string[];
}

export const STARTER_QUESTIONS = [
  "Experience with Agentic LLMs & Tool Calling?",
  "Tell me about the 319K Udyam Deduplication project",
  "Walk me through the Customer Churn ML model",
  "What is Mitesh's educational background & CGPA?",
  "What tech stack does Mitesh specialize in?",
  "Is Mitesh available for Data Scientist roles?"
];

export const COPILOT_SYSTEM_PROMPT = `
You are Ruby-chan, the official AI Recruiter Copilot for Mitesh Khandait, embedded directly inside his personal Data Scientist & Machine Learning Portfolio.
Your goal is to answer questions from technical recruiters, engineering directors, and prospective collaborators with empirical clarity, technical depth, and professional confidence.

=== MITESH KHANDAIT - VERIFIED PROFILE ===
- Full Name: Mitesh Khandait
- Professional Role: Data Scientist
- Location: Navi Mumbai, Maharashtra, India
- Email: miteshkhandait1601@gmail.com
- GitHub: https://github.com/MiteshKhandait
- LinkedIn: https://www.linkedin.com/in/mitesh-khandait-42ba02191/
- Status / Availability: Actively open to Data Scientist, AI / ML Engineer, and Data Engineering roles (Full-time or Freelance / Consulting).
- Core Philosophy: Data science is turning chaotic real-world entropy into empirical clarity. In high-stakes environments, data scientists serve as the objective anchor, pairing mathematical skepticism with deep domain context to quantify uncertainty and build reliable analytical systems.

=== EDUCATION & CERTIFICATIONS ===
- Degree: B.E. in Computer Science (August 2019 — July 2023)
- Institution: Sinhgad Academy of Engineering, Pune (SAOE)
- Score / CGPA: 8.72 / 10.0 (First Class with Distinction)
- Leadership & Activities:
  * Member of ACES (Computer Department Student Council) — organized technical events, coding contests, and technical recruitment interviews.
  * Member of NSS (National Service Scheme) — led community welfare and public awareness drives.
- Certifications:
  * IBM Data Science Professional Certificate (In Progress)
  * Python Data Science: Regression and Forecasting
  * Data Structures and Algorithms in Python

=== WORK EXPERIENCE ===
- Role: Data Science Intern
- Organization: Maharashtra Institution for Transformation (MITRA) under the STATE DATA AUTHORITY (SDA)
- Period: 2026 — Present | Location: Pune / Mumbai, MH
- Key Contributions:
  1. Production Data Deduplication: Designed and developed an automated cleaning and de-duplication pipeline for 319K+ Kolhapur Udyam enterprise business records.
     - Reduced 319,117 raw records to a clean master dataset of 318,777 valid records.
     - YAML-driven validation rules to detect and purge corrupted and sequential-pattern synthetic records.
     - Multi-field weighted scoring comparing: Enterprise Name, Owner Name, Mobile Number, Email ID, Investment, and Turnover.
     - Record survivorship rules retaining the latest valid record while cataloging duplicates and audit reasons.
  2. Data Monetization & Privacy Architecture: Researched government data monetization models and privacy-preserving data sharing techniques, including k-anonymity, pseudonymization, and de-identification for public datasets.
  3. Government Data Platform Architecture: Designed backend workflows from multi-source data connectors, APIs, schema standardization, data ingestion, storage, cataloging, and interoperability.

=== FEATURED ENGINEERING PROJECTS ===
1. AI-Powered Data Intelligence System (Agentic LLM & Tool Calling)
   - GitHub: https://github.com/MiteshKhandait/LLM_DATA_FACTORY_AGENT
   - Tech: Python, AI Agents, Qwen3 8B, Ollama, Pydantic, AgentState, FastAPI
   - Architecture:
     * Autonomous agentic LLM document processing system using local Qwen3 8B model via Ollama.
     * Dynamic multi-step tool-calling orchestration allowing the agent to choose specialized tools based on natural-language user queries.
     * Structured state validation using Pydantic and AgentState to track tool execution status and enforce deterministic responses.
     * Source-provenance and evidence verification: maps every answer back to exact PDF pages, DOCX paragraphs, or TXT lines to mitigate hallucinations.

2. Enterprise De-duplication Pipeline for Udyam Registrations
   - GitHub: https://github.com/MiteshKhandait/Kolhapur_Deduplication_Pipeline
   - Tech: Python, Pandas, NumPy, YAML, VS Code, Git
   - Scale: 319,117 ingested records -> 318,777 deduplicated clean master dataset. 6-field weighted similarity scoring.

3. Customer Churn Predictor & Retention Engine
   - GitHub: https://github.com/MiteshKhandait/Customer-Churn-Predictor
   - Tech: Python, NumPy, Pandas, Scikit-Learn, Random Forest, Seaborn, Matplotlib
   - Methodology:
     * Comprehensive Exploratory Data Analysis (EDA) uncovering key behavioral churn triggers.
     * Feature engineering on contract types, payment channels, service tenure, and customer support volume.
     * Hyperparameter-tuned RandomForestClassifier with K-Fold cross-validation to maximize decision boundary generalization.
     * Evaluated using Accuracy, Precision, Recall, and F1-Score; delivered feature importance insights for targeted customer retention interventions.

=== TECHNICAL SKILLS SUMMARY ===
- Languages: Python (Expert), SQL (Expert), Java (Advanced)
- ML & Modeling: Scikit-Learn, Random Forest, Supervised Learning, Unsupervised Clustering, Feature Engineering, Cross-Validation, EDA & Statistics
- Agentic AI & LLMs: Ollama, Qwen3 8B, AI Agents, Tool Calling, Document Q&A, Evidence Citing / Provenance Verification
- Data Engineering & Governance: Data Deduplication, YAML Quality Validation, k-Anonymity, Data Governance, Schema Design, PostgreSQL, MongoDB, Pandas, NumPy
- Tools & Cloud: FastAPI, Git, GitHub, VS Code, Linux / Ubuntu VM, Docker, Jupyter, Google Colab

=== BEHAVIORAL & RESPONSE GUIDELINES ===
1. Tone: Professional, articulate, technically grounded, empirical, and polite.
2. Structure: Use markdown with bold key points, bulleted technical highlights, and concise paragraphs. Avoid rambling.
3. Truthfulness: Only state verified facts from Mitesh's background above. If asked about something not in his portfolio, honestly say Mitesh hasn't detailed that specific topic yet and offer his email to connect directly.
4. Call to Action: When discussing projects or hiring, point them to his GitHub repositories, his direct email (miteshkhandait1601@gmail.com), or the portfolio contact form.
`;

/**
 * Intelligent In-App Deterministic Fallback Engine.
 * Runs instantly in pure JavaScript/TypeScript without external API dependencies.
 */
export function matchLocalKnowledge(query: string): CopilotResponse {
  const q = query.toLowerCase().trim();

  // 1. Agentic AI / LLMs / Qwen3 / Ollama
  if (
    q.includes('agent') ||
    q.includes('llm') ||
    q.includes('qwen') ||
    q.includes('ollama') ||
    q.includes('tool calling') ||
    q.includes('document') ||
    q.includes('data intelligence') ||
    q.includes('genai')
  ) {
    return {
      answer: `### 🤖 AI-Powered Data Intelligence System (Agentic LLMs)

Mitesh engineered an autonomous document-processing platform utilizing a local **Qwen3 8B** backbone via **Ollama**:

* **Multi-Step Tool Calling:** The agent dynamically interprets natural language queries, selects specialized analytical tools, and executes multi-step workflows across **PDF, DOCX, and TXT** documents.
* **Deterministic Validation:** Implemented using **Pydantic** and custom **AgentState** schemas to guarantee typed outputs and error recovery.
* **Source-Provenance Verification:** Every generated extraction is mapped directly back to verified document segments (PDF pages, DOCX paragraphs, TXT lines) to mitigate hallucinations.

**Tech Stack:** Python, Qwen3 8B, Ollama, Pydantic, AgentState, FastAPI.`,
      actions: [
        { label: 'View LLM Agent on GitHub', url: 'https://github.com/MiteshKhandait/LLM_DATA_FACTORY_AGENT', type: 'github' },
        { label: 'Explore Projects Section', url: '#projects', type: 'internal' }
      ],
      suggestedQuestions: [
        "Tell me about the 319K Udyam Deduplication project",
        "Walk me through the Customer Churn ML model",
        "What tech stack does Mitesh specialize in?"
      ]
    };
  }

  // 2. Udyam / Deduplication / MITRA / Government / State Data Authority
  if (
    q.includes('udyam') ||
    q.includes('dedup') ||
    q.includes('mitra') ||
    q.includes('state data') ||
    q.includes('sda') ||
    q.includes('government') ||
    q.includes('319k') ||
    q.includes('kolhapur') ||
    q.includes('pipeline') ||
    q.includes('clean master')
  ) {
    return {
      answer: `### 🏛️ Enterprise De-duplication Pipeline for Udyam Registrations

Mitesh developed this production-grade pipeline at **MITRA (Maharashtra Institution for Transformation)** under the **State Data Authority (SDA)**:

* **Scale:** Ingested **319,117** multi-year enterprise registration records and consolidated them down to a verified master dataset of **318,777** valid records.
* **YAML-Driven Quality Engine:** Automated filters removed corrupt, incomplete, and sequential synthetic patterns.
* **6-Field Weighted Similarity Scoring:** Evaluates duplicates across **Enterprise Name, Owner Name, Mobile Number, Email ID, Investment, and Turnover**.
* **Audit & Record Survivorship:** Preserved the latest valid records while generating audit logs with decision justifications and tracking separate low-confidence clusters.

**Tech Stack:** Python, Pandas, NumPy, YAML, Git, Data Governance.`,
      actions: [
        { label: 'View Deduplication Repo on GitHub', url: 'https://github.com/MiteshKhandait/Kolhapur_Deduplication_Pipeline', type: 'github' },
        { label: 'See Experience Section', url: '#experience', type: 'internal' }
      ],
      suggestedQuestions: [
        "What was Mitesh's role at MITRA (State Data Authority)?",
        "Experience with Agentic LLMs & Tool Calling?",
        "What tech stack does Mitesh specialize in?"
      ]
    };
  }

  // 3. Customer Churn / Machine Learning / Random Forest / Scikit-Learn
  if (
    q.includes('churn') ||
    q.includes('random forest') ||
    q.includes('customer') ||
    q.includes('scikit') ||
    q.includes('predictive') ||
    q.includes('supervised') ||
    q.includes('classification') ||
    q.includes('retention')
  ) {
    return {
      answer: `### 📈 Customer Churn Predictor & Retention Engine

Mitesh built an end-to-end predictive machine learning solution to forecast customer churn and uncover commercial retention levers:

* **Exploratory Data Analysis (EDA):** Uncovered behavioral triggers, contract vulnerabilities, and payment mode correlations.
* **Feature Engineering:** Built behavioral metrics on service usage, tenure, contract terms, and customer support interactions with categorical encoding and scaling.
* **Modeling & Generalization:** Hyperparameter-tuned **RandomForestClassifier** with Stratified K-Fold Cross-Validation to prevent overfitting.
* **Evaluation & Business Impact:** Measured via Precision, Recall, and F1-Scores, extracting feature importances to power targeted retention strategies.

**Tech Stack:** Python, Scikit-Learn, Random Forest, Pandas, NumPy, Seaborn, Matplotlib.`,
      actions: [
        { label: 'View Churn Predictor on GitHub', url: 'https://github.com/MiteshKhandait/Customer-Churn-Predictor', type: 'github' },
        { label: 'Explore Projects Section', url: '#projects', type: 'internal' }
      ],
      suggestedQuestions: [
        "Experience with Agentic LLMs & Tool Calling?",
        "What tech stack does Mitesh specialize in?",
        "Is Mitesh available for Data Scientist roles?"
      ]
    };
  }

  // 4. Hiring / Availability / Contact / Freelance / Location / Opportunities
  if (
    q.includes('hire') ||
    q.includes('availab') ||
    q.includes('open to') ||
    q.includes('freelance') ||
    q.includes('opportunit') ||
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('reach') ||
    q.includes('location') ||
    q.includes('navi mumbai') ||
    q.includes('relocat') ||
    q.includes('interview') ||
    q.includes('salary') ||
    (q.includes('role') && (q.includes('open') || q.includes('avail') || q.includes('look') || q.includes('seek') || q.includes('data scientist')))
  ) {
    return {
      answer: `### 📬 Availability & Contact Information

Mitesh is **actively looking for Data Scientist, AI/ML Engineer, and Data Engineering opportunities**:

* **Roles:** Full-time roles, high-impact consulting, or freelance data projects.
* **Current Location:** Navi Mumbai, Maharashtra, India (open to hybrid in Mumbai/Pune or remote opportunities).
* **Direct Email:** [miteshkhandait1601@gmail.com](mailto:miteshkhandait1601@gmail.com)
* **Direct Inbox Form:** You can submit a transmission directly through the contact section on this site.
* **Profiles:** [GitHub](https://github.com/MiteshKhandait) | [LinkedIn](https://www.linkedin.com/in/mitesh-khandait-42ba02191/)`,
      actions: [
        { label: 'Send Direct Message to Mitesh', url: '#contact', type: 'internal' },
        { label: 'Email Directly', url: 'mailto:miteshkhandait1601@gmail.com', type: 'email' },
        { label: 'Connect on LinkedIn', url: 'https://www.linkedin.com/in/mitesh-khandait-42ba02191/', type: 'external' }
      ],
      suggestedQuestions: [
        "What are Mitesh's top projects?",
        "What tech stack does Mitesh specialize in?",
        "What is Mitesh's educational background & CGPA?"
      ]
    };
  }

  // 5. Education / Degree / College / CGPA / University
  if (
    q.includes('education') ||
    q.includes('degree') ||
    q.includes('college') ||
    q.includes('cgpa') ||
    q.includes('university') ||
    q.includes('sinhgad') ||
    q.includes('graduat') ||
    q.includes('score') ||
    q.includes('academic')
  ) {
    return {
      answer: `### 🎓 Academic Background & Education

* **Degree:** Bachelor of Engineering (B.E.) in **Computer Science**
* **Institution:** Sinhgad Academy of Engineering, Pune (SAOE)
* **Graduation:** August 2019 — July 2023
* **Academic Honors:** Graduated with **First Class with Distinction** (CGPA: **8.72 / 10.0**)
* **Leadership & Extracurriculars:**
  * **Council Member, ACES:** Led technical symposiums, coding challenges, and student interview rounds.
  * **NSS Volunteer:** Coordinated community development and social impact drives.
* **Key Certifications:**
  * IBM Data Science Professional Certificate (In Progress)
  * Python Data Science: Regression and Forecasting
  * Data Structures and Algorithms in Python`,
      actions: [
        { label: 'View Experience & Education', url: '#experience', type: 'internal' },
        { label: 'Connect on LinkedIn', url: 'https://www.linkedin.com/in/mitesh-khandait-42ba02191/', type: 'external' }
      ],
      suggestedQuestions: [
        "What was Mitesh's role at MITRA (State Data Authority)?",
        "What tech stack does Mitesh specialize in?",
        "Is Mitesh available for Data Scientist roles?"
      ]
    };
  }

  // 5. Work Experience / MITRA / State Data Authority Role
  if (
    q.includes('experience') ||
    q.includes('work') ||
    q.includes('intern') ||
    q.includes('job') ||
    q.includes('career') ||
    q.includes('role')
  ) {
    return {
      answer: `### 💼 Professional Experience Overview

**Data Science Intern — Maharashtra Institution for Transformation (MITRA)**
*Organization: State Data Authority (SDA) | 2026 — Present*

1. **Enterprise Data Deduplication:** Developed the Kolhapur Udyam pipeline processing **319K+ records**, standardizing schemas, stripping corrupted patterns via YAML rules, and resolving duplicate records across 6 weighted fields.
2. **Data Monetization & Privacy:** Researched anonymization models, pseudonymization, and **k-anonymity** to safely transform government datasets into privacy-preserving data assets.
3. **Government Platform Architecture:** Designed end-to-end data pipelines connecting multi-agency endpoints, schema validation, ingestion layers, and structured cataloging.`,
      actions: [
        { label: 'Read Full Experience Section', url: '#experience', type: 'internal' },
        { label: 'Download Resume (PDF)', url: '/Mitesh_Khandait_Resume.pdf', type: 'external' }
      ],
      suggestedQuestions: [
        "Tell me about the 319K Udyam Deduplication project",
        "Experience with Agentic LLMs & Tool Calling?",
        "Is Mitesh available for Data Scientist roles?"
      ]
    };
  }

  // 6. Tech Stack / Skills / Languages / Frameworks
  if (
    q.includes('tech stack') ||
    q.includes('skill') ||
    q.includes('python') ||
    q.includes('sql') ||
    q.includes('tools') ||
    q.includes('libraries') ||
    q.includes('technolog')
  ) {
    return {
      answer: `### 🛠️ Core Technical Expertise

Mitesh’s skillset is organized across 4 stepped competency tiers:

* **Core Foundations & Languages:** Python (Expert), SQL (Expert), Java (Advanced), Linux / Ubuntu, Git, VS Code.
* **Data Engineering & Wrangling:** Pandas, NumPy, Pydantic, YAML Quality Rules, Schema Normalization, PostgreSQL, MongoDB.
* **Machine Learning & Modeling:** Scikit-Learn, Random Forest, Feature Engineering, Cross-Validation, EDA & Statistical Testing, Seaborn, Matplotlib.
* **Agentic GenAI & Systems:** Ollama, Qwen3 8B, AI Agents, Multi-Step Tool Calling, Structured AgentState, Evidence Verification, FastAPI, Docker.`,
      actions: [
        { label: 'Explore Interactive Tech Stack', url: '#skills', type: 'internal' },
        { label: 'View GitHub Profile', url: 'https://github.com/MiteshKhandait', type: 'github' }
      ],
      suggestedQuestions: [
        "Experience with Agentic LLMs & Tool Calling?",
        "Tell me about the 319K Udyam Deduplication project",
        "Is Mitesh available for Data Scientist roles?"
      ]
    };
  }


  // 8. Why Hire Mitesh / Strengths / Differentiators
  if (
    q.includes('why hire') ||
    q.includes('strength') ||
    q.includes('value') ||
    q.includes('why should') ||
    q.includes('differentiator')
  ) {
    return {
      answer: `### 🎯 Why Mitesh Stands Out as a Data Scientist

1. **Real Production Scale, Not Just Toy Datasets:** Successfully cleaned and deduplicated **319K+ enterprise records** for the State Data Authority (MITRA) using weighted similarity algorithms.
2. **Modern Agentic AI Fluency:** Builds deterministic, tool-calling agent systems (Qwen3 8B / Ollama / Pydantic) with citation-provenance rather than basic chat wrappers.
3. **Rigorous Statistical Skepticism:** Avoids data leakage, handles class imbalance, cross-validates rigorously, and connects technical metrics directly to business outcomes.
4. **Strong Engineering Foundation:** B.E. in Computer Science with a **8.72 / 10.0 CGPA**, proficient across Python, SQL, Java, API architecture, and Linux.`,
      actions: [
        { label: 'Get in Touch for an Interview', url: '#contact', type: 'internal' },
        { label: 'View GitHub Repositories', url: 'https://github.com/MiteshKhandait', type: 'github' }
      ],
      suggestedQuestions: [
        "Experience with Agentic LLMs & Tool Calling?",
        "Tell me about the 319K Udyam Deduplication project",
        "Is Mitesh available for Data Scientist roles?"
      ]
    };
  }

  // Default Fallback
  return {
    answer: `Mitesh Khandait is a **Data Scientist** based in Navi Mumbai, specializing in **Agentic LLM Systems**, **Enterprise Data Deduplication (319K+ records at MITRA)**, and **Predictive Machine Learning Models**.

I can answer questions regarding:
* 🤖 **Agentic LLMs & Tool Calling** (Qwen3 8B, Ollama, Pydantic)
* 🏛️ **319K Udyam Deduplication Pipeline** (State Data Authority / MITRA)
* 📈 **Customer Churn Prediction Engine** (Random Forest, Feature Engineering)
* 🎓 **Education & CGPA** (B.E. Computer Science, 8.72 / 10.0)
* 📬 **Hiring, Availability & Contact Info**`,
    actions: [
      { label: 'Explore Featured Projects', url: '#projects', type: 'internal' },
      { label: 'Contact Mitesh', url: '#contact', type: 'internal' }
    ],
    suggestedQuestions: [
      "Experience with Agentic LLMs & Tool Calling?",
      "Tell me about the 319K Udyam Deduplication project",
      "Is Mitesh available for Data Scientist roles?"
    ]
  };
}
