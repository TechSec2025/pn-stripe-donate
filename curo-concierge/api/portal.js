// POST /api/portal — the client portal's AI.
// Headers: Authorization: Bearer <the member's Supabase access token>
// Body:    { task: "anticipate" }               → { learned, suggestions }
//          { task: "draft", text: "..." }       → { kind, from, to, when, until, guests, pref, notes, reply }
//
// The member's profile and history are read from Supabase with the member's own token,
// so row level security guarantees the AI only ever sees that member's data.
//
// Needs: ANTHROPIC_API_KEY, SUPABASE_URL, SUPABASE_ANON_KEY (all set in the host's dashboard).
import Anthropic from "@anthropic-ai/sdk";
import { PORTAL_PROMPT, ANTICIPATE_SCHEMA, DRAFT_SCHEMA } from "./_portal.js";

const client = new Anthropic();
const SUPABASE_URL = (process.env.SUPABASE_URL || "").replace(/\/$/, "");
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || "";
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
const MAX_HISTORY = 60;

async function supa(path, token) {
  const r = await fetch(`${SUPABASE_URL}${path}`, {
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` },
  });
  if (!r.ok) throw Object.assign(new Error(`supabase ${r.status}`), { status: r.status });
  return r.json();
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const origin = req.headers.origin;
  if (ALLOWED_ORIGINS.length && origin && !ALLOWED_ORIGINS.includes(origin)) return res.status(403).json({ error: "Forbidden" });
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return res.status(503).json({ error: "Portal not configured" });

  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!token) return res.status(401).json({ error: "Sign in required" });

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = null; } }
  const task = body?.task;
  if (task !== "anticipate" && task !== "draft") return res.status(400).json({ error: "Unknown task" });
  const text = typeof body?.text === "string" ? body.text.trim().slice(0, 1000) : "";
  if (task === "draft" && !text) return res.status(400).json({ error: "text required" });

  let profileRow, history;
  try {
    await supa("/auth/v1/user", token); // rejects expired or forged tokens
    [profileRow, history] = await Promise.all([
      supa("/rest/v1/client_profiles?select=profile,learned&limit=1", token),
      supa(`/rest/v1/client_requests?select=kind,details,status,rating,feedback,created_at&order=created_at.desc&limit=${MAX_HISTORY}`, token),
    ]);
  } catch (e) {
    return res.status(e.status === 401 || e.status === 403 ? 401 : 502).json({ error: "Could not load your profile" });
  }

  const data = {
    TODAY: new Date().toISOString().slice(0, 10),
    PROFILE: profileRow?.[0]?.profile || {},
    HISTORY: history || [],
  };
  const userContent =
    `TASK: ${task}\n\n<member_data>\n${JSON.stringify(data)}\n</member_data>` +
    (task === "draft" ? `\n\n<member_request>\n${text}\n</member_request>` : "");

  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      output_config: { effort: "low", format: { type: "json_schema", schema: task === "draft" ? DRAFT_SCHEMA : ANTICIPATE_SCHEMA } },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      cache_control: { type: "ephemeral" },
      system: PORTAL_PROMPT,
      messages: [{ role: "user", content: userContent }],
    });
    if (response.stop_reason === "refusal" || response.stop_reason === "max_tokens") return res.status(502).json({ error: "No answer" });
    const out = response.content.filter((b) => b.type === "text").map((b) => b.text).join("");
    return res.status(200).json(JSON.parse(out));
  } catch (error) {
    if (error instanceof Anthropic.APIError) console.error(`Portal API error ${error.status}:`, error.message);
    else console.error("Portal error:", error);
    return res.status(502).json({ error: "The assistant is unavailable" });
  }
}
