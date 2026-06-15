import Link from "next/link";
import { work } from "@/lib/content";

type WorkItem = (typeof work)[number];

function Card({ item }: { item: WorkItem }) {
  const inner = (
    <div
      className={`group h-full rounded-xl border bg-surface p-6 transition-colors ${
        item.href ? "hover:border-faint" : ""
      } ${item.primary ? "border-accent/40" : "border-border"}`}
    >
      <div className="mb-2 flex items-center gap-2">
        {item.primary && (
          <span className="rounded bg-accent/15 px-2 py-0.5 font-mono text-[11px] text-accent">primary</span>
        )}
        {item.note && (
          <span className="rounded bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-faint">{item.note}</span>
        )}
      </div>
      <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{item.blurb}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {item.tags.map((t) => (
          <span key={t} className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-faint">
            {t}
          </span>
        ))}
      </div>
      {item.href && (
        <span className="mt-4 inline-block text-sm font-medium text-accent group-hover:underline">
          Read more →
        </span>
      )}
    </div>
  );

  return item.href ? (
    <Link href={item.href} className="block h-full">
      {inner}
    </Link>
  ) : (
    inner
  );
}

/** Selected work — 3 cards, RAG leading (STRATEGY §6). */
export default function WorkSection() {
  return (
    <section id="work" className="border-b border-border">
      <div className="mx-auto max-w-5xl px-5 py-16 md:py-20">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Selected work</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {work.map((item) => (
            <Card key={item.slug} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
