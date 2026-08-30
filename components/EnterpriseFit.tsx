import { enterpriseFit } from "@/lib/content";

export default function EnterpriseFit() {
  return (
    <section id="enterprise-fit" className="border-b border-border bg-surface-2">
      <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              {enterpriseFit.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              {enterpriseFit.title}
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">{enterpriseFit.body}</p>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            {enterpriseFit.matches.map((item) => (
              <div key={item.domain} className="rounded-xl border border-border bg-surface p-4">
                <div className="text-sm font-semibold">{item.domain}</div>
                <div className="mt-2 flex items-start gap-2 text-sm text-muted">
                  <span className="font-mono text-accent">→</span>
                  <span>{item.me}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
