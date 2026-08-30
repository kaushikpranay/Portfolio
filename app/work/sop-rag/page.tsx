import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "SOP-Based RAG Assistant — Kaushik Pranay",
  description: "Production RAG assistant built at TCS for internal SOP document search.",
};

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-10 text-xl font-semibold tracking-tight">{children}</h2>;
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 max-w-prose leading-relaxed text-muted">{children}</p>;
}

export default function SopRagPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-5 py-12">
        <Link href="/" className="font-mono text-xs text-faint hover:text-fg">← back</Link>

        <div className="mt-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">TCS · production work</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">SOP-Based RAG Assistant</h1>
          <P>
            A Retrieval-Augmented Generation assistant that indexes internal SOP documents and replaces
            manual document search with grounded answers.
          </P>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {[
            ["98%", "response accuracy"],
            ["96%", "AUC"],
            ["40.6% → 98.4%", "retrieval quality"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-xl border border-border bg-surface p-4">
              <div className="font-mono text-2xl font-semibold text-accent">{value}</div>
              <div className="mt-1 text-xs text-faint">{label}</div>
            </div>
          ))}
        </div>

        <H2>Problem</H2>
        <P>
          Associates needed to search internal SOP documents manually. The goal was to reduce the time
          needed to find and use the right information.
        </P>

        <H2>Solution</H2>
        <P>
          I built a RAG pipeline over the SOP knowledge base. The system uses two-stage vector retrieval
          with Cross-Encoder reranking and a self-correction retry loop over pgvector HNSW indexes.
        </P>

        <H2>Evaluation</H2>
        <P>
          A golden-set evaluation suite measured response accuracy and AUC across cross-topic overlap,
          edge cases, and refusal detection. The system reached 98% response accuracy and 96% AUC.
        </P>

        <H2>Retrieval improvement</H2>
        <P>
          Initial embedding retrieval quality was 40.6%. Two-stage retrieval, Cross-Encoder reranking,
          and a self-correction retry loop improved it to 98.4%.
        </P>

        <H2>Impact</H2>
        <P>
          The assistant reduced associate query resolution time by 3–10 minutes per query. The project
          also gave me hands-on experience with production RAG evaluation and retrieval engineering.
        </P>

        <div className="mt-10 rounded-xl border border-border bg-surface p-5">
          <p className="font-mono text-xs uppercase tracking-wide text-faint">Stack</p>
          <p className="mt-2 text-sm text-muted">
            Python · RAG · Cross-Encoder · pgvector · HNSW · FastAPI · AWS Bedrock · PostgreSQL
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
