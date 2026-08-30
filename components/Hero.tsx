import Link from "next/link";
import { hero, profile, proof } from "@/lib/content";
import DemoLoop from "./DemoLoop";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="panel-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div className="animate-fade-up">
            <p className="mb-4 inline-flex rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
              {hero.eyebrow}
            </p>
            <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
              {hero.headline}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              {hero.sub}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={hero.primaryCta.href}
                className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
              >
                {hero.primaryCta.label}
              </Link>
              <Link
                href={hero.secondaryCta.href}
                className="rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-faint"
              >
                {hero.secondaryCta.label}
              </Link>
              <a
                href={profile.resumePdf}
                className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-muted transition-colors hover:border-faint hover:text-fg"
              >
                Resume
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {proof.map((item) => (
                <div key={item.label} className="rounded-lg border border-border bg-surface/80 p-3">
                  <div className="font-mono text-xl font-semibold tracking-tight text-accent">{item.value}</div>
                  <div className="mt-1 text-xs font-medium text-fg">{item.label}</div>
                  <div className="mt-1 text-[11px] text-faint">{item.detail}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-fade-up md:[animation-delay:120ms]">
            <DemoLoop />
            <p className="mt-2 text-center font-mono text-[11px] text-faint">
              technical showcase · interactive demo below
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
