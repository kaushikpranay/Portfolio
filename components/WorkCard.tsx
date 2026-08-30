import Link from "next/link";
import { work } from "@/lib/content";

type WorkItem = (typeof work)[number];

function Card({ item }: { item: WorkItem }) {
  const inner = (
    <div
      className={`group h-full rounded-xl border bg-surface p-5 transition-all ${
        item.href ? "hover:-translate-y-0.5 hover:border-faint" : ""
      } ${item.primary ? "border-accent/40 ring-1 ring-accent/10" : "border-border"}`}
    >
      <div className="mb-3 flex items-center gap-2">
        {item.primary && (
          <span className="rounded bg-accent/15 px-2 py-0.5 font-mono text-[11px] text-accent">
            strongest proof
          </span>
        )}
        {item.note && (
          <span className="rounded bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-faint">
            {item.note}
          </span>
        )}
      </div>

      <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{item.blurb}</p>

      <div className="mt-4 rounded-lg border border-accent/20 bg-accent/5 px-3 py-2">
        <div className="font-mono text-xs font-medium text-accent">{item.result}</div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {item.tags.map((tag) => (
          <span key={tag} className="rounded border border-border px-2 py-0.5 font-mono text-[11px] text-faint">
            {tag}
          </span>
        ))}
      </div>

      {item.href && (
        <span className="mt-4 inline-block text-sm font-medium text-accent group-hover:underline">
          Explore →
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

export default function WorkSection() {
  return (
    <section id="work" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Selected work</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Production AI first. Technical depth second.
          </h2>
          <p className="mt-3 text-muted">
            Start with the outcome. Open a project when you want the architecture and engineering decisions.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {work.map((item) => (
            <Card key={item.slug} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
