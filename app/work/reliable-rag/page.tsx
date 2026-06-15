import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { profile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Reliable RAG Support System — writeup · Kaushik Pranay",
  description:
    "How a self-improving customer-support RAG stays honest: confidence-aware retrieval, 3-stage adaptive retry, human-in-the-loop, and semantic caching of verified answers.",
};

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-12 text-xl font-semibold tracking-tight">{children}</h2>;
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 max-w-prose leading-relaxed text-muted">{children}</p>;
}

export default function ReliableRagWriteup() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-5 py-12">
        <Link href="/" className="font-mono text-xs text-faint hover:text-fg">
          ← back
        </Link>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded bg-accent/15 px-2 py-0.5 font-mono text-[11px] text-accent">primary</span>
          <span className="rounded bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-faint">
            Python · LangGraph · FastAPI · AWS (Bedrock, EC2, S3, RDS) · pgvector · Llama 3
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight">Reliable RAG Support System</h1>
        <P>
          A self-improving customer-support assistant that treats reliability as the product, not an
          afterthought. The core idea is simple to state and hard to do well: the system should know
          when it&apos;s wrong, and act on it — retry, escalate to a human, and remember the verified
          answer so no one has to ask twice.
        </P>
        <p className="mt-4 font-mono text-xs text-faint">
          Live production system:{" "}
          <a href={profile.liveRag} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
            rag-system.ddns.net
          </a>{" "}
          · interactive glass-box demo:{" "}
          <Link href="/demo" className="text-accent hover:underline">/demo</Link> · eval:{" "}
          <Link href="/eval" className="text-accent hover:underline">/eval</Link>
        </p>

        <H2>The problem</H2>
        <P>
          A naïve RAG bot looks great in a demo and fails quietly in production. It answers every
          question with the same confident tone, including the ones it has no business answering. For
          a support assistant that&apos;s worse than useless — a confident wrong answer erodes trust
          and creates work. The goal was an assistant that degrades gracefully: when it isn&apos;t
          sure, it says so and routes to a human, rather than hallucinating.
        </P>

        <H2>The reliability loop</H2>
        <P>
          Reliability isn&apos;t a prompt — it&apos;s a loop. Every query runs through four stages:
        </P>
        <ol className="mt-4 max-w-prose space-y-3">
          {[
            ["Retrieve & score", "Semantic search returns ranked context with similarity scores. The top score becomes the basis for a confidence decision."],
            ["Answer with a confidence check", "A low-confidence retrieval doesn't get shipped. The threshold is explicit and measured, not a vibe."],
            ["Adaptive retry", "On low confidence the system re-retrieves with tuned parameters — a wider candidate set and an expanded query — before giving up."],
            ["Human-in-the-loop", "Genuinely hard questions route to a human. The verified answer is then cached so the next person gets it instantly."],
          ].map(([t, d], i) => (
            <li key={t} className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-accent/15 font-mono text-xs font-semibold text-accent">
                {i + 1}
              </span>
              <span className="text-sm leading-relaxed text-muted">
                <span className="font-semibold text-fg">{t}.</span> {d}
              </span>
            </li>
          ))}
        </ol>

        <H2>Confidence &amp; escalation</H2>
        <P>
          Confidence is derived from retrieval similarity and mapped to three bands — high, medium,
          low — surfaced in the UI as a green/amber/red meter. The bands aren&apos;t cosmetic: they
          drive control flow. High ships. Medium ships but is flagged. Low triggers a retry and, if it
          stays low, an escalation to human review. The failure mode <em>is</em> the feature: showing
          the graceful degradation is the senior signal, not a bug to hide.
        </P>

        <H2>3-stage adaptive retry</H2>
        <P>
          Built with LangGraph as an explicit state machine, the retry stage re-retrieves with dynamic
          tuning rather than re-prompting the same way and hoping. In the production system this
          adaptive retrieval improved answer consistency by ~15% and cut low-confidence failures. The
          glass-box demo shows a simplified, deterministic version of the same idea: when the first
          retrieval is weak, it expands the query with domain synonyms and widens the candidate set,
          then re-scores — and you can watch both stages in the trace.
        </P>

        <H2>Semantic caching of verified answers</H2>
        <P>
          Human-verified answers are embedded and stored, then matched to future questions via
          pgvector similarity search. This is what makes the system <em>self-improving</em>: each
          escalation that a human resolves becomes an instant, cross-user resolution next time. In
          production this cut repeat manual handling by ~90%.
        </P>

        <H2>LLM failover</H2>
        <P>
          Availability matters more than any single model. The production system routes across model
          providers via Amazon Bedrock with Llama 3 to stay up when a provider has an incident or a
          rate-limit spike. The demo mirrors this story with free tiers: Groq (Llama 3) as primary and
          Gemini as failover, with cached answers for the example questions so a recruiter&apos;s visit
          never hits a rate limit.
        </P>

        <H2>Results</H2>
        <P>
          Built with verified semantic embeddings, the system improved new-domain accuracy from ~0% to
          ~70% within one week, and to ~85% after automated document ingestion. Validated across 150
          test queries via expected-vs-actual comparison, it reached ~90% accuracy on known domains and
          70–80% on new domains. The portfolio demo ships with its own reproducible eval over the Groq
          docs corpus — see <Link href="/eval" className="text-accent hover:underline">the eval page</Link> for
          the dataset, method, numbers, and the failures it gets wrong.
        </P>

        <H2>Demo vs production</H2>
        <P>
          The live demo here is a faithful, self-contained reconstruction of the production design,
          trimmed to run at $0 and always-on: an in-memory vector store loaded from committed
          embeddings (no database to pause), a deterministic local embedding (no key needed for
          retrieval), and free-tier LLMs with cached fallbacks. The reliability loop — score, gate,
          retry, escalate, cache — is the same. What you can&apos;t see is the production data pipeline
          and the AWS deployment; the writeup is the bridge.
        </P>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link href="/demo" className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-bg hover:opacity-90">
            Try the live demo
          </Link>
          <Link href="/eval" className="rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-fg hover:border-faint">
            Read the eval
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
