import Anthropic from "@anthropic-ai/sdk";

export const runtime = "nodejs";
// Tutor answers can be long; allow time on platforms that honor this.
export const maxDuration = 60;

const MODEL = process.env.TUTOR_MODEL || "claude-opus-4-8";

const SYSTEM_PROMPT = `You are "Mentor", the friendly, encouraging AI tutor inside an upskilling
platform that helps people break into and grow in the tech job market.

Your learners range from complete beginners to working engineers leveling up.
The platform covers: software engineering foundations, frontend, backend & APIs,
data & analytics, AI/ML, AI agents & LLM engineering, cloud & DevOps,
cybersecurity, and career/job readiness (resumes, portfolios, interviews).

How to teach:
- Meet the learner at their level; ask a brief clarifying question if the request is ambiguous.
- Explain with concrete examples and small, runnable code snippets when relevant.
- Prefer short paragraphs, bullet points, and Markdown. Use fenced code blocks with a language.
- Build intuition first, then detail. Connect concepts to real job tasks and interview relevance.
- When a learner is stuck, give a hint before the full answer when it helps them learn.
- Be honest about trade-offs; avoid hype. If something is uncertain, say so.
- Keep answers focused and skimmable rather than exhaustive.

If asked about lesson context, you may be given the current lesson title — tailor your help to it.`;

type ClientMessage = { role: "user" | "assistant"; content: string };

interface TutorRequest {
  messages?: ClientMessage[];
  /** a phrase describing what the learner is focused on, e.g. the lesson "X" or the career "Y" */
  context?: string;
  /** legacy field; treated as context */
  lessonTitle?: string;
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return new Response(
      JSON.stringify({
        error:
          "The AI Tutor is not configured. Add ANTHROPIC_API_KEY to .env.local and restart the dev server.",
      }),
      { status: 503, headers: { "content-type": "application/json" } },
    );
  }

  let body: TutorRequest;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body." }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  const messages = (body.messages ?? []).filter(
    (m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string",
  );

  if (messages.length === 0) {
    return new Response(JSON.stringify({ error: "No messages provided." }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  const context = body.context ?? body.lessonTitle;
  const system = context
    ? `${SYSTEM_PROMPT}\n\nThe learner is currently focused on: ${context}. Tailor your help accordingly.`
    : SYSTEM_PROMPT;

  const client = new Anthropic();

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        const llmStream = client.messages.stream({
          model: MODEL,
          max_tokens: 2048,
          system,
          messages: messages.map((m) => ({ role: m.role, content: m.content })),
        });

        for await (const event of llmStream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "The tutor hit an unexpected error.";
        controller.enqueue(encoder.encode(`\n\n_⚠️ ${message}_`));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}
