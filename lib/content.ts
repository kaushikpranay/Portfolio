/**
 * Portfolio content.
 * Candidate facts are aligned to the current resume.
 * Enterprise AI competencies and candidate facts aligned to current resume.
 */

export const profile = {
  name: "Kaushik Pranay",
  role: "AI Engineer",
  email: "kaushik.prny@gmail.com",
  phone: "+91 9905252808",
  linkedin: "https://linkedin.com/in/kaushikprny",
  linkedinLabel: "linkedin.com/in/kaushikprny",
  github: "https://github.com/kaushikpranay",
  githubLabel: "github.com/kaushikpranay",
  resumePdf: "/resume.pdf",
  liveRag: "https://rag-system.ddns.net/",
};

export const hero = {
  eyebrow: "AI ENGINEER · TCS",
  headline: "I build reliable AI systems for real-world problems.",
  sub:
    "Generative AI Engineer with 1.5 years of experience building production RAG and agentic AI systems with LangGraph, AWS Bedrock, FastAPI, and PostgreSQL/pgvector.",
  primaryCta: { label: "Enterprise Fit →", href: "#enterprise-fit" },
  secondaryCta: { label: "View my work", href: "#work" },
};

export const proof = [
  { value: "1.5", label: "years GenAI experience", detail: "production AI systems" },
  { value: "98%", label: "response accuracy", detail: "SOP-based RAG" },
  { value: "98.4%", label: "retrieval quality", detail: "from 40.6%" },
  { value: "AWS", label: "certified", detail: "Cloud Practitioner" },
];

export const enterpriseFit = {
  eyebrow: "ENTERPRISE AI FOCUS",
  title: "Engineering reliable, measurable AI for enterprise systems.",
  body:
    "My focus spans Generative AI, Agentic AI, Responsible AI, cloud-native architectures, and intelligent automation. I bring engineering rigor, empirical evaluation, guardrails, and production discipline to build AI systems that are reliable, secure, and impactful.",
  matches: [
    { domain: "Generative AI", me: "RAG systems + LLM applications" },
    { domain: "Agentic AI", me: "LangGraph agentic workflows" },
    { domain: "Responsible AI", me: "PII masking + prompt-injection detection + HITL" },
    { domain: "Cloud-Native AI", me: "AWS Bedrock + FastAPI + AWS services" },
    { domain: "Intelligent Automation", me: "AWS Lambda + EC2 + Playwright" },
    { domain: "AI Engineering & Evaluation", me: "AUC + golden-set evaluation + retrieval metrics" },
  ],
};

export const demoIntro = {
  title: "See how I think about reliable AI.",
  body:
    "The interactive demo is a technical showcase. It exposes retrieval, confidence, retries, and escalation instead of hiding failure cases.",
};

export const exampleChips: { label: string; outOfScope?: boolean }[] = [
  { label: "How do I authenticate requests?" },
  { label: "How do I rotate a leaked API key?" },
  { label: "What happens when I hit a rate limit?" },
  { label: "How do I stream responses?" },
  { label: "How do I migrate from OpenAI?" },
  { label: "What's the weather in Bengaluru today?", outOfScope: true },
];

export const howItWorks = {
  title: "How I engineer AI systems",
  steps: [
    { n: 1, title: "Understand", body: "Start with the real user or business problem." },
    { n: 2, title: "Build", body: "Ground the system with retrieval, workflows, and APIs." },
    { n: 3, title: "Evaluate", body: "Measure accuracy, retrieval quality, and failure cases." },
    { n: 4, title: "Protect", body: "Use guardrails and human escalation when AI is uncertain." },
  ],
};

export const evalCopy = {
  title: "I measure the system, not just the demo.",
  framing:
    "My evaluation work uses curated golden sets, failure analysis, retrieval metrics, and escalation checks.",
};

export const work = [
  {
    slug: "sop-rag",
    title: "SOP-Based RAG Assistant",
    note: "TCS · production work",
    blurb:
      "RAG assistant for internal SOP documents that reduced associate query resolution time by 3–10 minutes per query.",
    result: "98% accuracy · 96% AUC · 40.6% → 98.4% retrieval quality",
    tags: ["RAG", "Cross-Encoder", "pgvector", "AWS Bedrock"],
    href: "/work/sop-rag",
    primary: true,
  },
  {
    slug: "self-improving-rag",
    title: "Self-Improving RAG Customer Support System",
    note: "Personal project",
    blurb:
      "Confidence-aware support RAG with adaptive retrieval, human escalation, verified-answer reuse, guardrails, and monitoring.",
    result: "85.7% in-scope accuracy · 90% correct escalation",
    tags: ["LangGraph", "RAG", "HITL", "Guardrails"],
    href: "/work/reliable-rag",
    primary: false,
  },
  {
    slug: "automation",
    title: "Automation POCs",
    note: "TCS",
    blurb:
      "CRM form automation with AWS Lambda, EC2, and Playwright, plus a rule-matching engine for real-time error avoidance suggestions.",
    result: "4–5 min → under 1 min fill time",
    tags: ["AWS Lambda", "EC2", "Playwright"],
    href: "/work/agentic-automation",
    primary: false,
  },
  {
    slug: "isl",
    title: "Indian Sign Language Recognition",
    note: "Academic team project",
    blurb:
      "TensorFlow CNN for the Indian Sign Language alphabet with an OpenCV preprocessing pipeline.",
    result: "92% accuracy · 26 gesture classes",
    tags: ["TensorFlow", "CNN", "OpenCV"],
    href: null,
    primary: false,
  },
];

export const about = {
  title: "About",
  body:
    "I'm Kaushik, an AI Engineer at TCS focused on production RAG and agentic AI systems. I work across retrieval, LLM evaluation, prompt engineering, human-in-the-loop escalation, backend APIs, and AWS deployment.",
  credentials: [
    "TCS · Associate System Engineer",
    "AWS Certified Cloud Practitioner",
    "B.Tech CSE · 8.62/10",
  ],
};

export const resume = {
  summary:
    "Generative AI Engineer with 1.5 years of experience designing and shipping production Retrieval-Augmented Generation (RAG) and agentic AI systems using LangGraph, AWS Bedrock, FastAPI, and PostgreSQL/pgvector. AWS Certified Cloud Practitioner. Experienced in retrieval pipeline design, LLM evaluation, prompt engineering, human-in-the-loop escalation, and end-to-end production deployment.",
  experience: {
    title: "Associate System Engineer",
    company: "Tata Consultancy Services (TCS)",
    location: "Indore, India",
    dates: "Mar 2025 – Present",
    sections: [
      {
        title: "SOP-Based RAG Assistant",
        bullets: [
          "Developed a RAG assistant indexing internal SOP documents to replace manual document search, reducing associate query resolution time by 3–10 minutes per query.",
          "Achieved 98% response accuracy and 96% AUC across a golden-set evaluation suite covering cross-topic overlap, edge cases, and refusal detection.",
          "Improved embedding retrieval quality from 40.6% to 98.4% using two-stage vector retrieval with Cross-Encoder reranking and a self-correction retry loop over pgvector HNSW indexes.",
        ],
      },
      {
        title: "Automation POCs",
        bullets: [
          "Automated CRM form completion using AWS Lambda, EC2, and Playwright, cutting fill time from 4–5 minutes to under 1 minute (~70% estimated productivity gain, unmeasured).",
          "Created a rule-matching engine that checks associate-reported errors against a TL-curated rulebook and surfaces real-time avoidance suggestions (~40% estimated error-rate reduction, unmeasured).",
        ],
      },
    ],
  },
  education: {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    school: "Oriental Institute of Science and Technology, Bhopal",
    date: "Oct 2020 – Jul 2024",
    cgpa: "CGPA: 8.62/10.0",
  },
  certification: "AWS Certified Cloud Practitioner · June 2025",
  skills: {
    Programming: "Python, SQL",
    "Generative AI & Agentic Systems":
      "LangGraph, RAG, LLMs, Prompt Engineering, Semantic Search, Embeddings, Vector Databases, Amazon Bedrock, OpenAI API, Human-in-the-Loop Escalation, Guardrails",
    "Backend & Cloud":
      "FastAPI, REST APIs, AWS (Bedrock, Lambda, EC2, S3, RDS), Docker, CI/CD, PostgreSQL, pgvector, Git",
    "Machine Learning":
      "Supervised Learning, Unsupervised Learning, Model Evaluation, Data Preprocessing, Feature Engineering, TensorFlow, Scikit-learn, NumPy, Pandas, OpenCV",
  },
};

export const siteMeta = {
  title: "Kaushik Pranay — AI Engineer",
  description:
    "AI Engineer building reliable Generative AI, RAG, agentic AI, and cloud systems. Focused on engineering dependable enterprise AI solutions.",
};
