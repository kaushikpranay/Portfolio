/**
 * Offline embedding build. Run once (and whenever the corpus changes):
 *
 *   npm run build:embeddings
 *
 * Reads every markdown file in data/corpus, splits it into heading-anchored
 * chunks, embeds each with the same local embedding used at request time
 * (lib/rag/embed), and writes the committed data/embeddings.json. No API key and
 * no network required — fully reproducible.
 */

import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { chunkMarkdown } from "../lib/rag/chunk";
import { embed, EMBEDDING_DIM, EMBEDDING_METHOD } from "../lib/rag/embed";
import type { EmbeddingsFile, StoredChunk } from "../lib/rag/types";

const CORPUS = "Groq API documentation";

function main() {
  const corpusDir = path.join(process.cwd(), "data", "corpus");
  const files = readdirSync(corpusDir).filter((f) => f.endsWith(".md")).sort();

  const chunks: StoredChunk[] = [];
  for (const file of files) {
    const md = readFileSync(path.join(corpusDir, file), "utf8");
    const raw = chunkMarkdown(file, md);
    raw.forEach((c, i) => {
      chunks.push({
        id: `${file}#${i}`,
        source: c.source,
        docTitle: c.docTitle,
        heading: c.heading,
        text: c.text,
        vector: embed(c.text),
      });
    });
  }

  const out: EmbeddingsFile = {
    method: EMBEDDING_METHOD,
    dim: EMBEDDING_DIM,
    corpus: CORPUS,
    generatedAt: new Date().toISOString(),
    chunks,
  };

  const outPath = path.join(process.cwd(), "data", "embeddings.json");
  writeFileSync(outPath, JSON.stringify(out, null, 0));
  console.log(
    `Wrote ${chunks.length} chunks from ${files.length} docs → data/embeddings.json (dim=${EMBEDDING_DIM})`
  );
}

main();
