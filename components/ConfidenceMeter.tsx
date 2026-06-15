import type { ConfidenceLevel } from "@/lib/rag/types";

const META: Record<ConfidenceLevel, { label: string; color: string; track: string }> = {
  high: { label: "HIGH", color: "rgb(var(--c-high))", track: "rgb(var(--c-high) / 0.18)" },
  medium: { label: "MEDIUM", color: "rgb(var(--c-medium))", track: "rgb(var(--c-medium) / 0.18)" },
  low: { label: "LOW", color: "rgb(var(--c-low))", track: "rgb(var(--c-low) / 0.18)" },
};

/**
 * The confidence indicator — the functional accent in action. Fills to the top
 * similarity score and is coloured by the confidence level.
 */
export default function ConfidenceMeter({
  level,
  score,
  animate = true,
}: {
  level: ConfidenceLevel;
  score: number;
  animate?: boolean;
}) {
  const m = META[level];
  // Map raw cosine score (~0–0.45 in practice) to a readable bar width.
  const pct = Math.max(6, Math.min(100, Math.round((score / 0.45) * 100)));

  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <div className="mb-2 flex items-center justify-between font-mono text-xs">
        <span className="text-faint">confidence</span>
        <span style={{ color: m.color }} className="font-semibold">
          {m.label} · {score.toFixed(3)}
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full" style={{ background: m.track }}>
        <div
          className="h-full rounded-full"
          style={{
            width: `${pct}%`,
            background: m.color,
            transition: animate ? "width 700ms cubic-bezier(0.22,1,0.36,1)" : "none",
          }}
        />
      </div>
    </div>
  );
}
