"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The "see-first" hero teaser (STRATEGY §3): a short, silent, looping
 * re-enactment of the glass-box RAG answering — retrieval lighting up, the
 * confidence meter, the answer appearing, and the escalation path. Implemented
 * as a live animation rather than an .mp4 so there is no asset to go missing and
 * it stays crisp on any screen. The scenarios mirror the real system's behavior
 * and scores; the interactive demo below is the real thing.
 */

interface Scenario {
  q: string;
  chips: { label: string; score: number }[];
  level: "high" | "low";
  answer: string;
  badge: string;
}

const SCENARIOS: Scenario[] = [
  {
    q: "How do I authenticate requests?",
    chips: [
      { label: "Authentication › How to authenticate", score: 0.34 },
      { label: "Authentication › Storing keys safely", score: 0.22 },
      { label: "Quickstart › Get an API key", score: 0.19 },
    ],
    level: "high",
    answer:
      "Send your API key as a bearer token: Authorization: Bearer YOUR_API_KEY. A missing or invalid key returns 401.",
    badge: "answered · high confidence",
  },
  {
    q: "What's the weather in Bengaluru today?",
    chips: [
      { label: "Rate limits › Reading your limits", score: 0.12 },
      { label: "Models › Choosing a model", score: 0.09 },
      { label: "Errors › Common status codes", score: 0.07 },
    ],
    level: "low",
    answer:
      "Low retrieval confidence — out of scope. Routed to human review instead of guessing. (Designed behavior.)",
    badge: "escalated · low confidence",
  },
];

const COLOR = {
  high: "rgb(var(--c-high))",
  medium: "rgb(var(--c-medium))",
  low: "rgb(var(--c-low))",
};

function scoreColor(s: number) {
  if (s >= 0.3) return COLOR.high;
  if (s >= 0.2) return COLOR.medium;
  return COLOR.low;
}

// stage: 0 = question, 1 = retrieval, 2 = confidence, 3 = answer, 4 = hold
const STAGE_MS = [900, 1100, 700, 2600, 900];

export default function DemoLoop() {
  const [si, setSi] = useState(0);
  const [stage, setStage] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStage(4); // show the completed frame, don't animate
      return;
    }
    timer.current = setTimeout(() => {
      if (stage >= 4) {
        setStage(0);
        setSi((s) => (s + 1) % SCENARIOS.length);
      } else {
        setStage((s) => s + 1);
      }
    }, STAGE_MS[stage]);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [stage, si]);

  const s = SCENARIOS[si];
  const accent = s.level === "high" ? COLOR.high : COLOR.low;

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface-2 shadow-2xl">
      <div className="flex items-center justify-between border-b border-border bg-surface px-3 py-2 font-mono text-[11px] text-faint">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-confidence-low/70" />
          <span className="h-2 w-2 rounded-full bg-confidence-medium/70" />
          <span className="h-2 w-2 rounded-full bg-confidence-high/70" />
          <span className="ml-1.5">glass-box-rag</span>
        </span>
        <span style={{ color: stage >= 1 ? accent : undefined }}>
          {stage === 0 ? "○ ready" : stage >= 4 ? "○ " + s.badge : "● working…"}
        </span>
      </div>

      <div className="space-y-3 p-4 text-sm">
        {/* question */}
        <div className="font-mono text-xs">
          <span className="text-faint">query › </span>
          <span className="text-fg">{s.q}</span>
        </div>

        {/* retrieval */}
        <div className="space-y-1.5" style={{ opacity: stage >= 1 ? 1 : 0.15, transition: "opacity 300ms" }}>
          {s.chips.map((c, i) => (
            <div
              key={c.label}
              className="flex items-center justify-between rounded-md border border-border bg-surface px-2.5 py-1.5"
              style={{
                opacity: stage >= 1 ? 1 : 0,
                transform: stage >= 1 ? "translateY(0)" : "translateY(6px)",
                transition: `all 300ms ${i * 90}ms`,
              }}
            >
              <span className="truncate font-mono text-[11px] text-muted">{c.label}</span>
              <span className="font-mono text-[11px] font-semibold" style={{ color: scoreColor(c.score) }}>
                {c.score.toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        {/* confidence meter */}
        <div style={{ opacity: stage >= 2 ? 1 : 0.15, transition: "opacity 300ms" }}>
          <div className="mb-1 flex justify-between font-mono text-[11px]">
            <span className="text-faint">confidence</span>
            <span style={{ color: accent }} className="font-semibold">
              {s.level.toUpperCase()}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full" style={{ background: `${accent.replace(")", " / 0.18)")}` }}>
            <div
              className="h-full rounded-full"
              style={{
                width: stage >= 2 ? (s.level === "high" ? "76%" : "22%") : "0%",
                background: accent,
                transition: "width 700ms cubic-bezier(0.22,1,0.36,1)",
              }}
            />
          </div>
        </div>

        {/* answer / escalation */}
        <div
          className="rounded-md border p-3"
          style={{
            opacity: stage >= 3 ? 1 : 0.15,
            transition: "opacity 300ms",
            borderColor: s.level === "low" ? "rgb(var(--c-low) / 0.4)" : "rgb(var(--border))",
            background: s.level === "low" ? "rgb(var(--c-low) / 0.05)" : "rgb(var(--surface))",
          }}
        >
          {s.level === "low" && (
            <div className="mb-1 font-mono text-[11px] font-semibold text-confidence-low">⛔ ROUTED TO HUMAN REVIEW</div>
          )}
          <p className={`text-xs leading-relaxed text-fg/90 ${stage === 3 ? "caret" : ""}`}>
            {stage >= 3 ? s.answer : ""}
          </p>
        </div>
      </div>
    </div>
  );
}
