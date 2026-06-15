/**
 * In-memory vector store. Loads the committed data/embeddings.json once at cold
 * start and keeps it in module scope — no external database, nothing to pause,
 * nothing to break (STRATEGY §7). Provides cosine top-K search.
 */

import { readFileSync } from "node:fs";
import path from "node:path";
import { cosineSimilarity, embed } from "./embed";
import type { EmbeddingsFile, RetrievedChunk, StoredChunk } from "./types";

let cache: EmbeddingsFile | null = null;

function load(): EmbeddingsFile {
  if (cache) return cache;
  const file = path.join(process.cwd(), "data", "embeddings.json");
  const parsed = JSON.parse(readFileSync(file, "utf8")) as EmbeddingsFile;
  cache = parsed;
  return parsed;
}

export function corpusName(): string {
  return load().corpus;
}

export function chunkCount(): number {
  return load().chunks.length;
}

/** Cosine top-K search over the in-memory store. */
export function search(query: string, topK: number): RetrievedChunk[] {
  const store = load();
  const q = embed(query);

  const scored = store.chunks.map((c: StoredChunk) => ({
    chunk: c,
    score: cosineSimilarity(q, c.vector),
  }));

  scored.sort((a, b) => b.score - a.score);

  return scored.slice(0, topK).map(({ chunk, score }) => ({
    id: chunk.id,
    source: chunk.source,
    docTitle: chunk.docTitle,
    heading: chunk.heading,
    text: chunk.text,
    score: Number(score.toFixed(4)),
  }));
}
