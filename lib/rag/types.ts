/** Shared types for the glass-box RAG pipeline. */

export interface StoredChunk {
  id: string;
  source: string;
  docTitle: string;
  heading: string;
  text: string;
  vector: number[];
}

export interface EmbeddingsFile {
  method: string;
  dim: number;
  corpus: string;
  generatedAt: string;
  chunks: StoredChunk[];
}

/** A retrieved chunk with its similarity score (vector omitted for transport). */
export interface RetrievedChunk {
  id: string;
  source: string;
  docTitle: string;
  heading: string;
  text: string;
  score: number;
}

export type ConfidenceLevel = "high" | "medium" | "low";

export interface RetrievalStage {
  /** "initial" or "adaptive-retry". */
  label: string;
  params: { topK: number; queryExpanded: boolean };
  results: RetrievedChunk[];
  topScore: number;
  confidence: ConfidenceLevel;
}

export interface RagResult {
  question: string;
  /** Each retrieval attempt, in order — the adaptive-retry trace. */
  stages: RetrievalStage[];
  /** Final chunks used for answering (from the best stage). */
  context: RetrievedChunk[];
  confidence: ConfidenceLevel;
  topScore: number;
  /** True when confidence stayed low and the query routed to human review. */
  escalated: boolean;
  /** The streamed answer, or the escalation message when escalated. */
  answer: string;
  /** Where the answer came from, for the UI badge. */
  source: "live-groq" | "live-gemini" | "cached" | "escalation" | "no-context";
  /** Human-readable note about the source/mode. */
  sourceNote: string;
}
