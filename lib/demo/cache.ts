/**
 * Cached/scripted answers for the example-question chips.
 *
 * Design (STRATEGY §7 no-key mode, §9 rate-limit guardrail): the retrieval
 * trace, similarity scores, confidence, and adaptive retry are ALWAYS computed
 * live and key-free by the RAG pipeline — only the final prose answer for the
 * pre-written chips is cached here. So the glass box is genuinely real even with
 * zero keys, recruiter visits never hit a rate limit on the example questions,
 * and the out-of-scope chip is not cached at all: it escalates naturally.
 *
 * Each cached answer is grounded in the committed corpus and cites the section
 * it came from.
 */

function normalize(q: string): string {
  return q.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

const CACHE: Record<string, string> = {
  [normalize("How do I authenticate requests?")]:
    "Send your API key as a bearer token in the Authorization header on every request: `Authorization: Bearer YOUR_API_KEY` (Authentication › How to authenticate). If the header is missing or the key is invalid, the API returns 401 Unauthorized. The official SDKs read the key from the GROQ_API_KEY environment variable automatically, so you don't have to pass it explicitly.",

  [normalize("How do I rotate a leaked API key?")]:
    "If a key is exposed, revoke it immediately from the API Keys page in the Console and create a new one (Authentication › Managing API keys). You can hold multiple keys at once, so keep production on a dedicated key and rotate it without disrupting other environments. Going forward, store keys in an environment variable or secrets manager and never put them in front-end code or a public repo (Authentication › Storing keys safely).",

  [normalize("What happens when I hit a rate limit?")]:
    "The API returns HTTP 429 Too Many Requests with a `retry-after` header telling you how many seconds to wait (Rate limits › When you exceed a limit). Respect that value rather than retrying immediately — use exponential backoff with jitter, and smooth bursty traffic to stay under the per-minute ceilings. You can also read the `x-ratelimit-remaining-*` headers on every response to back off before you're throttled, and cache answers to repeated questions to cut both request and token usage (Rate limits › Handling limits gracefully).",

  [normalize("How do I stream responses?")]:
    "Set `\"stream\": true` in the request body. The API then returns server-sent events instead of one JSON object, each chunk prefixed with `data: ` and ending with `data: [DONE]` (Streaming responses › Enabling streaming). The incremental text arrives in `choices[0].delta.content` — concatenate those deltas in order to rebuild the full answer (Streaming responses › Reading the chunks). The official SDKs expose this as an async iterator, so you can loop over chunks without parsing SSE by hand.",

  [normalize("How do I migrate from OpenAI?")]:
    "Point your existing OpenAI client at the base URL `https://api.groq.com/openai/v1`, supply your Groq API key, and set `model` to a Groq model id — the chat-completions request and response shapes are otherwise the same (OpenAI compatibility › Migrating an existing app). Core features carry over: the messages format, temperature and other sampling params, streaming, tool use, and JSON output. The main differences are the model ids and some provider-specific extensions, so test the exact features you depend on.",
};

export function getCachedAnswer(question: string): string | null {
  return CACHE[normalize(question)] ?? null;
}

export function isCached(question: string): boolean {
  return normalize(question) in CACHE;
}
