import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import GlassBoxDemo from "@/components/GlassBoxDemo";

export const metadata: Metadata = {
  title: "Live Demo — Glass-box RAG · Kaushik Pranay",
  description:
    "A customer-support RAG over the Groq API docs that exposes its own reasoning: retrieval, confidence, adaptive retry, and human-in-the-loop escalation.",
};

export default function DemoPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-5xl px-5 py-12">
        <Link href="/" className="font-mono text-xs text-faint hover:text-fg">
          ← back
        </Link>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">Glass-box RAG — live demo</h1>
        <p className="mt-3 max-w-prose text-muted">
          A customer-support assistant over a bounded, real documentation corpus (the Groq API docs).
          It shows its work: the retrieved chunks and similarity scores, a confidence score, the
          adaptive retry when confidence is low, and the human-in-the-loop escalation when it decides
          it can&apos;t answer. Try the out-of-scope example to watch the escalation path — that&apos;s
          designed behavior, not a bug.
        </p>

        <div className="mt-8">
          <GlassBoxDemo autoRun />
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Link
            href="/eval"
            className="rounded-xl border border-border bg-surface p-4 text-sm transition-colors hover:border-faint"
          >
            <span className="font-semibold">How accurate is it? →</span>
            <p className="mt-1 text-muted">The eval: dataset, method, numbers, and known failures.</p>
          </Link>
          <Link
            href="/work/reliable-rag"
            className="rounded-xl border border-border bg-surface p-4 text-sm transition-colors hover:border-faint"
          >
            <span className="font-semibold">How is it built? →</span>
            <p className="mt-1 text-muted">The reliability loop, the retry policy, and the trade-offs.</p>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
