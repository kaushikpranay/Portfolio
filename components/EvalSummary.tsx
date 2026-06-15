import Link from "next/link";
import { evalCopy } from "@/lib/content";
import results from "@/eval/results.json";

/** Headline eval numbers on the landing page, read from the committed results. */
export default function EvalSummary() {
  const stats = [
    { label: "in-scope accuracy", value: `${results.inScope.accuracy}%`, sub: `${results.inScope.correct}/${results.inScope.total} answered correctly` },
    { label: "correct escalation", value: `${results.escalation.accuracy}%`, sub: `${results.escalation.correct}/${results.escalation.total} out-of-scope caught` },
    { label: "eval queries", value: `${results.totals.items}`, sub: `${results.failures.length} documented failures` },
  ];

  return (
    <section id="eval" className="border-b border-border bg-surface-2">
      <div className="mx-auto max-w-5xl px-5 py-16 md:py-20">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{evalCopy.title}</h2>
        <p className="mt-3 max-w-prose text-muted">{evalCopy.framing}</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-surface p-5">
              <div className="font-mono text-3xl font-semibold tracking-tight text-accent">{s.value}</div>
              <div className="mt-1 text-sm font-medium">{s.label}</div>
              <div className="mt-1 font-mono text-xs text-faint">{s.sub}</div>
            </div>
          ))}
        </div>

        <Link
          href="/eval"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
        >
          Full methodology, dataset & how to reproduce →
        </Link>
      </div>
    </section>
  );
}
