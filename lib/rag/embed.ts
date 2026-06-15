/**
 * Deterministic, dependency-free text embedding.
 *
 * Why local instead of a hosted embedding API: the site must be $0, always-on,
 * and never depend on a server you have to remember to turn on (STRATEGY §0,
 * §7). A hashed bag-of-features vector gives real cosine-similarity retrieval
 * that runs identically offline at build time and at request time, with no key
 * and no network. The SAME function embeds the corpus (scripts/build-embeddings)
 * and the live query (lib/rag/retrieve), so the precomputed vectors in
 * data/embeddings.json stay comparable to query vectors.
 *
 * It is a lexical embedding (unigrams + bigrams, sublinear TF, L2-normalised) —
 * honest about what it is: strong on term overlap, not a neural semantic model.
 * The retrieval trace shown in the UI reflects exactly this.
 */

export const EMBEDDING_DIM = 1024;
export const EMBEDDING_METHOD = "local-hashed-tf-bigram-v1";

// A small, high-signal stopword list. Kept short on purpose: dropping too much
// hurts short doc queries like "rate limit" or "tool use".
const STOPWORDS = new Set([
  "the", "a", "an", "and", "or", "of", "to", "in", "on", "for", "is", "are",
  "be", "with", "as", "by", "at", "it", "this", "that", "from", "do", "does",
  "how", "i", "you", "your", "my", "me", "can", "will", "should",
]);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

/** Unigram + adjacent-bigram features for a little word-order sensitivity. */
function features(tokens: string[]): string[] {
  const feats: string[] = [...tokens];
  for (let i = 0; i < tokens.length - 1; i++) {
    feats.push(tokens[i] + "_" + tokens[i + 1]);
  }
  return feats;
}

/** FNV-1a 32-bit hash → bucket index. Stable across Node and the browser. */
function hashToBucket(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  // >>> 0 to get an unsigned int before modulo.
  return (h >>> 0) % EMBEDDING_DIM;
}

export function embed(text: string): number[] {
  const vec = new Array(EMBEDDING_DIM).fill(0);
  const counts = new Map<number, number>();

  for (const f of features(tokenize(text))) {
    const idx = hashToBucket(f);
    counts.set(idx, (counts.get(idx) ?? 0) + 1);
  }

  // Sublinear term frequency: 1 + log(count). Dampens repeated terms.
  for (const [idx, count] of counts) {
    vec[idx] = 1 + Math.log(count);
  }

  // L2-normalise so cosine similarity is a plain dot product downstream.
  let norm = 0;
  for (const v of vec) norm += v * v;
  norm = Math.sqrt(norm);
  if (norm > 0) {
    for (let i = 0; i < vec.length; i++) vec[i] /= norm;
  }
  return vec;
}

/** Cosine similarity. Inputs are L2-normalised, so this is a dot product. */
export function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) dot += a[i] * b[i];
  return dot;
}
