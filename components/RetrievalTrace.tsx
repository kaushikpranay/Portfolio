import type { RetrievalStage } from "@/lib/rag/types";

function scoreColor(score: number): string {
  if (score >= 0.3) return "rgb(var(--c-high))";
  if (score >= 0.2) return "rgb(var(--c-medium))";
  return "rgb(var(--c-low))";
}

/**
 * The retrieval "glass": each stage's top chunks with similarity scores. When an
 * adaptive retry fired, both stages render so the tuned re-retrieval is visible.
 */
export default function RetrievalTrace({
  stages,
  revealCount,
}: {
  stages: RetrievalStage[];
  /** Optionally limit how many chunks are shown (for staged animation). */
  revealCount?: number;
}) {
  let shown = 0;
  return (
    <div className="space-y-4">
      {stages.map((stage) => (
        <div key={stage.label}>
          <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-xs text-faint">
            <span
              className={
                stage.label === "adaptive-retry"
                  ? "rounded bg-confidence-medium/15 px-1.5 py-0.5 text-confidence-medium"
                  : "rounded bg-surface-2 px-1.5 py-0.5 text-muted"
              }
            >
              {stage.label === "adaptive-retry" ? "↻ adaptive retry" : "① retrieve & score"}
            </span>
            <span>
              topK={stage.params.topK}
              {stage.params.queryExpanded ? " · query expanded" : ""}
            </span>
          </div>
          <ul className="space-y-1.5">
            {stage.results.map((c) => {
              const visible = revealCount === undefined || shown < revealCount;
              shown++;
              return (
                <li
                  key={c.id}
                  className="rounded-md border border-border bg-surface px-3 py-2 transition-opacity"
                  style={{ opacity: visible ? 1 : 0.15 }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="truncate font-mono text-xs text-muted">
                      {c.docTitle} <span className="text-faint">›</span> {c.heading}
                    </span>
                    <span
                      className="shrink-0 font-mono text-xs font-semibold"
                      style={{ color: scoreColor(c.score) }}
                    >
                      {c.score.toFixed(3)}
                    </span>
                  </div>
                  {/* mini similarity bar */}
                  <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-surface-2">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.min(100, Math.round((c.score / 0.45) * 100))}%`,
                        background: scoreColor(c.score),
                      }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
