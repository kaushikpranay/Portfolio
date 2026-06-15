/**
 * Confidence scoring + retry policy — the "knows when it's wrong" core.
 *
 * Confidence is derived from the top retrieval similarity. The thresholds are
 * tuned for the local lexical embedding (see lib/rag/embed.ts) over the Groq
 * docs corpus, and are intentionally explicit and inspectable rather than a
 * black box. The retry policy mirrors the real system's 3-stage adaptive retry:
 * a weak first retrieval triggers one re-retrieval with tuned params before the
 * pipeline gives up and escalates to a human.
 */

import type { ConfidenceLevel } from "./types";

/**
 * Calibrated on the eval set (scripts/run-eval). Over the Groq docs corpus with
 * the local lexical embedding, out-of-scope questions top out at ~0.195, so the
 * `medium` gate sits just above that line: in-scope questions that retrieve
 * their source answer, off-topic questions escalate. `high` marks a strong
 * match (green). A handful of heavily-paraphrased in-scope questions score below
 * `medium` and escalate — those are reported openly as known failure modes
 * rather than tuned away.
 */
export const CONFIDENCE_THRESHOLDS = {
  /** topScore >= high  -> ship the answer (green). */
  high: 0.3,
  /** topScore >= medium -> answer, but flag medium confidence (amber). */
  medium: 0.2,
  // below medium -> low (red): retry, then escalate.
} as const;

export const INITIAL_TOP_K = 4;
/** Adaptive retry widens the net. */
export const RETRY_TOP_K = 6;

export function levelFor(topScore: number): ConfidenceLevel {
  if (topScore >= CONFIDENCE_THRESHOLDS.high) return "high";
  if (topScore >= CONFIDENCE_THRESHOLDS.medium) return "medium";
  return "low";
}

/** Should the pipeline run an adaptive retry after this stage? */
export function shouldRetry(level: ConfidenceLevel): boolean {
  return level === "low";
}

/**
 * Query expansion for the retry stage: append docs-domain synonyms so a
 * near-miss phrasing can match the corpus vocabulary. Deterministic and small —
 * no LLM call, so it works with zero keys.
 */
const EXPANSIONS: Record<string, string> = {
  auth: "authentication api key bearer token authorize",
  authenticate: "authentication api key bearer token",
  key: "api key authentication bearer token",
  login: "authentication api key",
  reset: "rotate revoke regenerate",
  config: "configuration parameters settings",
  limit: "rate limit requests tokens per minute throttle 429",
  limits: "rate limit requests tokens per minute throttle 429",
  slow: "latency streaming time to first token",
  fast: "latency streaming instant model",
  error: "error status code troubleshooting 400 401 429 500",
  json: "json response_format structured output",
  stream: "streaming server-sent events delta tokens",
  function: "tool use function calling tools tool_choice",
  tool: "tool use function calling tools tool_choice",
  voice: "audio speech text-to-speech transcription whisper",
  audio: "audio speech transcription whisper text-to-speech",
  model: "models model id context window deprecation",
  openai: "openai compatibility base url migrate",
};

export function expandQuery(query: string): string {
  const extra = new Set<string>();
  for (const word of query.toLowerCase().replace(/[^a-z0-9]+/g, " ").split(/\s+/)) {
    const exp = EXPANSIONS[word];
    if (exp) extra.add(exp);
  }
  return extra.size > 0 ? `${query} ${[...extra].join(" ")}` : query;
}
