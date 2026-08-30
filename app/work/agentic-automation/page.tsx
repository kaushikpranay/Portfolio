import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Automation POCs — Kaushik Pranay",
  description: "Automation POCs built at TCS using AWS and Playwright.",
};

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-10 text-xl font-semibold tracking-tight">{children}</h2>;
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 max-w-prose leading-relaxed text-muted">{children}</p>;
}

export default function AutomationPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-5 py-12">
        <Link href="/" className="font-mono text-xs text-faint hover:text-fg">← back</Link>

        <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-accent">TCS · Automation POCs</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Intelligent Automation</h1>
        <P>
          Two automation POCs focused on reducing repetitive work and surfacing useful guidance at
          the point where associates need it.
        </P>

        <H2>CRM form automation</H2>
        <P>
          Automated CRM form completion using AWS Lambda, EC2, and Playwright. Fill time was reduced
          from 4–5 minutes to under 1 minute, an estimated ~70% productivity gain that was not formally measured.
        </P>

        <H2>Rule-matching engine</H2>
        <P>
          Created a rule-matching engine that checks associate-reported errors against a TL-curated
          rulebook and surfaces real-time avoidance suggestions. The estimated error-rate reduction
          was ~40% and was not formally measured.
        </P>

        <div className="mt-10 rounded-xl border border-border bg-surface p-5">
          <p className="font-mono text-xs uppercase tracking-wide text-faint">Stack</p>
          <p className="mt-2 text-sm text-muted">AWS Lambda · EC2 · Playwright · Python</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
