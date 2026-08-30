/**
 * Single source of truth for site text.
 *
 * FACTS come from resume_optimized_v1.tex (the résumé). COPY comes from
 * STRATEGY.md §6. Nothing here is invented — if a value isn't in one of those
 * two documents, it isn't here. Keeping it centralized makes that auditable.
 */

export const profile = {
  name: "Kaushik Pranay",
  email: "kaushik.prny@gmail.com",
  phone: "+91-9905252808",
  linkedin: "https://linkedin.com/in/kaushikprny",
  linkedinLabel: "linkedin.com/in/kaushikprny",
  github: "https://github.com/kaushikpranay",
  githubLabel: "github.com/kaushikpranay",
  resumePdf: "/resume.pdf",
  liveRag: "https://rag-system.ddns.net/",
};

export const hero = {
  headline: "I build LLM systems that know when they're wrong.",
  sub: "Generative AI Engineer focused on reliable RAG — confidence-aware retrieval, human-in-the-loop recovery, and measured evals.",
  primaryCta: { label: "Watch the demo", href: "#demo" },
  secondaryCta: { label: "Read the eval", href: "#eval" },
};

// STRATEGY §1 supporting positioning sentence.
export const positioning =
  "Generative AI Engineer specializing in reliable RAG — retrieval systems with confidence-aware routing, human-in-the-loop recovery, and measured evals. AWS Certified.";

export const demoIntro = {
  title: "A support RAG that shows its work.",
  body: "Most demos hide their failures. This one shows retrieval, confidence, retries, and when it decides to escalate to a human. Try an example — or watch it run.",
};

// Example-question chips (STRATEGY §3). 4 in-scope + 1 deliberately out-of-scope
// that triggers the low-confidence → human-review path (the signature feature).
export const exampleChips: { label: string; outOfScope?: boolean }[] = [
  { label: "How do I authenticate requests?" },
  { label: "How do I rotate a leaked API key?" },
  { label: "What happens when I hit a rate limit?" },
  { label: "How do I stream responses?" },
  { label: "How do I migrate from OpenAI?" },
  { label: "What's the weather in Bengaluru today?", outOfScope: true },
];

export const howItWorks = {
  title: "Reliability isn't a prompt. It's a loop.",
  steps: [
    {
      n: 1,
      title: "Retrieve & score",
      body: "Semantic search returns ranked context with similarity scores.",
    },
    {
      n: 2,
      title: "Answer with a confidence check",
      body: "Low confidence doesn't get shipped.",
    },
    {
      n: 3,
      title: "Adaptive retry",
      body: "Re-retrieve with tuned parameters before giving up.",
    },
    {
      n: 4,
      title: "Human-in-the-loop",
      body: "Genuinely hard questions route to a human; verified answers are cached for everyone next time.",
    },
  ],
};

export const evalCopy = {
  title: "The numbers, and how I got them.",
  framing:
    "Most portfolios claim accuracy. Here's the dataset, the method, the script, and the numbers — including where it fails.",
};

// STRATEGY §6 — Selected work card copy.
export const work = [
  {
    slug: "reliable-rag",
    title: "Reliable RAG Support System",
    blurb:
      "Self-improving customer-support assistant: confidence-aware retrieval, 3-stage adaptive retry, semantic caching of human-verified answers.",
    tags: ["Live demo", "Eval", "Writeup"],
    href: "/work/reliable-rag",
    primary: true,
  },
  {
    slug: "agentic-automation",
    title: "Agentic Browser Automation",
    note: "anonymized",
    blurb:
      "Automated CRM form completion using AWS Lambda, EC2, and Playwright, cutting fill time from 4-5 minutes to under 1 minute (~70% estimated, unmeasured). Paired with a rule-matching engine that checks reported errors against a curated rulebook and surfaces real-time avoidance suggestions (~40% estimated error-rate reduction, unmeasured).",
    tags: ["Writeup"],
    href: "/work/agentic-automation",
    primary: false,
  },
  {
    slug: "isl",
    title: "Indian Sign Language Recognition",
    note: "Academic team project",
    blurb:
      "CNN gesture classifier, 26 classes, 92% accuracy, OpenCV preprocessing pipeline.",
    tags: ["Academic team project"],
    href: null,
    primary: false,
  },
];

export const about = {
  title: "About",
  // STRATEGY §6 About copy.
  body: "I'm Kaushik — an AI engineer at TCS building LLM-based support features and agentic workflows on AWS. I care about the unglamorous part of GenAI: making systems that are accurate, recoverable, and measurable.",
  credentials: [
    "AWS Certified Cloud Practitioner",
    "B.Tech CSE (8.62/10)",
  ],
};

// Résumé facts, for the About / writeup detail.
export const resume = {
  summary:
    "GenAI / AI Engineer focused on building and deploying RAG systems and LLM applications with Python, FastAPI, LangGraph, AWS (Bedrock), and pgvector. Hands-on with adaptive retrieval, semantic search, semantic caching, human-in-the-loop reliability workflows, and LLM failover. AWS Certified Cloud Practitioner.",
  experience: {
    title: "Associate System Engineer",
    company: "Tata Consultancy Services (TCS)",
    location: "Indore, India",
    dates: "March 2025 – Present",
    sections: [
      {
        title: "SOP-Based RAG Assistant",
        bullets: [
          "Developed a RAG assistant indexing internal SOP documents to replace manual search, reducing associate query resolution time by 3-10 minutes per query.",
          "Achieved 98% response accuracy and 96% AUC across a golden-set evaluation suite covering cross-topic overlap, edge cases, and refusal detection.",
          "Improved embedding retrieval quality from 40.6% to 98.4% by implementing two-stage vector retrieval with cross-encoder reranking and a self-correction retry loop over pgvector HNSW indexes.",
          "Shipped production safeguards - PII masking and prompt-injection detection - and deployed via FastAPI on AWS Bedrock with PostgreSQL/pgvector.",
        ],
      },
      {
        title: "Automation POCs",
        bullets: [
          "Automated CRM form completion using AWS Lambda, EC2, and Playwright, cutting fill time from 4-5 minutes to under 1 minute (~70% estimated productivity gain, unmeasured).",
          "Created a rule-matching engine that checks associate-reported errors against a TL-curated rulebook and surfaces real-time avoidance suggestions (~40% estimated error-rate reduction, unmeasured).",
        ],
      },
    ],
  },
  education: {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    school: "Oriental Institute of Science and Technology, Bhopal",
    date: "July 2024",
    cgpa: "CGPA: 8.62/10.0",
  },
  certification:
    "AWS Certified Cloud Practitioner · Amazon Web Services · June 2025",
  skills: {
    Programming: "Python, SQL",
    "GenAI & Agentic Systems":
      "LangGraph (Agentic Workflows), RAG, LLM (GPT), Prompt Engineering, Semantic Search, Embeddings, Vector Databases, Amazon Bedrock, OpenAI API, Human-in-the-Loop Escalation, Guardrails (PII Masking, Prompt-Injection Detection)",
    "Backend & Cloud":
      "FastAPI, REST APIs, AWS (Bedrock, Lambda, EC2, S3, RDS), Docker, CI/CD, PostgreSQL, pgvector, Git",
    "Machine Learning":
      "Supervised Learning, Unsupervised Learning, Data Preprocessing, NumPy, Pandas, Scikit-learn",
  },
};

export const siteMeta = {
  title: "Kaushik Pranay — Generative AI Engineer",
  description:
    "I build LLM systems that know when they're wrong. Reliable RAG with confidence-aware retrieval, human-in-the-loop recovery, and measured evals.",
};
