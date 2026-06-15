import Link from "next/link";
import { demoIntro } from "@/lib/content";
import GlassBoxDemo from "./GlassBoxDemo";

/** Landing "Live Demo" section: intro + the interactive glass box. */
export default function DemoSection() {
  return (
    <section id="demo" className="border-b border-border">
      <div className="mx-auto max-w-5xl px-5 py-16 md:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{demoIntro.title}</h2>
            <p className="mt-3 max-w-prose text-muted">{demoIntro.body}</p>
          </div>
          <Link
            href="/demo"
            className="shrink-0 rounded-md border border-border bg-surface px-4 py-2 text-sm text-fg transition-colors hover:border-faint"
          >
            Open full demo →
          </Link>
        </div>
        <GlassBoxDemo />
      </div>
    </section>
  );
}
