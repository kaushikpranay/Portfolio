# Portfolio Strategy — Kaushik Pranay

**Role target:** Generative AI / LLM Engineer (broad AI field, GenAI-led)
**Constraint:** $0 cost, always-on, private source code
**Direction (agreed):** A+B — a live "glass-box" RAG demo as the centerpiece, backed by deep technical writeups and a reproducible eval harness.

---

## 0. The two decisions that drive everything

1. **Recruiters don't type. They look.**
   The demo must *demonstrate itself* to a passive viewer in seconds. Interactivity is a second layer for technical interviewers, never a prerequisite for understanding.

2. **You can't show code, so the site itself is the proof.**
   Credibility comes from: a live system anyone can watch work, an eval harness anyone can re-run, and writeups that show senior-track reasoning.

Every design choice below serves one of these two.

---

## 1. Positioning

**One-line positioning:**
> I build LLM systems that know when they're wrong.

This is your wedge. It ties directly to your real work — confidence scoring, adaptive retry, human-in-the-loop fallback, semantic caching of *verified* answers, and evaluation. It separates you from the 95% of GenAI portfolios that demo a happy-path chatbot and hide every failure.

**Supporting positioning sentence (for hero / LinkedIn / resume summary):**
> Generative AI Engineer specializing in *reliable* RAG — retrieval systems with confidence-aware routing, human-in-the-loop recovery, and measured evals. AWS Certified.

**Audience split:**
- **Recruiter / non-technical screener (10–30 sec):** must instantly grasp "GenAI engineer, builds real reliable systems, has a live thing + a job." Pure visual.
- **Technical interviewer (2–10 min):** must be able to interrogate the demo, read the eval methodology, and read 1–2 deep writeups.

**What we deliberately do NOT do:**
- No "chat with my resume" bot.
- No project-card wall of generic tutorials.
- No claimed metrics without a visible method.
- No mention of the job-application automation by name or as "auto-apply."

---

## 2. Site structure (information architecture)

Single-page scroll for the main site + a few dedicated sub-pages for depth. Built as one Next.js app on Vercel.

```
/                       Landing (the whole recruiter story, top to bottom)
  ├─ Hero               positioning + auto-playing demo clip
  ├─ Live Demo          the glass-box RAG (see-first, then interactive)
  ├─ How it works       the reliability loop, visualized (no code)
  ├─ Eval               headline numbers + "how I measured this"
  ├─ Selected work      3 cards: RAG (primary), Agentic Automation (anon), CNN
  ├─ About              who you are, visual, scannable
  └─ Contact            email, LinkedIn, GitHub, resume PDF

/demo                   Full-screen interactive glass-box (for engineers)
/eval                   Full eval methodology + dataset + how to reproduce
/work/reliable-rag      Deep writeup #1 — the RAG system
/work/agentic-automation Deep writeup #2 — Naukri, anonymized
```

**Section-by-section job:**

| Section | Audience | Job |
|---|---|---|
| Hero | Recruiter | "GenAI engineer who ships reliable LLM systems" in one glance + a moving demo |
| Live Demo | Both | Show the system working *without* requiring input; let engineers poke |
| How it works | Engineer-curious | Make the reliability loop legible without code |
| Eval | Engineer | Prove the numbers are real and reproducible |
| Selected work | Recruiter | 3 tangible artifacts, RAG leading |
| About | Recruiter | Human + credibility (TCS, AWS cert, B.Tech) |
| Writeups | Interviewer | Depth, judgment, communication |

---

## 3. The live demo (the centerpiece) — "Glass-box RAG"

**Concept:** A customer-support RAG over a real, bounded open-source documentation corpus that *exposes its own reasoning*: retrieval hits, confidence score, adaptive retry, and the human-in-the-loop fallback when confidence is low.

**See-first mechanics (critical):**
1. **Hero clip:** a short, silent, looping screen recording of the demo answering a question — retrieval lighting up, confidence meter, answer streaming. A passive viewer understands the product in ~5 seconds.
2. **One-click examples:** 4–6 pre-written question chips. *No typing required.* One includes a deliberately out-of-scope question that triggers the low-confidence → human-review path (your signature feature).
3. **"Watch it work" auto-run:** a button that runs a scripted question end-to-end with the internals animating, narrated by on-screen labels.
4. **Free-type box:** present but secondary, for the engineer who wants to break it.

**What's on screen during an answer (the "glass"):**
- The top retrieved chunks with similarity scores
- A confidence indicator (e.g. green / amber / red)
- The adaptive-retry stage if it fires ("low confidence → re-retrieving with tuned params")
- The final answer, streamed
- On low confidence: "Routed to human review" panel — the differentiator, visible

**Why this beats a normal demo:** the failure mode *is* the feature. When it can't answer confidently, it shows the graceful degradation you engineered, instead of hallucinating. That's the senior signal.

**Graceful-degradation honesty:** off-topic questions are *expected* to route to human review — frame it as designed behavior, not a bug.

---

## 4. The eval harness (the hinge — turns "manual" into "reproducible")

This is what makes "glass-box" honest. Deliverable:
- A curated dataset of ~40–60 question/answer pairs over the demo corpus, including both answerable and must-escalate cases.
- A scoring script: semantic similarity + LLM-as-judge (on free Groq/Gemini) for answerable cases; correct-escalation check for out-of-scope cases.
- A published results page: headline accuracy, breakdown by category, known failure modes, and **"how to reproduce."**

**Framing on the site:**
> "Most portfolios claim accuracy. Here's the dataset, the method, the script, and the numbers — including where it fails."

This single artifact upgrades your weakest claim (manual 70%→85%) into your strongest proof and is exactly what GenAI-eng interviews probe for.

---

## 5. Visual direction

**Vibe:** technical, precise, confident, restrained. Think *instrument panel*, not *agency splash page*. The aesthetic should itself say "I care about reliability and measurement."

- **Mode:** dark default (engineering tools live in dark), optional light.
- **Color:** near-black background, off-white text, **one** signal accent used semantically — a confidence palette (green = high, amber = medium, red = low/escalate). The accent is *functional*, not decorative — it reinforces the "knows when it's wrong" thesis.
- **Type:** a clean grotesque sans for prose (e.g. Inter / Geist), a monospace for traces, scores, code-ish data (e.g. Geist Mono / JetBrains Mono). The mono usage signals "real system output."
- **Motion:** minimal and purposeful — streaming text, a confidence meter filling, retrieval chips appearing. No gratuitous parallax.
- **Layout:** generous whitespace, single clear column for prose, instrument-style panels for the demo. Mobile-first (recruiters open links on phones).
- **References to study:** Linear, Vercel docs, Anthropic/OpenAI docs aesthetics, Modal/Baseten landing pages. Avoid: template "developer portfolio" themes, neon gradient hero blobs, three.js spinning objects.

**Tone of voice:** plain, specific, quietly confident. Numbers over adjectives. No "passionate about leveraging cutting-edge AI."

---

## 6. Page copy (draft — refine in build)

### Hero
> **I build LLM systems that know when they're wrong.**
> Generative AI Engineer focused on reliable RAG — confidence-aware retrieval, human-in-the-loop recovery, and measured evals.
> [ Watch the demo ]  [ Read the eval ]
> *(beneath: looping demo clip)*

### Live Demo intro
> **A support RAG that shows its work.**
> Most demos hide their failures. This one shows retrieval, confidence, retries, and when it decides to escalate to a human. Try an example — or watch it run.
> *(chips)* `How do I authenticate?` · `Reset my config` · `[out-of-scope question]` · `Watch it work ▶`

### How it works
> **Reliability isn't a prompt. It's a loop.**
> 1. Retrieve & score — semantic search returns ranked context with similarity scores.
> 2. Answer with a confidence check — low confidence doesn't get shipped.
> 3. Adaptive retry — re-retrieve with tuned parameters before giving up.
> 4. Human-in-the-loop — genuinely hard questions route to a human; verified answers are cached for everyone next time.
> *(visual diagram, no code)*

### Eval
> **The numbers, and how I got them.**
> Evaluated on [N] curated queries over the demo corpus. [X]% accuracy on in-scope questions; [Y]% correct escalation on out-of-scope. Here's the dataset, the scoring method, and how to reproduce it. → [Full methodology]

### Selected work — card copy
- **Reliable RAG Support System** — Self-improving customer-support assistant: confidence-aware retrieval, 3-stage adaptive retry, semantic caching of human-verified answers. *Live demo · Eval · Writeup*
- **Agentic Browser Automation** *(anonymized)* — A resilient personal automation agent: an LLM evaluator + a browser-driving agent + human-in-the-loop, coordinated by a state machine with idempotent reconciliation and recovery. *Writeup*
- **Indian Sign Language Recognition** — CNN gesture classifier, 26 classes, 92% accuracy, OpenCV preprocessing pipeline. *(Academic team project)*

### About
> I'm Kaushik — an AI engineer at TCS building LLM-based support features and agentic workflows on AWS. I care about the unglamorous part of GenAI: making systems that are accurate, recoverable, and measurable. AWS Certified Cloud Practitioner · B.Tech CSE (8.62/10).

### Agentic Automation writeup — framing rules
- Never name the platform; call it "a web portal."
- Never say "auto-apply," "mass apply," or anything implying spraying actions without judgment.
- Lead with engineering: **state machine**, **idempotent reconciliation/recovery**, **DOM-resilient automation**, **human-in-the-loop for ambiguous inputs**, **safety controls (no auto-submit)**.
- Emphasize the safety/judgment design — it flips the red flag into a maturity signal.

---

## 7. Tech stack & file/folder plan

**Stack (all free, always-on):**
- **Next.js (App Router) + TypeScript + Tailwind** — one app, deployed on **Vercel** (free, always-on, serverless API routes).
- **RAG backend:** Next API routes calling **Groq (Llama 3)** with **Gemini** as failover (free tiers; mirrors your real LLM-failover story).
- **Vector store:** **in-memory**, loaded from a committed `embeddings.json` at cold start. No external DB → nothing to pause, nothing to break.
- **Embeddings:** precomputed offline once (script committed), using a free embedding model/API.
- **Eval:** standalone Node/Python script in `/eval`, runnable locally + a static results page generated from its output.

**Folder plan:**
```
Portfolio/
├─ STRATEGY.md                 # this file
├─ README.md                   # build/run instructions
├─ package.json
├─ next.config.js
├─ tailwind.config.ts
├─ app/
│  ├─ layout.tsx
│  ├─ page.tsx                 # landing (all sections)
│  ├─ demo/page.tsx            # full interactive glass-box
│  ├─ eval/page.tsx            # methodology + results
│  ├─ work/
│  │  ├─ reliable-rag/page.tsx
│  │  └─ agentic-automation/page.tsx
│  └─ api/
│     ├─ rag/route.ts          # retrieve → answer → confidence → retry
│     └─ health/route.ts
├─ components/
│  ├─ Hero.tsx
│  ├─ GlassBoxDemo.tsx         # the instrument panel (chips, traces, confidence)
│  ├─ ConfidenceMeter.tsx
│  ├─ RetrievalTrace.tsx
│  ├─ HowItWorks.tsx
│  ├─ EvalSummary.tsx
│  ├─ WorkCard.tsx
│  └─ About.tsx
├─ lib/
│  ├─ rag/
│  │  ├─ vectorStore.ts        # in-memory load + cosine search
│  │  ├─ retrieve.ts
│  │  ├─ answer.ts             # Groq primary, Gemini failover
│  │  └─ confidence.ts         # scoring + retry policy
│  └─ llm/clients.ts
├─ data/
│  ├─ corpus/                  # source docs (the OSS documentation set)
│  └─ embeddings.json          # committed precomputed vectors
├─ scripts/
│  ├─ build-embeddings.ts      # offline, run once
│  └─ run-eval.ts              # the eval harness
├─ eval/
│  ├─ dataset.json             # ~40–60 curated Q/A pairs
│  └─ results.json             # generated output (drives /eval page)
└─ public/
   ├─ demo-loop.mp4|webm       # hero auto-play clip
   └─ resume.pdf
```

---

## 8. Build phases (time is free; sequence for momentum)

1. **Phase 1 — Working RAG backend.** Pick the OSS corpus, build embeddings, get `api/rag` returning answer + retrieval + confidence locally. *(De-risks the hardest part first.)*
2. **Phase 2 — Eval harness.** Curate dataset, write `run-eval.ts`, produce real numbers. *(Locks honesty before any public claim.)*
3. **Phase 3 — Glass-box demo UI.** Instrument panel, chips, confidence meter, retry/escalation states, streaming.
4. **Phase 4 — Landing page + see-first.** Hero, clip, sections, copy.
5. **Phase 5 — Writeups.** Reliable-RAG deep dive, then anonymized agentic automation.
6. **Phase 6 — Polish + deploy.** Vercel, mobile pass, record the hero clip, wire resume PDF, ship.

**Definition of done:** a recruiter on a phone understands you in 15 seconds without typing; an engineer can interrogate the demo and re-run the eval; nothing requires a paid service or a server you have to remember to turn on.

---

## 9. Risks & guardrails

| Risk | Guardrail |
|---|---|
| Demo answers look weak on hard questions | Frame off-topic as designed escalation; curate example chips to show range |
| Free LLM rate limits during a recruiter visit | Cache demo answers for the example chips; graceful "busy, try an example" fallback |
| Eval looks hand-wavy | Publish dataset + script + reproduce steps; report failures openly |
| Anonymized automation writeup still reads as red flag | Strict framing rules in §6; lead with safety/judgment, never "auto-apply" |
| Over-investing in visual polish | Substance-first phase order; design is restrained by spec (§5) |
| One-project concentration | Acceptable; depth > breadth. CNN + automation provide supporting range |

---

## 10. Open items to confirm before/early in build
- **Exact OSS corpus** to index (recommend something in your stack so it's coherent, e.g. a focused library/product's docs).
- Whether to keep a **light mode** or ship dark-only for v1.
- Domain/URL (a free `*.vercel.app` is fine for v1; custom domain optional later).
```
