import OpenAI from "openai";
import { HumanMessage, AIMessage, SystemMessage } from "@langchain/core/messages";
import { tavily } from "@tavily/core";

// ── Tavily ────────────────────────────────────────────────────────────────────
const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });

// ── Mistral client (PRIMARY — best quality, 100% free open models) ────────────
// open-mistral-nemo  : 12B, excellent quality, proper markdown, free
// open-mistral-7b    : 7B, reliable fallback, free
const mistralClient = process.env.MISTRAL_API_KEY
  ? new OpenAI({
      apiKey: process.env.MISTRAL_API_KEY,
      baseURL: "https://api.mistral.ai/v1",
    })
  : null;

// ── Groq client (FAST fallback — free models on this account) ─────────────────
const groqClient = process.env.GROQ_API_KEY
  ? new OpenAI({
      apiKey: process.env.GROQ_API_KEY,
      baseURL: "https://api.groq.com/openai/v1",
    })
  : null;

// ── Model chain (Groq verified models, Mistral fallback) ──────────────────────
// Priority: quality first, speed as fallback
const MODEL_CHAIN = [
  // 1. Best quality on Groq — GPT-OSS 120B
  groqClient && {
    name: "Groq (openai/gpt-oss-120b)",
    call: (msgs, opts) => groqClient.chat.completions.create(
      {
        model: "openai/gpt-oss-120b",
        messages: msgs,
        temperature: 0.3,
        max_tokens: 2048,
      },
      opts
    ),
  },
  // 2. Strong & fast Groq fallback — Qwen 3.8 27B
  groqClient && {
    name: "Groq (qwen/qwen3.8-27b)",
    call: (msgs, opts) => groqClient.chat.completions.create(
      {
        model: "qwen/qwen3.8-27b",
        messages: msgs,
        temperature: 0.3,
        max_tokens: 2048,
      },
      opts
    ),
  },
  // 3. Ultra-fast Groq fallback — Allam 2 7B
  groqClient && {
    name: "Groq (allam-2-7b)",
    call: (msgs, opts) => groqClient.chat.completions.create(
      {
        model: "allam-2-7b",
        messages: msgs,
        temperature: 0.3,
        max_tokens: 2048,
      },
      opts
    ),
  },
  // 4. Groq GPT-OSS 20B fallback
  groqClient && {
    name: "Groq (openai/gpt-oss-20b)",
    call: (msgs, opts) => groqClient.chat.completions.create(
      {
        model: "openai/gpt-oss-20b",
        messages: msgs,
        temperature: 0.3,
        max_tokens: 2048,
      },
      opts
    ),
  },
  // 5. Mistral Nemo 12B — fallback
  mistralClient && {
    name: "Mistral Nemo 12B",
    call: (msgs, opts) => mistralClient.chat.completions.create(
      {
        model: "open-mistral-nemo",
        messages: msgs,
        temperature: 0.3,
        max_tokens: 2048,
      },
      opts
    ),
  },
  // 6. Mistral 7B — fallback
  mistralClient && {
    name: "Mistral 7B",
    call: (msgs, opts) => mistralClient.chat.completions.create(
      {
        model: "open-mistral-7b",
        messages: msgs,
        temperature: 0.3,
        max_tokens: 2048,
      },
      opts
    ),
  },
].filter(Boolean);

if (MODEL_CHAIN.length === 0) {
  throw new Error("No AI API keys configured. Add MISTRAL_API_KEY or GROQ_API_KEY to .env");
}

console.log(`✓ AI model chain: ${MODEL_CHAIN.map(m => m.name).join(" → ")}`);

// ── Today's date helper ───────────────────────────────────────────────────────
function getTodayString() {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
}

// ── Web search trigger keywords ───────────────────────────────────────────────
function needsWebSearch(query) {
  const q = query.toLowerCase();
  const triggers = [
    "today", "news", "latest", "current", "now", "recent", "right now",
    "this week", "this month", "this year", "live", "update", "happened",
    "score", "match", "ipl", "cricket", "nfl", "nba", "standings", "result",
    "price", "bitcoin", "crypto", "stock", "market", "rate", "exchange",
    "weather", "temperature", "forecast",
    "prime minister", "president", "ceo", "founder", "who is", "who won",
    "headline", "trending", "viral", "announced", "launched", "released",
  ];
  return triggers.some((t) => q.includes(t));
}

// ── Tavily web search ─────────────────────────────────────────────────────────
export const searchInternet = async ({ query }) => {
  try {
    const cleanQuery = String(query || "").trim().slice(0, 350);
    if (!cleanQuery) return null;
    const response = await tvly.search(cleanQuery, { maxResults: 4, searchDepth: "advanced" });
    if (!response?.results?.length) return null;
    return response.results
      .map((r, i) => `[${i + 1}] **${r.title}**\n${r.content}\nSource: ${r.url}`)
      .join("\n\n");
  } catch (err) {
    console.warn("Tavily search failed:", err.message);
    return null;
  }
};

// ── Invoke with fallback chain ────────────────────────────────────────────────
async function invokeWithFallback(rawMessages) {
  let lastErr = null;

  for (const entry of MODEL_CHAIN) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);
    try {
      console.log(`🤖 Trying: ${entry.name}`);
      const res = await entry.call(rawMessages, { signal: controller.signal });
      const text = res.choices?.[0]?.message?.content;
      if (!text) throw new Error("Empty response");
      console.log(`✅ Success: ${entry.name}`);
      return text;
    } catch (e) {
      lastErr = e;
      console.warn(`⚠️  ${entry.name} failed [${e.status ?? "?"}]: ${String(e.message).slice(0, 100)}`);
    } finally {
      clearTimeout(timeoutId);
    }
  }

  throw new Error(`All models failed. Last error: ${lastErr?.message}`);
}

// ── Build raw OpenAI-format messages ─────────────────────────────────────────
function buildRawMessages(systemPrompt, messages) {
  const raw = [{ role: "system", content: systemPrompt }];
  messages
    .filter((m) => m?.content)
    .slice(-20)
    .forEach((m) =>
      raw.push({ role: m.role === "user" ? "user" : "assistant", content: m.content })
    );
  return raw;
}

// ── Main response generator ───────────────────────────────────────────────────
// ── Detect short conversational messages that need brief replies ──────────────
function isConversationalMessage(text) {
  const t = text.trim().toLowerCase();
  // Short messages (under 20 chars) OR common acknowledgments
  if (t.length < 20) return true;
  const conversational = [
    "thank", "thanks", "okay", "ok", "great", "got it", "nice", "cool",
    "awesome", "perfect", "sounds good", "sure", "alright", "understood",
    "good", "noted", "makes sense", "i see", "wow", "amazing", "excellent",
    "wonderful", "love it", "that's great", "that's good", "you're welcome",
    "no problem", "helpful", "loved it", "superb", "brilliant"
  ];
  return conversational.some((kw) => t.includes(kw)) && t.length < 60;
}

export async function generateResponse(messages) {
  const userMessages = messages.filter((m) => m.role === "user");
  const latestQuery = userMessages[userMessages.length - 1]?.content || "";
  const isConversational = isConversationalMessage(latestQuery);

  // Never web-search for conversational replies
  let searchQuery = latestQuery;
  if (!isConversational && userMessages.length > 1 && latestQuery.length < 40) {
    searchQuery = `${userMessages[userMessages.length - 2].content} ${latestQuery}`;
  }

  let searchResults = null;
  if (!isConversational && process.env.TAVILY_API_KEY && needsWebSearch(searchQuery)) {
    const datedQuery = `${searchQuery} ${new Date().toISOString().split("T")[0]}`;
    console.log(`🔍 Web search: "${datedQuery.slice(0, 60)}"`);
    searchResults = await searchInternet({ query: datedQuery });
  }

  const today = getTodayString();

  const systemPrompt = searchResults
    ? `You are Perplexity, an expert AI assistant with access to real-time web search results.

TODAY'S DATE: ${today}

Web Search Results:
${searchResults}

RESPONSE RULES — follow strictly:
- Match your response length to the complexity of the question
- For simple or conversational messages ("thanks", "okay", "got it", etc.), reply in 1-2 short sentences only — do NOT repeat or regenerate previous content
- For detailed questions, use clean Markdown: ## headings, bullet lists, **bold**, code blocks
- Cite sources inline like [1], [2] when using search results
- Never repeat an entire previous response unless the user explicitly asks you to`
    : `You are Perplexity, an expert AI assistant specializing in research, coding, writing, and analysis.

TODAY'S DATE: ${today}

RESPONSE RULES — follow strictly:
- **Match response length to query complexity** — this is the most important rule
- For conversational messages ("thank you", "okay", "great", "got it", "sounds good") → reply in 1-2 sentences max. Be warm and natural. Do NOT repeat or re-generate previous content.
- For factual or analytical questions → use clean Markdown with ## headings, bullet lists, **bold** key terms, and \`\`\`code blocks\`\`\`
- For coding questions → always include working code examples with explanations
- Never repeat the full content of a previous response unless the user explicitly says "show me again" or "repeat that"`;

  const rawMessages = buildRawMessages(systemPrompt, messages);
  return await invokeWithFallback(rawMessages);
}

// Backward-compatible alias
export const genertaeResponse = generateResponse;

// ── Chat title generator ──────────────────────────────────────────────────────
export function fallbackTitle(message) {
  if (!message) return "New Chat";
  const clean = message.replace(/[\n\r]+/g, " ").trim();
  return clean.length <= 35 ? clean : clean.slice(0, 35) + "…";
}

export async function generateChatTitle(message) {
  const fallback = fallbackTitle(message);
  try {
    // Use fastest available client for title generation
    const client = groqClient || mistralClient;
    const model = groqClient ? "allam-2-7b" : "open-mistral-7b";
    if (!client) return fallback;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);
    try {
      const res = await client.chat.completions.create(
        {
          model,
          messages: [
            { role: "system", content: "Generate a short title (2-5 words max) for a chat starting with this message. Reply with ONLY the title — no quotes, no punctuation at the end." },
            { role: "user", content: message.slice(0, 150) },
          ],
          temperature: 0.3,
          max_tokens: 15,
        },
        { signal: controller.signal }
      );
      const text = (res.choices[0]?.message?.content ?? "")
        .replace(/^title:\s*/i, "")
        .replace(/['\"*#\n]/g, "").trim().slice(0, 45);
      return text || fallback;
    } finally {
      clearTimeout(timeoutId);
    }
  } catch {
    return fallback;
  }
}