/**
 * Retrieval orchestration: the reliability loop, minus the LLM call.
 *
 *   1. Retrieve & score (initial, topK = INITIAL_TOP_K)
 *   2. Confidence check
 *   3. Adaptive retry (widen topK + expand query) if confidence is low
 *   4. Pick the best stage; if still low, the caller escalates to human review
 *
 * Returns the full per-stage trace so the UI can render the glass box.
 */

import { search } from "./vectorStore";
import {
  INITIAL_TOP_K,
  RETRY_TOP_K,
  expandQuery,
  levelFor,
  shouldRetry,
} from "./confidence";
import type { RetrievalStage } from "./types";

export interface RetrievalOutcome {
  stages: RetrievalStage[];
  best: RetrievalStage;
}

function runStage(
  label: string,
  query: string,
  topK: number,
  queryExpanded: boolean
): RetrievalStage {
  const results = search(query, topK);
  const topScore = results.length > 0 ? results[0].score : 0;
  return {
    label,
    params: { topK, queryExpanded },
    results,
    topScore,
    confidence: levelFor(topScore),
  };
}

export function retrieve(question: string): RetrievalOutcome {
  const stages: RetrievalStage[] = [];

  const initial = runStage("initial", question, INITIAL_TOP_K, false);
  stages.push(initial);

  let best = initial;

  if (shouldRetry(initial.confidence)) {
    const retry = runStage(
      "adaptive-retry",
      expandQuery(question),
      RETRY_TOP_K,
      true
    );
    stages.push(retry);
    // Keep whichever stage retrieved more confidently.
    if (retry.topScore > best.topScore) best = retry;
  }

  return { stages, best };
}
