/**
 * POST /api/rag — the glass-box RAG endpoint.
 *
 * Body: { "question": string }
 * Returns a RagResult: the full per-stage retrieval trace, similarity scores,
 * confidence, whether it escalated, and the answer (cached for example chips,
 * live via Groq/Gemini otherwise, or a "go live" note when no key is set).
 */

import { NextResponse } from "next/server";
import { buildResult, buildCachedResult } from "@/lib/rag/answer";
import { getCachedAnswer } from "@/lib/demo/cache";

// Node runtime: the vector store reads data/embeddings.json from disk.
export const runtime = "nodejs";

export async function POST(req: Request) {
  let question: unknown;
  try {
    ({ question } = await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (typeof question !== "string" || question.trim().length === 0) {
    return NextResponse.json({ error: "A non-empty 'question' is required." }, { status: 400 });
  }
  if (question.length > 500) {
    return NextResponse.json({ error: "Question too long (max 500 chars)." }, { status: 400 });
  }

  const q = question.trim();

  try {
    // Example chips: serve the cached answer (retrieval still runs live).
    const cached = getCachedAnswer(q);
    const result = cached ? buildCachedResult(q, cached) : await buildResult(q);
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json(
      { error: `RAG pipeline error: ${String(e).slice(0, 200)}` },
      { status: 500 }
    );
  }
}
