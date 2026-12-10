// POST /api/concierge  — the website's AI concierge.
// Body: { messages: [{ role: "user" | "assistant", content: string }, ...] }  (ends on a user turn)
// Returns: { reply, recommendation: { show, tier, services, reason }, suggestions }
//
// Needs the environment variable ANTHROPIC_API_KEY (set it in your host's dashboard, never in this file).
import Anthropic from "@anthropic-ai/sdk";
import { KNOWLEDGE, RESPONSE_SCHEMA } from "./_knowledge.js";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY

const MAX_TURNS = 24;          // keep the last N turns of a conversation
const MAX_CHARS = 1500;        // per message
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);

const FALLBACK = {
  reply: "I'm sorry, I can't answer that just now. Chris would be glad to help directly at chris.m.milu@gmail.com or through the consultation form on this page.",
  recommendation: { show: false, tier: "Not sure yet", services: [], reason: "" },
  suggestions: ["What services do you offer?", "Book a free consultation"],
};

function cleanMessages(raw) {
  if (!Array.isArray(raw)) return null;
  const msgs = raw
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }))
    .slice(-MAX_TURNS);
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  if (!msgs.length || msgs[msgs.length - 1].role !== "user") return null;
  return msgs;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const origin = req.headers.origin;
  if (ALLOWED_ORIGINS.length && origin && !ALLOWED_ORIGINS.includes(origin)) {
    return res.status(403).json({ error: "Forbidden" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  const messages = cleanMessages(body?.messages);
  if (!messages) return res.status(400).json({ error: "messages must be a list ending with a user message" });

  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      output_config: {
        effort: "low", // conversational replies; raise if answers feel thin
        format: { type: "json_schema", schema: RESPONSE_SCHEMA },
      },
      // If a safety classifier declines, Anthropic re-runs the request on its recommended fallback model.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      cache_control: { type: "ephemeral" },
      system: KNOWLEDGE,
      messages,
    });

    if (response.stop_reason === "refusal" || response.stop_reason === "max_tokens") {
      return res.status(200).json(FALLBACK);
    }
    const text = response.content.filter((b) => b.type === "text").map((b) => b.text).join("");
    let data;
    try { data = JSON.parse(text); } catch { return res.status(200).json(FALLBACK); }
    return res.status(200).json(data);
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      console.error("Concierge rate limited:", error.message);
    } else if (error instanceof Anthropic.AuthenticationError) {
      console.error("Concierge: ANTHROPIC_API_KEY is missing or invalid");
    } else if (error instanceof Anthropic.APIError) {
      console.error(`Concierge API error ${error.status}:`, error.message);
    } else {
      console.error("Concierge error:", error);
    }
    return res.status(200).json(FALLBACK);
  }
}
