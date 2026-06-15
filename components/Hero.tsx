import Link from "next/link";
import { hero } from "@/lib/content";
import DemoLoop from "./DemoLoop";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="panel-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid max-w-5xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <div className="animate-fade-up">
          <p className="mb-4 inline-block rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
            Generative AI / LLM Engineer
          </p>
          <h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            {hero.headline}
          </h1>
          <p className="mt-5 max-w-prose text-lg leading-relaxed text-muted">{hero.sub}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={hero.primaryCta.href}
              className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              {hero.primaryCta.label}
            </Link>
            <Link
              href={hero.secondaryCta.href}
              className="rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-faint"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="animate-fade-up md:[animation-delay:120ms]">
          <DemoLoop />
          <p className="mt-2 text-center font-mono text-[11px] text-faint">
            live re-enactment · the interactive demo is below
          </p>
        </div>
      </div>
    </section>
  );
}
