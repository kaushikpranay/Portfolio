import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { profile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Self-Improving RAG Customer Support System — Kaushik Pranay",
  description: "Personal RAG project using LangGraph, FastAPI, PostgreSQL/pgvector, AWS Bedrock, and guardrails.",
};

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-10 text-xl font-semibold tracking-tight">{children}</h2>;
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 max-w-prose leading-relaxed text-muted">{children}</p>;
}

export default function ReliableRagWriteup() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-5 py-12">
        <Link href="/" className="font-mono text-xs text-faint hover:text-fg">← back</Link>

        <div className="mt-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Personal project</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">Self-Improving RAG Customer Support System</h1>
          <P>
            A confidence-aware customer-support RAG system designed to auto-resolve repeat queries,
            escalate uncertain answers to humans, and reuse verified responses without retraining.
          </P>
          <p className="mt-4 font-mono text-xs text-faint">
            Live system:{" "}
            <a href={profile.liveRag} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              rag-system.ddns.net
            </a>
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface p-5">
            <div className="font-mono text-2xl font-semibold text-accent">85.7%</div>
            <div className="mt-1 text-xs text-faint">in-scope accuracy</div>
          </div>
          <div className="rounded-xl border border-border bg-surface p-5">
            <div className="font-mono text-2xl font-semibold text-accent">90%</div>
            <div className="mt-1 text-xs text-faint">correct escalation</div>
          </div>
        </div>

        <H2>Architecture</H2>
        <P>
          The system uses Python, LangGraph, Amazon Bedrock, FastAPI, and PostgreSQL/pgvector.
          Retrieval and generation are combined with confidence-aware routing so uncertain answers
          can be escalated instead of being accepted blindly.
        </P>

        <H2>Adaptive retrieval</H2>
        <P>
          I engineered a 3-stage adaptive retry pipeline in LangGraph. When a response is low-confidence,
          retrieval is widened before the system decides that human review is required.
        </P>

        <H2>Human-in-the-loop improvement</H2>
        <P>
          Uncertain responses are escalated to human reviewers. Verified answers are stored through
          pgvector semantic search so future repeat queries can reuse the verified response without
          model retraining.
        </P>

        <H2>Guardrails</H2>
        <P>
          The system includes PII scrubbing, prompt-injection blocking, and off-topic refusal.
          A monitoring dashboard API exposes health checks, live metrics, and escalation tracking.
        </P>

        <H2>Evaluation</H2>
        <P>
          A reproducible 52-query benchmark reached 85.7% in-scope accuracy and 90% correct escalation
          on out-of-scope queries, with per-category failure analysis.
        </P>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/demo" className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-bg hover:opacity-90">
            Technical demo →
          </Link>
          <Link href="/eval" className="rounded-md border border-border bg-surface px-5 py-2.5 text-sm hover:border-faint">
            Evaluation →
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
