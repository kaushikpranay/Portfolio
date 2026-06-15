# Kaushik Pranay — Portfolio

A portfolio for a Generative AI / LLM Engineer, built around a live **glass-box
RAG** demo, a reproducible **eval harness**, and deep technical writeups. Built
to be **$0, always-on, and private-source** (see `STRATEGY.md`).

> **Positioning:** I build LLM systems that know when they're wrong.

- **Live demo** (`/demo`) — a customer-support RAG over the Groq API docs that
  exposes its own reasoning: retrieval chunks + similarity scores, a confidence
  meter, adaptive retry, and human-in-the-loop escalation.
- **Eval** (`/eval`) — dataset, scoring method, headline numbers, per-category
  breakdown, and the failures it gets wrong. Fully reproducible.
- **Writeups** (`/work/reliable-rag`, `/work/agentic-automation`).

---

## Tech stack

- **Next.js 14 (App Router) + TypeScript + Tailwind CSS** — one app, deployed on
  Vercel.
- **RAG backend** — Next API routes (`/api/rag`) calling **Groq (Llama 3)** with
  **Gemini** as failover. Both optional.
- **Vector store** — in-memory, loaded from a committed `data/embeddings.json` at
  cold start. No external database.
- **Embeddings** — a deterministic, dependency-free local embedding
  (`lib/rag/embed.ts`), precomputed offline by a committed script. Retrieval works
  with **zero keys and zero network**.
- **Eval** — a standalone script (`scripts/run-eval.ts`) that writes
  `eval/results.json`, which drives the `/eval` page.

---

## Quick start (local)

Requires **Node.js ≥ 18.17**.

```bash
# 1. install dependencies
npm install

# 2. build the corpus embeddings (no API key needed)
npm run build:embeddings

# 3. run the dev server
npm run dev
# open http://localhost:3000
```

The committed `data/embeddings.json` and `eval/results.json` mean step 2 is
optional for a first run — but re-run it any time you edit `data/corpus/`.

---

## API keys & environment variables

**All keys are optional.** With no key set, the site runs in **cached/scripted
demo mode**: the example-question chips and `/eval` are fully alive (retrieval,
scores, confidence, and escalation all run locally), and only the *free-type*
answer box asks you to add a key.

To enable live answering, copy the example env file and fill in what you have:

```bash
cp .env.example .env.local
```

| Variable         | Purpose                                  | Where to get it |
|------------------|------------------------------------------|-----------------|
| `GROQ_API_KEY`   | Primary LLM (Llama 3)                     | https://console.groq.com/keys |
| `GEMINI_API_KEY` | Failover LLM                             | https://aistudio.google.com/app/apikey |
| `GROQ_MODEL`     | *(optional)* override the Groq model id  | — |
| `GEMINI_MODEL`   | *(optional)* override the Gemini model id| — |

Never commit `.env.local` (it is git-ignored). Check the active mode at any time
via `GET /api/health`.

---

## The résumé PDF

The site links to a downloadable résumé at **`/resume.pdf`**. Add it before
deploying:

1. Compile `../Resume/resume_optimized_v1.tex` to PDF (e.g. with `pdflatex`, or
   Overleaf → Download PDF).
2. Save the result as **`public/resume.pdf`**.

(`public/resume.pdf` is the single source the download buttons point at.)

---

## Updating the demo corpus

The RAG answers over the markdown files in `data/corpus/`. To change the corpus:

1. Edit / add / remove `.md` files in `data/corpus/`.
2. `npm run build:embeddings` — regenerates `data/embeddings.json`.
3. *(recommended)* update `eval/dataset.json`, then `npm run eval` to refresh the
   numbers on `/eval`.

The same embedding function (`lib/rag/embed.ts`) is used to build the corpus and
to embed live queries, so the committed vectors always match request-time vectors.

---

## Eval harness

```bash
npm run eval                 # key-free; writes eval/results.json
EVAL_JUDGE=1 npm run eval    # also LLM-grades answer quality (needs a key)
```

Scoring: answerable items pass when the expected source doc is retrieved in the
best stage's top-K **and** confidence is not low; out-of-scope items pass when
the system escalates to human review. See `/eval` for the full method.

---

## Deploy to Vercel

1. Push this folder to a **private** GitHub repository.
2. In [Vercel](https://vercel.com), **Add New → Project** and import the repo.
   The framework preset auto-detects **Next.js** — no build settings to change
   (build: `next build`, output handled automatically).
3. *(optional)* Under **Settings → Environment Variables**, add `GROQ_API_KEY`
   and/or `GEMINI_API_KEY` to enable live answering. Skip this to ship in
   cached/demo mode.
4. Ensure `public/resume.pdf` is committed (see above).
5. **Deploy.** You get an always-on `*.vercel.app` URL on the free tier. Add a
   custom domain later under **Settings → Domains** if you want.

`data/embeddings.json` is committed, so the deploy needs no build-time secrets
and the demo works immediately.

---

## Project structure

```
app/                  Next.js App Router pages + API routes
  page.tsx            Landing (all sections)
  demo/               Full-screen interactive glass-box
  eval/               Methodology + results (reads eval/results.json)
  work/               Deep writeups
  api/rag, api/health REST endpoints
components/           UI (Hero, GlassBoxDemo, ConfidenceMeter, RetrievalTrace, …)
lib/
  rag/                embed · chunk · vectorStore · retrieve · confidence · answer
  llm/clients.ts      Groq primary + Gemini failover
  demo/cache.ts       cached chip answers (retrieval still runs live)
  content.ts          all site text (facts from résumé, copy from STRATEGY)
data/corpus/          the Groq API docs corpus
data/embeddings.json  committed precomputed vectors
scripts/              build-embeddings · run-eval
eval/                 dataset.json + generated results.json
public/resume.pdf     (you add this)
```
