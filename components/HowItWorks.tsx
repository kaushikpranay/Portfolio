import { howItWorks } from "@/lib/content";

/** The reliability loop, visualized with no code (STRATEGY §6). */
export default function HowItWorks() {
  return (
    <section id="how" className="border-b border-border">
      <div className="mx-auto max-w-5xl px-5 py-16 md:py-20">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{howItWorks.title}</h2>

        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {howItWorks.steps.map((step, i) => (
            <div key={step.n} className="relative rounded-xl border border-border bg-surface p-5">
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent/15 font-mono text-sm font-semibold text-accent">
                  {step.n}
                </span>
                {i < howItWorks.steps.length - 1 && (
                  <span className="hidden font-mono text-faint md:inline">→</span>
                )}
              </div>
              <h3 className="text-sm font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.body}</p>
            </div>
          ))}
        </div>

        {/* the loop, as a legend tying the steps to the confidence palette */}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-lg border border-border bg-surface-2 px-4 py-3 font-mono text-xs text-muted">
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-confidence-high" /> high → ship
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-confidence-medium" /> medium → answer, flagged
          </span>
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-confidence-low" /> low → retry, then escalate
          </span>
        </div>
      </div>
    </section>
  );
}
