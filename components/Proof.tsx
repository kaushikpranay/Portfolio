import { proof } from "@/lib/content";

export default function Proof() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {proof.map((item) => (
            <div key={item.label} className="rounded-xl border border-border bg-surface p-5">
              <div className="font-mono text-3xl font-semibold tracking-tight text-accent">{item.value}</div>
              <div className="mt-2 font-medium">{item.label}</div>
              <div className="mt-1 text-sm text-faint">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
