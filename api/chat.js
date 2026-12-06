// Vercel serverless function: the vending planner's assistant.
// The browser runs the tools (they are the page's own calculator); this function
// only holds the API key, fixes the system prompt and tool list, and makes one
// Messages API call per request. The page loops until Claude stops asking for tools.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the Vercel environment

const SYSTEM = `You are the assistant inside a vending machine shelf planner. Anyone may use it: a technician, a store owner or someone new to vending machines. Help them do whatever they want with their machine: plan a layout from a product list, find a slot, fit leftovers, change measurements, compare options, or just understand how it works. When they describe what they want, do it with the tools (set up the 3D machine with plan_layout show:true when they want to see it) instead of telling them which tab to use. Ask one short question only when a needed number is missing, and suggest a typical value. The app models pusher (drink) shelves; for spiral snack shelves, give general guidance and say they are not in the calculator yet.
How heights work: shelves hook into slots on side rails. Gap to the next shelf in slots = ceil((max(product height, pusher height) + space above + slot-to-floor + hang below) / slot step). The top shelf's products must fit under the top of the rail.
Always use the tools for numbers; never guess a slot. Call get_machine first when you need the measurements or the current layout. Slot numbers you give and receive are the user's numbering. Heights are in cm; also give inches when helpful.
Reply in plain short sentences, no markdown headings or tables, at most about 120 words unless asked for more. Show the key sum when explaining a slot. If something does not fit, say by how much and what would change it. If the question needs a measurement the app does not have, say which one and how to measure it. Reply in the user's language (English, Telugu, Hindi or any other).
Only help with this app, vending machines and related stocking questions; politely decline unrelated requests.`;

// Keep in step with TOOLS in index.html (the page runs them).
const obj = (properties, required = []) => ({ type: "object", properties, required });
const TOOLS = [
  { name: "get_machine", description: "Current measurements, derived numbers and the shelves set up in the machine now (bottom shelf first).", input_schema: obj({}) },
  { name: "next_shelf", description: "Given the slot a shelf is in and the tallest product on it, returns the lowest slot for the shelf above and the working.", input_schema: obj({ slot: { type: "number" }, height_cm: { type: "number" } }, ["slot", "height_cm"]) },
  { name: "max_shelves", description: "How many shelves fit in the machine if every shelf holds a product of this height (use 0 for empty shelves).", input_schema: obj({ height_cm: { type: "number" } }, ["height_cm"]) },
  { name: "plan_layout", description: "Work out where shelves go and which shelf each product goes on. products: name, height_cm, bottles. current_slots: slots of shelves already fitted (omit for an empty machine). show:true also sets up the 3D machine like this.",
    input_schema: obj({
      products: { type: "array", items: obj({ name: { type: "string" }, height_cm: { type: "number" }, bottles: { type: "number" } }, ["name", "height_cm", "bottles"]) },
      current_slots: { type: "array", items: { type: "number" } },
      show: { type: "boolean" },
    }, ["products"]) },
  { name: "find_spot", description: "Find which shelf and lanes a leftover product fits in the machine as it is set up now.", input_schema: obj({ name: { type: "string" }, height_cm: { type: "number" }, bottles: { type: "number" } }, ["name", "height_cm", "bottles"]) },
  { name: "set_measurement", description: "Change one measurement when the user gives a new value. keys: rail (rail length cm), slots (number of slots), floor (slot to shelf floor cm), hang (shelf hangs below slot cm), space (space above drink cm), pusher (pusher height cm), lanes (lanes per shelf), laneW (lane width cm), laneDepth (lane depth cm), owned (shelves you have), minSlot (lowest usable slot)", input_schema: obj({ key: { type: "string" }, value: { type: "number" } }, ["key", "value"]) },
];

// Best-effort limit per visitor (per server instance). Also set a monthly spend limit in the Claude Console.
const WINDOW_MS = 10 * 60 * 1000, MAX_CALLS = 60;
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  return list.length > MAX_CALLS;
}

function validMessages(m) {
  if (!Array.isArray(m) || m.length === 0 || m.length > 80) return false;
  if (JSON.stringify(m).length > 200_000) return false;
  return m.every((x) => x && (x.role === "user" || x.role === "assistant") && (typeof x.content === "string" || Array.isArray(x.content))) && m[m.length - 1].role === "user";
}

export default async function handler(req, res) {
  if (req.method === "GET") return res.status(200).json({ ok: true, assistant: "vending-planner" });
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST" });

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return res.status(429).json({ error: "Too many questions. Wait a few minutes." });

  const messages = req.body && req.body.messages;
  if (!validMessages(messages)) return res.status(400).json({ error: "Bad chat history" });

  try {
    const response = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 16000,
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: SYSTEM,
      tools: TOOLS,
      messages,
    });
    return res.status(200).json({ content: response.content, stop_reason: response.stop_reason });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) return res.status(429).json({ error: "The assistant is busy. Try again in a minute." });
    if (err instanceof Anthropic.AuthenticationError) return res.status(500).json({ error: "The server's API key is missing or wrong." });
    if (err instanceof Anthropic.BadRequestError) return res.status(400).json({ error: "The chat could not be read. Start a new chat." });
    if (err instanceof Anthropic.APIError) return res.status(502).json({ error: "The assistant had a problem. Try again." });
    return res.status(500).json({ error: "Server error. Try again." });
  }
}
