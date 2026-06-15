"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { exampleChips } from "@/lib/content";
import type { RagResult } from "@/lib/rag/types";
import ConfidenceMeter from "./ConfidenceMeter";
import RetrievalTrace from "./RetrievalTrace";

type Phase = "idle" | "retrieving" | "retry" | "answering" | "done" | "error";

const SOURCE_BADGE: Record<RagResult["source"], { label: string; cls: string }> = {
  "live-groq": { label: "live · Groq", cls: "text-confidence-high border-confidence-high/40" },
  "live-gemini": { label: "live · Gemini (failover)", cls: "text-confidence-medium border-confidence-medium/40" },
  cached: { label: "cached answer", cls: "text-muted border-border" },
  escalation: { label: "escalated", cls: "text-confidence-low border-confidence-low/40" },
  "no-context": { label: "demo mode — add key for live answer", cls: "text-confidence-medium border-confidence-medium/40" },
};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function GlassBoxDemo({ autoRun = false }: { autoRun?: boolean }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<RagResult | null>(null);
  const [typed, setTyped] = useState("");
  const [error, setError] = useState("");
  const [input, setInput] = useState("");
  const runId = useRef(0);

  const run = useCallback(async (question: string) => {
    const id = ++runId.current;
    setPhase("retrieving");
    setResult(null);
    setTyped("");
    setError("");

    await sleep(450); // let the "retrieving" state register visually
    if (id !== runId.current) return;

    let data: RagResult;
    try {
      const res = await fetch("/api/rag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || `Request failed (${res.status})`);
      }
      data = (await res.json()) as RagResult;
    } catch (e) {
      if (id !== runId.current) return;
      setError(String(e instanceof Error ? e.message : e));
      setPhase("error");
      return;
    }
    if (id !== runId.current) return;

    setResult(data);

    // Show the adaptive-retry stage if it fired.
    if (data.stages.length > 1) {
      setPhase("retry");
      await sleep(700);
      if (id !== runId.current) return;
    }

    // Stream the answer in (client-side typewriter — same effect as token streaming).
    setPhase("answering");
    const text = data.answer;
    const step = Math.max(1, Math.round(text.length / 90));
    for (let i = 0; i <= text.length; i += step) {
      if (id !== runId.current) return;
      setTyped(text.slice(0, i));
      await sleep(16);
    }
    setTyped(text);
    setPhase("done");
  }, []);

  useEffect(() => {
    if (autoRun) run(exampleChips[0].label);
  }, [autoRun, run]);

  const busy = phase === "retrieving" || phase === "retry" || phase === "answering";
  const statusText =
    phase === "retrieving"
      ? "retrieving & scoring…"
      : phase === "retry"
      ? "low confidence → re-retrieving with tuned params…"
      : phase === "answering"
      ? result?.escalated
        ? "routing to human review…"
        : "answering from sources…"
      : phase === "done"
      ? result?.escalated
        ? "escalated — graceful degradation"
        : "done"
      : phase === "error"
      ? "error"
      : "ready";

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface-2">
      {/* title bar */}
      <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-faint">
          <span className="h-2.5 w-2.5 rounded-full bg-confidence-low/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-confidence-medium/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-confidence-high/70" />
          <span className="ml-2">glass-box-rag · groq docs corpus</span>
        </div>
        <span
          className={`font-mono text-xs ${busy ? "text-accent" : "text-faint"}`}
          aria-live="polite"
        >
          {busy ? "● " : "○ "}
          {statusText}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        {/* controls */}
        <div className="mb-4 flex flex-wrap gap-2">
          {exampleChips.map((chip) => (
            <button
              key={chip.label}
              disabled={busy}
              onClick={() => run(chip.label)}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors disabled:opacity-50 ${
                chip.outOfScope
                  ? "border-confidence-low/40 text-confidence-low hover:bg-confidence-low/10"
                  : "border-border text-muted hover:border-faint hover:text-fg"
              }`}
              title={chip.outOfScope ? "Out of scope — watch it escalate to human review" : undefined}
            >
              {chip.outOfScope ? "⚠ " : ""}
              {chip.label}
            </button>
          ))}
          <button
            disabled={busy}
            onClick={() => run(exampleChips[2].label)}
            className="rounded-full border border-accent/50 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-accent/20 disabled:opacity-50"
          >
            ▶ Watch it work
          </button>
        </div>

        {/* free-type box (secondary) */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (input.trim() && !busy) run(input.trim());
          }}
          className="mb-5 flex gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={busy}
            placeholder="…or ask your own question about the Groq API docs"
            className="min-w-0 flex-1 rounded-md border border-border bg-bg px-3 py-2 font-mono text-sm text-fg placeholder:text-faint focus:border-faint focus:outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="rounded-md border border-border bg-surface px-4 py-2 text-sm text-fg transition-colors hover:border-faint disabled:opacity-50"
          >
            Ask
          </button>
        </form>

        {/* output */}
        {phase === "idle" && (
          <p className="py-10 text-center font-mono text-sm text-faint">
            Pick an example, hit “Watch it work”, or type a question.
          </p>
        )}

        {phase === "error" && (
          <div className="rounded-lg border border-confidence-low/40 bg-confidence-low/5 p-4 text-sm text-confidence-low">
            {error}
          </div>
        )}

        {result && phase !== "error" && (
          <div className="grid gap-5 md:grid-cols-2">
            {/* left: the glass */}
            <div className="space-y-4">
              <ConfidenceMeter level={result.confidence} score={result.topScore} />
              <RetrievalTrace stages={result.stages} />
            </div>

            {/* right: the answer */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-faint">
                  {result.escalated ? "human-in-the-loop" : "answer"}
                </span>
                <span
                  className={`rounded border px-2 py-0.5 font-mono text-[11px] ${SOURCE_BADGE[result.source].cls}`}
                >
                  {SOURCE_BADGE[result.source].label}
                </span>
              </div>

              {result.escalated ? (
                <div className="rounded-lg border border-confidence-low/40 bg-confidence-low/5 p-4">
                  <div className="mb-2 flex items-center gap-2 font-mono text-xs font-semibold text-confidence-low">
                    <span>⛔ ROUTED TO HUMAN REVIEW</span>
                  </div>
                  <p className={`text-sm leading-relaxed text-fg/90 ${phase === "answering" ? "caret" : ""}`}>
                    {typed}
                  </p>
                </div>
              ) : (
                <div className="rounded-lg border border-border bg-surface p-4">
                  <p className={`whitespace-pre-wrap text-sm leading-relaxed text-fg/90 ${phase === "answering" ? "caret" : ""}`}>
                    {typed}
                  </p>
                </div>
              )}

              <p className="font-mono text-[11px] leading-relaxed text-faint">{result.sourceNote}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
