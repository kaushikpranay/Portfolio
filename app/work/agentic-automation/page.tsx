import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Agentic Browser Automation — writeup · Kaushik Pranay",
  description:
    "A resilient personal automation agent: an LLM evaluator + a browser-driving agent + human-in-the-loop, coordinated by a state machine with idempotent reconciliation and recovery.",
};

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-12 text-xl font-semibold tracking-tight">{children}</h2>;
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 max-w-prose leading-relaxed text-muted">{children}</p>;
}

export default function AgenticAutomationWriteup() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-3xl px-5 py-12">
        <Link href="/" className="font-mono text-xs text-faint hover:text-fg">
          ← back
        </Link>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-faint">anonymized</span>
          <span className="rounded bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-faint">
            LLM evaluator · browser-driving agent · state machine · human-in-the-loop
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight">Agentic Browser Automation</h1>
        <P>
          A resilient personal automation agent that operates a web portal on the user&apos;s behalf.
          The interesting part isn&apos;t that it drives a browser — plenty of scripts do that. It&apos;s
          that it does so <em>reliably and safely</em> in a messy, changing environment: an LLM
          evaluator decides what&apos;s worth acting on, a browser-driving agent carries out steps, and
          a human stays in the loop for anything ambiguous — all coordinated by a state machine that can
          recover from interruptions without doing the wrong thing twice.
        </P>
        <p className="mt-4 rounded-lg border border-border bg-surface px-4 py-3 font-mono text-xs leading-relaxed text-faint">
          Note: this is a personal project and is described in the abstract. It does not perform bulk
          actions and never submits anything without explicit human confirmation. The focus below is the
          engineering — the safety and recovery design is the point.
        </p>

        <H2>Architecture</H2>
        <P>
          Three components, each with one job. An <strong className="text-fg">LLM evaluator</strong>{" "}
          reads an input and judges relevance and fit, producing a structured decision rather than free
          text. A <strong className="text-fg">browser-driving agent</strong> executes the concrete steps
          against the portal. A <strong className="text-fg">state machine</strong> sits above both,
          owning the workflow: it tracks where every item is, decides the next legal transition, and
          hands genuinely ambiguous cases to a human.
        </P>

        <H2>State machine &amp; idempotent reconciliation</H2>
        <P>
          Browser automation fails in the middle — a page is slow, a session drops, the process is
          killed. The design assumption is that any step can be interrupted, so progress is modeled as
          explicit states with idempotent transitions. On restart the agent reconciles actual state
          against recorded state and resumes from the truth on the page, not from an assumption. The
          same item is never processed twice, because each transition is keyed and checked before it
          runs. Recovery is a first-class path, not an exception handler bolted on.
        </P>

        <H2>DOM-resilient automation</H2>
        <P>
          Real portals change their markup. Selectors that assume a fixed DOM are brittle and break
          silently. The agent locates elements by resilient, intent-based strategies and verifies the
          result of every action before recording success — so a layout change surfaces as a clear,
          recoverable failure instead of a wrong action taken confidently.
        </P>

        <H2>Human-in-the-loop for ambiguity</H2>
        <P>
          The LLM evaluator is good at the clear cases and deliberately conservative at the edges. When
          confidence is low or an input is ambiguous, the workflow stops and asks a human rather than
          guessing — the same &quot;know when you&apos;re wrong&quot; principle behind the RAG system.
          Judgment is kept where judgment belongs.
        </P>

        <H2>Safety controls</H2>
        <P>
          Safety is enforced by design, not by good intentions. There is no auto-submit: the agent
          prepares and verifies, and a human gives the final go-ahead. It works at a deliberate,
          human pace rather than spraying actions, and every decision is logged and inspectable. The
          result flips what could read as a red flag into a maturity signal: this is what careful,
          accountable automation looks like.
        </P>

        <H2>Why it matters</H2>
        <P>
          The same instincts run through both of my main projects: model the workflow explicitly, make
          recovery a first-class path, keep a human in the loop for ambiguity, and never take a
          confident action you can&apos;t justify. That&apos;s the kind of engineering judgment I bring to
          production LLM systems.
        </P>

        <div className="mt-12">
          <Link href="/" className="rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-fg hover:border-faint">
            ← Back to portfolio
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
