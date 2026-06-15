/**
 * GET /api/health — liveness + mode report. Confirms the vector store loaded and
 * shows which answer mode is active (live LLM vs cached/scripted demo mode),
 * without leaking key values.
 */

import { NextResponse } from "next/server";
import { chunkCount, corpusName } from "@/lib/rag/vectorStore";
import { hasGroq, hasGemini } from "@/lib/llm/clients";

export const runtime = "nodejs";

export async function GET() {
  try {
    const chunks = chunkCount();
    const groq = hasGroq();
    const gemini = hasGemini();
    return NextResponse.json({
      status: "ok",
      corpus: corpusName(),
      chunks,
      llm: {
        groq,
        gemini,
        mode: groq || gemini ? "live" : "cached-demo",
      },
    });
  } catch (e) {
    return NextResponse.json(
      { status: "error", error: String(e).slice(0, 200) },
      { status: 500 }
    );
  }
}
