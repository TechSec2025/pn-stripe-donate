// POST /api/portal  — Q answering a signed-in client's question from their own records.
// Body: { question }  Header: Authorization: Bearer <Supabase access token>
// Needs ANTHROPIC_API_KEY, SUPABASE_URL and SUPABASE_ANON_KEY. The token is passed to Supabase,
// so row level security returns only this client's records.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const RULES = "You are Q, MCM Estate Services' AI assistant. You answer questions from a homeowner or their chief of staff about their properties, using ONLY the JSON records provided. Reply in 1 to 3 plain sentences, warm and precise, no markdown. If the records do not contain the answer, say so and suggest sending a question to Chris with the 'Ask a question' button. Never invent dates, amounts, vendors or work. Never claim to book anything.";
const TABLES = ["properties", "schedule", "open_items", "work_log", "invoices", "vehicles", "preferences", "requests"];

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const token = (req.headers.authorization || "").replace(/^Bearer /, "");
  const question = String((typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {}).question || "").slice(0, 500);
  if (!token || !question) return res.status(400).json({ error: "Missing token or question" });
  const get = async (t) => {
    const r = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${t}?select=*`, { headers: { apikey: process.env.SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` } });
    if (!r.ok) throw new Error(`${t} ${r.status}`);
    return r.json();
  };
  try {
    const records = Object.fromEntries(await Promise.all(TABLES.map(async (t) => [t, await get(t)])));
    const msg = await client.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 1000,
      system: RULES,
      messages: [{ role: "user", content: `Today is ${new Date().toDateString()}.\n\nRECORDS:\n${JSON.stringify(records)}\n\nQUESTION: ${question}` }],
    });
    const reply = msg.content.filter((b) => b.type === "text").map((b) => b.text).join("").trim();
    return res.status(200).json({ reply: reply || "Please send Chris a question and he will get back to you." });
  } catch (e) {
    console.error("portal ask:", e.message);
    return res.status(200).json({ reply: "I could not answer just now. Please send Chris a question instead." });
  }
}
