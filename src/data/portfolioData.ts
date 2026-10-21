import { TechSkill, Project, ExperienceItem } from '@/types/portfolio';

export const PERSONAL_INFO = {
  name: "Alex Vance",
  shortName: "AV",
  title: "AI Engineer & Data Scientist",
  tagline: "Engineering production-grade intelligent systems and high-throughput ML pipelines from mathematical foundations.",
  email: "alex.vance.ai@gmail.com",
  location: "San Francisco, CA / Remote",
  status: "Available for Senior AI & ML Roles",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    kaggle: "https://kaggle.com",
    huggingface: "https://huggingface.co",
    x: "https://x.com",
  },
  stats: [
    { label: "Production Models", value: "18+" },
    { label: "Vector Search P99", value: "<15ms" },
    { label: "Data Pipeline Scale", value: "25TB+" },
    { label: "Inference Latency Cut", value: "65%" },
  ]
};

// 36 Skills structured in 4 Stepped Amphitheater Tiers (12, 10, 8, 6)
export const TECH_SKILLS: TechSkill[] = [
  // --- TIER 1: Foundations & Core Languages (12 items) ---
  { id: 'python', name: 'Python', category: 'languages', tier: 1, level: 'Expert', description: 'Metaprogramming, AsyncIO, PyTorch, C-Extensions, Cython' },
  { id: 'cpp', name: 'C++', category: 'languages', tier: 1, level: 'Advanced', description: 'CUDA kernel writing, high-perf inference, memory profiling' },
  { id: 'typescript', name: 'TypeScript', category: 'languages', tier: 1, level: 'Advanced', description: 'Type-safe AI dashboards, streaming web clients, Next.js' },
  { id: 'sql', name: 'SQL', category: 'data-eng', tier: 1, level: 'Expert', description: 'Window functions, CTEs, query plan optimization, indexing' },
  { id: 'bash', name: 'Bash', category: 'mlops-cloud', tier: 1, level: 'Advanced', description: 'Cluster automation, headless server scripting, CI/CD' },
  { id: 'r', name: 'R', category: 'languages', tier: 1, level: 'Proficient', description: 'Statistical testing, bayesian estimation, survival analysis' },
  { id: 'react', name: 'React', category: 'languages', tier: 1, level: 'Advanced', description: 'Interactive AI model visualizers, streaming UI' },
  { id: 'nextjs', name: 'Next.js', category: 'languages', tier: 1, level: 'Advanced', description: 'Full-stack AI apps, Edge functions, SSR' },
  { id: 'fastapi', name: 'FastAPI', category: 'mlops-cloud', tier: 1, level: 'Expert', description: 'High-throughput async model serving, WebSockets, OpenAPI' },
  { id: 'nodejs', name: 'Node.js', category: 'languages', tier: 1, level: 'Advanced', description: 'Server-sent events, streaming audio/text LLM proxies' },
  { id: 'git', name: 'Git', category: 'mlops-cloud', tier: 1, level: 'Expert', description: 'Version control, atomic commits, submodule management' },
  { id: 'linux', name: 'Linux', category: 'mlops-cloud', tier: 1, level: 'Expert', description: 'Kernel tuning, systemd, GPU driver & NVIDIA container toolkit' },

  // --- TIER 2: Machine Learning & Deep Learning (10 items) ---
  { id: 'pytorch', name: 'PyTorch', category: 'ml-dl', tier: 2, level: 'Expert', description: 'Custom autograd, distributed training (DDP/FSDP), torch.compile' },
  { id: 'tensorflow', name: 'TensorFlow', category: 'ml-dl', tier: 2, level: 'Advanced', description: 'Production TFX pipelines, TF Serving, SavedModel export' },
  { id: 'scikitlearn', name: 'Scikit-Learn', category: 'ml-dl', tier: 2, level: 'Expert', description: 'Ensemble methods, custom pipeline transformers, hyperopt' },
  { id: 'opencv', name: 'OpenCV', category: 'ml-dl', tier: 2, level: 'Advanced', description: 'Image filtering, morphological ops, edge detection, video streams' },
  { id: 'huggingface', name: 'HuggingFace', category: 'genai-llm', tier: 2, level: 'Expert', description: 'PEFT, LoRA, QLoRA, Accelerate, Datasets, Tokenizers' },
  { id: 'xgboost', name: 'XGBoost', category: 'ml-dl', tier: 2, level: 'Expert', description: 'Gradient boosting, tree pruning, early stopping, SHAP analysis' },
  { id: 'numpy', name: 'NumPy', category: 'data-eng', tier: 2, level: 'Expert', description: 'Vectorized linear algebra, tensor broadcasting, einsum' },
  { id: 'pandas', name: 'Pandas', category: 'data-eng', tier: 2, level: 'Expert', description: 'Exploratory data analysis, multi-index aggregation, parquet IO' },
  { id: 'polars', name: 'Polars', category: 'data-eng', tier: 2, level: 'Advanced', description: 'Rust-powered multithreaded fast DataFrame query execution' },
  { id: 'jax', name: 'JAX', category: 'ml-dl', tier: 2, level: 'Proficient', description: 'Functional transformations, vmap, pmap, TPU acceleration' },

  // --- TIER 3: GenAI, LLMs & Vector Databases (8 items) ---
  { id: 'langchain', name: 'LangChain', category: 'genai-llm', tier: 3, level: 'Expert', description: 'Stateful cognitive agents, tool dispatch, output parsers' },
  { id: 'llamaindex', name: 'LlamaIndex', category: 'genai-llm', tier: 3, level: 'Expert', description: 'Advanced RAG pipelines, hierarchical chunking, hybrid retrieval' },
  { id: 'vllm', name: 'vLLM', category: 'genai-llm', tier: 3, level: 'Advanced', description: 'PagedAttention, continuous batching, tensor parallel serving' },
  { id: 'vectordb', name: 'Vector DBs', category: 'genai-llm', tier: 3, level: 'Expert', description: 'HNSW indexing, cosine similarity search, Pinecone/Chroma/Milvus' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'data-eng', tier: 3, level: 'Expert', description: 'pgvector extension, spatial queries, partitioning, ACID stores' },
  { id: 'mongodb', name: 'MongoDB', category: 'data-eng', tier: 3, level: 'Advanced', description: 'Document stores, aggregation pipelines, JSON schema validation' },
  { id: 'redis', name: 'Redis', category: 'data-eng', tier: 3, level: 'Advanced', description: 'Semantic caching, session states, Pub/Sub pub-sub queuing' },
  { id: 'docker', name: 'Docker', category: 'mlops-cloud', tier: 3, level: 'Expert', description: 'Multi-stage builds, NVIDIA runtime, isolated reproducibility' },

  // --- TIER 4: MLOps, Orchestration & Cloud (6 items) ---
  { id: 'aws', name: 'AWS Cloud', category: 'mlops-cloud', tier: 4, level: 'Advanced', description: 'SageMaker, ECS, S3, Lambda, EC2 GPU clusters (G5/P4d)' },
  { id: 'gcp', name: 'Google Cloud', category: 'mlops-cloud', tier: 4, level: 'Advanced', description: 'Vertex AI, BigQuery, Google Cloud Storage, Dataproc' },
  { id: 'mlflow', name: 'MLflow', category: 'mlops-cloud', tier: 4, level: 'Expert', description: 'Experiment tracking, model registry, artifact storage' },
  { id: 'kubernetes', name: 'Kubernetes', category: 'mlops-cloud', tier: 4, level: 'Advanced', description: 'KServe, Ray on K8s, autoscaling GPU nodes, Helm charts' },
  { id: 'ray', name: 'Ray Core', category: 'mlops-cloud', tier: 4, level: 'Advanced', description: 'Distributed compute, Ray Tune hyperparameter sweeps, Ray Serve' },
  { id: 'triton', name: 'Triton Server', category: 'mlops-cloud', tier: 4, level: 'Advanced', description: 'Multi-model concurrent execution, dynamic batching, ONNX Runtime' },
];

export const PROJECTS: Project[] = [
  {
    id: 'neuro-rag',
    title: 'NeuroCognitive Multi-Agent RAG',
    category: 'Generative AI & LLMs',
    tagline: 'Autonomous agentic system with graph memory, dynamic tool routing, and real-time hallucination prevention.',
    description: 'Designed and deployed an enterprise-grade agentic knowledge retrieval platform that parses unstructured multimodal technical documents, maps semantic relationships via Neo4j graphs, and leverages hybrid dense-sparse vector ranking.',
    architectureDetails: [
      'Built with Llama 3 70B & Mistral fine-tuned using LoRA on specialized domain corpora',
      'Implemented Hierarchical Navigable Small World (HNSW) graph retrieval with pgvector & Pinecone',
      'Asynchronous parallel tool execution engine reducing end-to-end question answering latency to 420ms',
      'Automated semantic evaluation pipeline calculating faithfulness, answer relevancy, and context recall'
    ],
    metrics: [
      { label: 'Retrieval Recall@5', value: '96.8%' },
      { label: 'P95 Latency', value: '420ms' },
      { label: 'Token Cost Reduction', value: '54%' }
    ],
    techStack: ['PyTorch', 'LangChain', 'LlamaIndex', 'vLLM', 'PostgreSQL', 'Docker', 'FastAPI'],
    demoUrl: '#',
    githubUrl: 'https://github.com',
    paperUrl: '#',
    badge: 'Featured Project'
  },
  {
    id: 'omnivision-edge',
    title: 'OmniVision: Sub-Millisecond Industrial Edge CV',
    category: 'Computer Vision & Edge ML',
    tagline: 'Real-time micro-defect detection system processing high-speed manufacturing conveyor video at 120 FPS.',
    description: 'Developed an edge-deployed computer vision pipeline using a customized YOLOv9 architecture with knowledge distillation and TensorRT INT8 quantization, detecting microscopic defects on silicon wafers in real time.',
    architectureDetails: [
      'Custom anchor-free backbone with spatial attention module targeting sub-millimeter scratches',
      'INT8 Post-Training Quantization (PTQ) with calibrated histogram, maintaining 99.2% of FP32 mAP',
      'Zero-copy memory streaming over PCIe utilizing NVIDIA DeepStream SDK and GStreamer pipelines',
      'Zero false negatives achieved across a 48-hour continuous manufacturing stress test'
    ],
    metrics: [
      { label: 'Inference Throughput', value: '120 FPS' },
      { label: 'mAP@0.5', value: '94.6%' },
      { label: 'Edge Power Draw', value: '<25 Watts' }
    ],
    techStack: ['PyTorch', 'OpenCV', 'TensorRT', 'CUDA', 'C++', 'FastAPI', 'Docker'],
    demoUrl: '#',
    githubUrl: 'https://github.com',
    badge: 'Edge Deployed'
  },
  {
    id: 'deepflow-forecasting',
    title: 'DeepFlow: High-Frequency Volatility Forecaster',
    category: 'Data Science & Time Series',
    tagline: 'Transformer-based multi-horizon probabilistic forecasting engine evaluated on 50M+ financial order book events.',
    description: 'Architected an end-to-end quantitative ML pipeline that digests asynchronous tick-level L2 market data, computes rolling order flow toxicity metrics, and predicts near-term volatility spikes with uncertainty bounds.',
    architectureDetails: [
      'Temporal Fusion Transformer (TFT) with self-attention to isolate market regime transitions',
      'High-throughput feature engineering engine written in Polars and Rust processing 100k events/sec',
      'Quantile regression loss function producing calibrated 10th, 50th, and 90th percentile predictions',
      'Backtested with historical out-of-sample data, yielding a Sharpe ratio enhancement of +1.84'
    ],
    metrics: [
      { label: 'Ticks Processed', value: '50M+' },
      { label: 'Sharpe Ratio Delta', value: '+1.84' },
      { label: 'Feature Pipeline Speed', value: '100k evt/s' }
    ],
    techStack: ['Python', 'PyTorch', 'Polars', 'XGBoost', 'Ray', 'PostgreSQL', 'Docker'],
    demoUrl: '#',
    githubUrl: 'https://github.com',
    badge: 'High Throughput'
  },
  {
    id: 'medvqa-multimodal',
    title: 'MedVQA: Multimodal Clinical Intelligence',
    category: 'Deep Learning & Medical AI',
    tagline: 'Vision-Language foundation model fine-tuned for automated radiological scan synthesis and diagnostic reasoning.',
    description: 'Fine-tuned an open-source vision-language model (LLaVA-Med) on de-identified MIMIC-CXR and CheXpert datasets to assist clinicians in rapidly cross-referencing patient radiology images with historical clinical notes.',
    architectureDetails: [
      'Dual encoder architecture fusing ViT-H visual tokens with clinical text embeddings',
      'Contrastive pre-training followed by supervised instruction tuning with QLoRA 4-bit precision',
      'Clinician-aligned safety guardrails rejecting ambiguous queries and citing evidence coordinates',
      'Validated through blind evaluation with 5 board-certified radiologists'
    ],
    metrics: [
      { label: 'BLEU-4 Score', value: '38.4' },
      { label: 'Doctor Agreement', value: '91.2%' },
      { label: 'Model Size', value: '7B (4-bit QLoRA)' }
    ],
    techStack: ['PyTorch', 'HuggingFace', 'Transformers', 'vLLM', 'FastAPI', 'AWS'],
    demoUrl: '#',
    githubUrl: 'https://github.com',
    badge: 'Research Project'
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Lead AI & Machine Learning Engineer',
    company: 'Synthetix AI Systems',
    period: '2024 — Present',
    location: 'San Francisco, CA',
    summary: 'Directing the architecture of multi-agent LLM systems and low-latency inference infrastructure serving 2M+ daily active API calls.',
    highlights: [
      'Scaled vLLM cluster across 16 NVIDIA A100 GPUs, slashing P99 inference latency from 1.2s to 380ms.',
      'Designed self-hosted RAG pipeline integrating pgvector and hybrid reranking for high-precision document synthesis.',
      'Mentored 6 machine learning engineers and established MLOps standards for automated model validation.'
    ],
    skills: ['PyTorch', 'vLLM', 'Ray', 'Kubernetes', 'FastAPI', 'LangChain']
  },
  {
    id: 'exp-2',
    role: 'Senior Data Scientist / ML Engineer',
    company: 'Cognitive Data Labs',
    period: '2022 — 2024',
    location: 'Boston, MA',
    summary: 'Engineered predictive modeling pipelines, feature stores, and computer vision defect classification systems for tier-1 industrial clients.',
    highlights: [
      'Built automated anomaly detection service using XGBoost and autoencoders, preventing an estimated $1.4M in downtime.',
      'Engineered streaming feature pipelines utilizing Polars and Redis handling 50k events/sec.',
      'Authored 2 patent filings for edge model quantization and runtime distillation.'
    ],
    skills: ['Python', 'XGBoost', 'TensorFlow', 'Polars', 'Docker', 'AWS']
  },
  {
    id: 'exp-3',
    role: 'Machine Learning Research Engineer',
    company: 'Vector Research Institute',
    period: '2020 — 2022',
    location: 'Cambridge, MA',
    summary: 'Conducted empirical research in self-supervised representation learning and multimodal vision-language models.',
    highlights: [
      'Trained contrastive visual representations on 20M+ unlabelled scientific images.',
      'Published research findings at NeurIPS workshop and contributed to open-source PyTorch ecosystem.'
    ],
    skills: ['PyTorch', 'NumPy', 'OpenCV', 'Bash', 'Git', 'Linux']
  }
];
