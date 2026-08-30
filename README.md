# Kaushik Pranay — AI Engineer Portfolio

A recruiter-first portfolio for **Kaushik Pranay**, an AI Engineer focused on production RAG and agentic AI systems.

## Portfolio goal

The homepage is designed to communicate the candidate's story in under one minute:

**Who → Proof → Enterprise Fit → Work → Technical depth → Contact**

The candidate's current resume is the source of truth for experience, metrics, projects, and skills.

## Main sections

- **Hero:** role, 1.5 years experience, strongest metrics, resume CTA.
- **Enterprise Fit:** direct, empirical explanation of fit with enterprise AI initiatives.
- **Selected work:** resume-aligned projects and TCS work.
- **Live technical demo:** glass-box RAG showcase for technical reviewers.
- **Engineering approach:** how the candidate builds, evaluates, and protects AI systems.
- **Evaluation:** reproducible technical benchmark and known failures.
- **About / Contact:** TCS experience, education, certification, and direct contact.

## Tech

- Next.js 14
- TypeScript
- Tailwind CSS
- Vercel
- Optional Groq / Gemini API keys for the technical demo

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Evaluation

```bash
npm run eval
```

The technical demo's evaluation is separate from the resume metrics. It is a portfolio demonstration of the candidate's evaluation methodology.

## Deployment

Deploy the repository as a standard Next.js project on Vercel.

**Important:** never commit `.env` or `.env.local`.
