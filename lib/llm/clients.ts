/**
 * LLM clients: Groq (primary, Llama 3) with Gemini (failover) — mirrors the
 * production LLM-failover story. Both use plain fetch against their REST APIs,
 * so there are no SDK dependencies to install. Keys are read from the
 * environment and are OPTIONAL: when neither is set, callers fall back to
 * cached/scripted demo mode (STRATEGY §7, no-key behavior).
 */

const GROQ_MODEL = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-1.5-flash";

export function hasGroq(): boolean {
  return Boolean(process.env.GROQ_API_KEY);
}
export function hasGemini(): boolean {
  return Boolean(process.env.GEMINI_API_KEY);
}
export function hasAnyLLM(): boolean {
  return hasGroq() || hasGemini();
}

export interface ChatMessage {
  role: "system" | "user";
  content: string;
}

export interface LLMResult {
  text: string;
  provider: "live-groq" | "live-gemini";
  model: string;
}

async function callGroq(messages: ChatMessage[]): Promise<LLMResult> {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages,
      temperature: 0.2,
      max_completion_tokens: 600,
    }),
  });
  if (!res.ok) {
    throw new Error(`Groq ${res.status}: ${await res.text()}`);
  }
  const data = await res.json();
  return {
    text: data.choices?.[0]?.message?.content?.trim() ?? "",
    provider: "live-groq",
    model: GROQ_MODEL,
  };
}

async function callGemini(messages: ChatMessage[]): Promise<LLMResult> {
  // Gemini has no system role; fold the system prompt into the user turn.
  const system = messages.find((m) => m.role === "system")?.content ?? "";
  const user = messages.find((m) => m.role === "user")?.content ?? "";
  const prompt = system ? `${system}\n\n${user}` : user;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 600 },
    }),
  });
  if (!res.ok) {
    throw new Error(`Gemini ${res.status}: ${await res.text()}`);
  }
  const data = await res.json();
  const text =
    data.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text).join("") ??
    "";
  return { text: text.trim(), provider: "live-gemini", model: GEMINI_MODEL };
}

/**
 * Try Groq, then fail over to Gemini. Throws only if every available provider
 * fails (or none is configured) — the caller decides what to do then.
 */
export async function generate(messages: ChatMessage[]): Promise<LLMResult> {
  const errors: string[] = [];
  if (hasGroq()) {
    try {
      return await callGroq(messages);
    } catch (e) {
      errors.push(String(e));
    }
  }
  if (hasGemini()) {
    try {
      return await callGemini(messages);
    } catch (e) {
      errors.push(String(e));
    }
  }
  throw new Error(
    errors.length ? `All providers failed: ${errors.join(" | ")}` : "No LLM provider configured"
  );
}
