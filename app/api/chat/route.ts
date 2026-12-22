import { NextResponse } from "next/server";
import { SYSTEM_PROMPT, ruleBasedAnswer } from "@/lib/knowledge";

export const runtime = "nodejs";

type ChatMessage = { role: "user" | "assistant"; content: string };

const MAX_HISTORY = 6;
const MAX_MESSAGE_CHARS = 1000;
const MAX_HISTORY_CHARS = 2000;

// Basic per-visitor limit. Held in memory, so each server instance counts
// separately and counts reset when an instance restarts.
const RATE_LIMIT = 10;
const RATE_WINDOW_MS = 60_000;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  const limited = recent.length >= RATE_LIMIT;
  if (!limited) recent.push(now);
  hits.set(ip, recent);
  return limited;
}

// History comes from the browser, so keep only well-formed user and assistant
// turns, rebuilt with no extra fields, and cap their length.
function cleanHistory(input: unknown): ChatMessage[] {
  if (!Array.isArray(input)) return [];
  return input
    .filter(
      (m): m is ChatMessage =>
        (m?.role === "user" || m?.role === "assistant") &&
        typeof m?.content === "string",
    )
    .slice(-MAX_HISTORY)
    .map((m) => ({
      role: m.role,
      content: m.content.slice(0, MAX_HISTORY_CHARS),
    }));
}

// Calls an OpenAI-compatible chat completions API when a key is configured.
// Works with OpenAI, Groq, OpenRouter, Together, etc. via OPENAI_BASE_URL.
async function llmAnswer(
  message: string,
  history: ChatMessage[],
): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const baseUrl = process.env.OPENAI_BASE_URL || "https://api.openai.com/v1";
  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

  const messages = [
    { role: "system" as const, content: SYSTEM_PROMPT },
    ...history,
    { role: "user" as const, content: message },
  ];

  try {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.4,
        max_tokens: 400,
      }),
    });
    if (!res.ok) {
      console.error("LLM request failed:", res.status, await res.text());
      return null;
    }
    const data = await res.json();
    const content: string | undefined = data?.choices?.[0]?.message?.content;
    return content?.trim() || null;
  } catch (err) {
    console.error("LLM request error:", err);
    return null;
  }
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-real-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        reply: "That's a lot of questions at once. Give me a minute, then try again.",
        source: "limit",
      },
      { status: 429, headers: { "Retry-After": "60" } },
    );
  }

  let body: { message?: string; history?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const message = (body?.message || "").toString().slice(0, MAX_MESSAGE_CHARS).trim();
  if (!message) {
    return NextResponse.json({ error: "Empty message" }, { status: 400 });
  }
  const history = cleanHistory(body.history);

  const llm = await llmAnswer(message, history);
  const reply = llm ?? ruleBasedAnswer(message);

  return NextResponse.json({ reply, source: llm ? "llm" : "rules" });
}
