/**
 * Answer orchestration — stitches retrieval, confidence, and the LLM into a
 * single RagResult that the glass-box UI renders end to end.
 *
 * Flow:
 *   retrieve -> confidence
 *     low      -> route to human review (escalation), no LLM call
 *     med/high -> answer from retrieved context with Groq, failover Gemini
 *                 (no key -> return the trace + a "go live" note, never broken)
 *
 * Cached/scripted answers for the example chips are served upstream in the API
 * route (lib/demo/cache); this module is the live path.
 */

import { retrieve } from "./retrieve";
import { generate, hasAnyLLM, type ChatMessage } from "../llm/clients";
import type { RagResult, RetrievedChunk } from "./types";

export const ESCALATION_MESSAGE =
  "I can't answer this confidently from the documentation I have, so I'm routing it to human review instead of guessing. This is the designed behavior: when retrieval confidence is low, the system escalates rather than hallucinating. A verified human answer would then be cached so the next person gets it instantly.";

function buildPrompt(question: string, context: RetrievedChunk[]): ChatMessage[] {
  const blocks = context
    .map((c, i) => `[Source ${i + 1} — ${c.docTitle} › ${c.heading}]\n${c.text}`)
    .join("\n\n");

  return [
    {
      role: "system",
      content:
        "You are a customer-support assistant for the Groq API documentation. " +
        "Answer ONLY using the provided sources. Be concise and concrete. " +
        "If the sources do not contain the answer, say so plainly instead of " +
        "guessing. Cite sources inline as [Source N] where relevant.",
    },
    {
      role: "user",
      content: `Sources:\n${blocks}\n\nQuestion: ${question}\n\nAnswer using only the sources above.`,
    },
  ];
}

/**
 * Build a result for a pre-written chip: retrieval/confidence are computed live
 * and key-free; the prose answer is the committed cached one. No LLM call, so
 * chips always work and never burn a recruiter's visit on a rate limit.
 */
export function buildCachedResult(question: string, cachedAnswer: string): RagResult {
  const { stages, best } = retrieve(question);
  return {
    question,
    stages,
    context: best.results,
    confidence: best.confidence,
    topScore: best.topScore,
    escalated: false,
    answer: cachedAnswer,
    source: "cached",
    sourceNote:
      "Cached answer for an example question — retrieval, scores, and confidence above were computed live.",
  };
}

export async function buildResult(question: string): Promise<RagResult> {
  const { stages, best } = retrieve(question);
  const base = {
    question,
    stages,
    context: best.results,
    confidence: best.confidence,
    topScore: best.topScore,
  };

  // Low confidence after retry -> escalate. The signature feature.
  if (best.confidence === "low") {
    return {
      ...base,
      escalated: true,
      answer: ESCALATION_MESSAGE,
      source: "escalation",
      sourceNote: "Low retrieval confidence → routed to human review (designed behavior).",
    };
  }

  // Medium/high confidence but no key configured -> show the glass box, defer
  // the generated answer. Never looks broken; clearly explains how to go live.
  if (!hasAnyLLM()) {
    return {
      ...base,
      escalated: false,
      answer:
        "Retrieval and confidence scoring ran locally (no API key needed). To generate the written answer from these sources, add GROQ_API_KEY (or GEMINI_API_KEY) — see the README. The pre-written example questions answer fully without a key.",
      source: "no-context",
      sourceNote: "Demo mode: no LLM key set. Add a key to generate live answers.",
    };
  }

  // Live path.
  try {
    const llm = await generate(buildPrompt(question, best.results));
    return {
      ...base,
      escalated: false,
      answer: llm.text || ESCALATION_MESSAGE,
      source: llm.provider,
      sourceNote: `Answered live by ${llm.provider === "live-groq" ? "Groq" : "Gemini"} (${llm.model}) from the retrieved sources.`,
    };
  } catch (e) {
    // Provider error during a visit -> degrade gracefully, don't 500.
    return {
      ...base,
      escalated: true,
      answer:
        "The language model is temporarily unavailable (likely a rate limit). The retrieval and confidence trace above still ran. Try one of the example questions, which are cached, or retry in a moment.",
      source: "escalation",
      sourceNote: `LLM unavailable: ${String(e).slice(0, 120)}`,
    };
  }
}
