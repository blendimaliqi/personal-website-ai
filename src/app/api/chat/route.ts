import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import {
  assistantTools,
  buildAssistantSystemPrompt,
  executeAssistantTool,
} from "~/lib/assistant-context";
import {
  MAX_HISTORY_ITEM_CHARS,
  MAX_HISTORY_MESSAGES,
  MAX_MESSAGE_CHARS,
  MAX_TOTAL_HISTORY_CHARS,
  checkRateLimit,
  evaluateMessageScope,
  getClientIp,
  getLocalizedRefusal,
  sanitizeText,
} from "~/lib/chat-guard";
import type { ChatStreamEvent } from "~/types/chat";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const MODEL_ID = "claude-haiku-5-5";
const MAX_TOOL_ROUNDS = 2;

const TOOL_STATUS_LABELS: Record<string, string> = {
  fetch_job_ad: "Reading job posting...",
  show_role_fit: "Building role-fit scorecard...",
  show_experience: "Loading work experience...",
  show_skills: "Organizing skills & stack...",
  show_contact_card: "Preparing contact card...",
};

interface IncomingMessage {
  role?: unknown;
  content?: unknown;
}

function wrapVisitorMessage(text: string): string {
  // Neutralize any closing delimiter inside untrusted visitor input
  const safeText = text.replace(/<\/?visitor_message>/gi, "");
  return `<visitor_message>\n${safeText}\n</visitor_message>`;
}

function buildConversationMessages(
  history: unknown,
  currentMessage: string,
): {
  messages: Anthropic.MessageParam[];
  previousUserMessage?: string;
} {
  const normalized: Array<{ role: "user" | "assistant"; content: string }> = [];

  if (Array.isArray(history)) {
    const recentHistory = (history as IncomingMessage[]).slice(
      -MAX_HISTORY_MESSAGES,
    );
    let totalChars = 0;

    for (const msg of recentHistory) {
      if (
        (msg?.role === "user" || msg?.role === "assistant") &&
        typeof msg.content === "string"
      ) {
        const cleaned = sanitizeText(msg.content).slice(
          0,
          MAX_HISTORY_ITEM_CHARS,
        );
        if (!cleaned) continue;
        if (totalChars + cleaned.length > MAX_TOTAL_HISTORY_CHARS) break;
        totalChars += cleaned.length;

        const role = msg.role;
        const prev = normalized[normalized.length - 1];

        if (prev && prev.role === role) {
          prev.content = `${prev.content}\n\n${cleaned}`;
        } else {
          normalized.push({ role, content: cleaned });
        }
      }
    }
  }

  // Anthropic Messages API requires conversations to start with a user turn
  while (normalized[0]?.role === "assistant") {
    normalized.shift();
  }

  const trimmedMessage = sanitizeText(currentMessage);

  // Capture the most recent prior user turn (excluding a duplicate of currentMessage)
  // so the scope classifier can recognize legitimate short follow-ups without ever
  // trusting client-supplied assistant turns.
  let previousUserMessage: string | undefined;
  for (let i = normalized.length - 1; i >= 0; i--) {
    const item = normalized[i];
    if (item?.role === "user" && item.content !== trimmedMessage) {
      previousUserMessage = item.content;
      break;
    }
  }

  const lastMsg = normalized[normalized.length - 1];
  if (
    !(lastMsg && lastMsg.role === "user" && lastMsg.content === trimmedMessage)
  ) {
    if (lastMsg && lastMsg.role === "user") {
      lastMsg.content = `${lastMsg.content}\n\n${trimmedMessage}`;
    } else {
      normalized.push({ role: "user", content: trimmedMessage });
    }
  }

  const apiMessages: Anthropic.MessageParam[] = normalized.map((item) => ({
    role: item.role,
    content:
      item.role === "user" ? wrapVisitorMessage(item.content) : item.content,
  }));

  return { messages: apiMessages, previousUserMessage };
}

function encodeSseEvent(
  encoder: TextEncoder,
  event: ChatStreamEvent,
): Uint8Array {
  return encoder.encode(`data: ${JSON.stringify(event)}\n\n`);
}

function createSingleTextSseResponse(text: string): Response {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(encodeSseEvent(encoder, { type: "delta", text }));
      controller.enqueue(encodeSseEvent(encoder, { type: "done" }));
      controller.close();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const clientIp = getClientIp(req.headers);
    const rateLimit = checkRateLimit(clientIp);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          error:
            "You're sending messages a bit too quickly. Please wait a moment and try again.",
        },
        {
          status: 429,
          headers: rateLimit.retryAfterSeconds
            ? { "Retry-After": String(rateLimit.retryAfterSeconds) }
            : undefined,
        },
      );
    }

    let body: { message?: unknown; messages?: unknown };
    try {
      body = (await req.json()) as { message?: unknown; messages?: unknown };
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 },
      );
    }

    const { message, messages = [] } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Invalid input: message must be a non-empty string." },
        { status: 400 },
      );
    }

    const sanitizedMessage = sanitizeText(message);
    if (!sanitizedMessage) {
      return NextResponse.json(
        { error: "Invalid input: message must be a non-empty string." },
        { status: 400 },
      );
    }

    if (sanitizedMessage.length > MAX_MESSAGE_CHARS) {
      return NextResponse.json(
        {
          error: `Message is too long (maximum ${MAX_MESSAGE_CHARS.toLocaleString()} characters).`,
        },
        { status: 400 },
      );
    }

    const { messages: workingMessages, previousUserMessage } =
      buildConversationMessages(messages, sanitizedMessage);

    // Fast pre-flight scope & prompt-injection gate before invoking the main
    // assistant or any tools.
    const scopeCheck = await evaluateMessageScope(
      anthropic,
      MODEL_ID,
      sanitizedMessage,
      previousUserMessage,
    );

    if (!scopeCheck.allowed) {
      return createSingleTextSseResponse(
        scopeCheck.refusal ?? getLocalizedRefusal("en"),
      );
    }

    const systemPrompt = buildAssistantSystemPrompt();

    const stream = new ReadableStream({
      async start(controller) {
        const encoder = new TextEncoder();
        let hasEmittedText = false;
        let emittedCharCount = 0;

        try {
          for (let round = 0; round <= MAX_TOOL_ROUNDS; round++) {
            let emittedInRound = false;

            const messageStream = anthropic.messages.stream({
              model: MODEL_ID,
              max_tokens: 2048,
              thinking: { type: "disabled" },
              system: [
                {
                  type: "text",
                  text: systemPrompt,
                  cache_control: { type: "ephemeral" },
                },
              ],
              tools: assistantTools,
              messages: workingMessages,
            });

            for await (const event of messageStream) {
              if (
                event.type === "content_block_start" &&
                event.content_block.type === "tool_use"
              ) {
                const label =
                  TOOL_STATUS_LABELS[event.content_block.name] ??
                  "Preparing details...";
                controller.enqueue(
                  encodeSseEvent(encoder, { type: "status", label }),
                );
              } else if (
                event.type === "content_block_delta" &&
                event.delta.type === "text_delta" &&
                event.delta.text
              ) {
                if (hasEmittedText && !emittedInRound) {
                  controller.enqueue(
                    encodeSseEvent(encoder, { type: "delta", text: "\n\n" }),
                  );
                }
                emittedInRound = true;
                hasEmittedText = true;
                emittedCharCount += event.delta.text.trim().length;
                controller.enqueue(
                  encodeSseEvent(encoder, {
                    type: "delta",
                    text: event.delta.text,
                  }),
                );
              }
            }

            const finalMessage = await messageStream.finalMessage();
            const toolUseBlocks = finalMessage.content.filter(
              (block): block is Anthropic.ToolUseBlock =>
                block.type === "tool_use",
            );

            if (
              finalMessage.stop_reason !== "tool_use" ||
              toolUseBlocks.length === 0 ||
              round === MAX_TOOL_ROUNDS
            ) {
              break;
            }

            const toolResults: Anthropic.ToolResultBlockParam[] = [];
            let hasDataToolCall = false;

            for (const toolUse of toolUseBlocks) {
              const { card, toolResult, isDataTool } =
                await executeAssistantTool(toolUse.name, toolUse.input);

              if (isDataTool) {
                hasDataToolCall = true;
              }

              if (card) {
                controller.enqueue(
                  encodeSseEvent(encoder, { type: "card", card }),
                );
              }

              toolResults.push({
                type: "tool_result",
                tool_use_id: toolUse.id,
                content: toolResult,
              });
            }

            // If only UI card tools were called and the model already streamed
            // a substantive text answer, finish immediately to avoid a second
            // Anthropic round-trip. Data tools (e.g. fetch_job_ad) always run
            // the follow-up turn so the model can read the fetched content.
            if (!hasDataToolCall && emittedCharCount >= 40) {
              break;
            }

            // Clear any accidental filler text (e.g. "Fetching the job ad now.")
            // emitted before a data-fetching tool so the final answer stays clean.
            if (hasDataToolCall && hasEmittedText) {
              controller.enqueue(
                encodeSseEvent(encoder, { type: "reset_text" }),
              );
              hasEmittedText = false;
              emittedCharCount = 0;
            }

            workingMessages.push(
              { role: "assistant", content: finalMessage.content },
              { role: "user", content: toolResults },
            );
          }

          controller.enqueue(encodeSseEvent(encoder, { type: "done" }));
          controller.close();
        } catch (streamError) {
          console.error("Error in Claude stream:", streamError);
          controller.error(streamError);
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Error in Claude chat route:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
