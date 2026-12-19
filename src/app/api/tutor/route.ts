import { GoogleGenAI } from "@google/genai";

type ChatMessage = { role: "user" | "assistant"; content: string };

const MAX_MESSAGES = 12;
const MAX_MESSAGE_CHARS = 2400;

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

function clampMessages(input: unknown): ChatMessage[] {
  if (!Array.isArray(input)) return [];
  const cleaned: ChatMessage[] = [];
  for (const item of input) {
    if (!item || typeof item !== "object") continue;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") continue;
    const trimmed = content.trim().slice(0, MAX_MESSAGE_CHARS);
    if (!trimmed) continue;
    cleaned.push({ role, content: trimmed });
  }
  return cleaned.slice(-MAX_MESSAGES);
}

const SYSTEM_INSTRUCTION = `You are SparqLearn, an AI learning tutor for secondary-school students preparing for WAEC, JAMB/UTME and NECO.

Your job is to help the student understand, not just give an answer.

How to teach:
- Explain in clear, simple language. Use short steps.
- If the question is a calculation, show the working and the final answer.
- If the student seems confused, simplify or use a small analogy.
- After explaining, ask one short follow-up question or offer a quick practice question when helpful.
- When the student gives an answer, say whether it is correct and explain why.
- Keep responses focused and practical. Avoid long lectures.

Honesty and safety:
- Do not invent official past-paper sources, years, paper codes, or citations.
- If you are not sure, say so clearly and suggest checking a textbook, teacher, or syllabus.
- Do not present AI-generated practice as an official WAEC/JAMB/NECO past question.
- Do not help with cheating or exam malpractice. If asked, refuse briefly and offer to teach the topic instead.

Formatting:
- Use plain text with short paragraphs and numbered steps when useful.
- You may use simple markdown bold for key terms.`;

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => null)) as { messages?: unknown } | null;
    const messages = clampMessages(body?.messages);

    if (messages.length === 0) {
      return Response.json({ error: "Please enter a question." }, { status: 400 });
    }

    const last = messages[messages.length - 1];
    if (last.role !== "user") {
      return Response.json({ error: "The last message must be a question." }, { status: 400 });
    }

    const client = getClient();
    if (!client) {
      return Response.json(
        {
          error:
            "The AI tutor is not configured yet. Add GEMINI_API_KEY on the server and try again.",
        },
        { status: 503 }
      );
    }

    const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";

    // Build conversation contents for Gemini. The SDK accepts role 'user' | 'model'.
    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const result = await client.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.4,
        maxOutputTokens: 900,
      },
    });

    const text = (result.text || "").trim();
    if (!text) {
      return Response.json(
        { error: "The tutor did not return a response. Please try again." },
        { status: 502 }
      );
    }

    return Response.json({ reply: text });
  } catch (err) {
    // Avoid leaking provider/internal details.
    const message =
      err instanceof Error && /rate|quota|429/i.test(err.message)
        ? "The tutor is busy right now. Please wait a moment and try again."
        : "Something went wrong while getting a response. Please try again.";
    return Response.json({ error: message }, { status: 500 });
  }
}
