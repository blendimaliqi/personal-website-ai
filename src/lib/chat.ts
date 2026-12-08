import type { ChatCard, ChatStreamEvent, Message } from "~/types/chat";

export type { ChatCard, ChatStreamEvent, Message };

export async function sendChatMessage(
  messageText: string,
  messages: Message[] = [],
): Promise<Response> {
  const compactHistory = messages.map(({ role, content }) => ({
    role,
    content,
  }));

  return fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: messageText,
      messages: compactHistory,
    }),
  });
}

export class ChatApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ChatApiError";
    this.status = status;
  }
}

export async function processStreamResponse(
  response: Response,
  updateMessages: (updater: (prev: Message[]) => Message[]) => void,
): Promise<void> {
  if (!response.ok || !response.body) {
    let serverErrorMessage: string | null = null;
    try {
      const data = (await response.json()) as { error?: unknown };
      if (typeof data?.error === "string" && data.error.trim()) {
        serverErrorMessage = data.error.trim();
      }
    } catch {
      // Ignore JSON parse errors on non-JSON error bodies
    }
    throw new ChatApiError(
      serverErrorMessage ?? "Server error: " + response.statusText,
      response.status,
    );
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  // Batch incoming deltas per animation frame to avoid excessive React re-renders
  let pendingText = "";
  let pendingCards: ChatCard[] = [];
  let legacyReplacement: string | null = null;
  let pendingStatus: string | null | undefined = undefined;
  let rafId: number | null = null;

  const flush = () => {
    if (rafId !== null && typeof cancelAnimationFrame !== "undefined") {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    if (
      !pendingText &&
      pendingCards.length === 0 &&
      legacyReplacement === null &&
      pendingStatus === undefined
    ) {
      return;
    }

    const textToAppend = pendingText;
    const cardsToAppend = pendingCards;
    const fullReplacement = legacyReplacement;
    const statusUpdate = pendingStatus;
    pendingText = "";
    pendingCards = [];
    legacyReplacement = null;
    pendingStatus = undefined;

    updateMessages((prev) => {
      const last = prev[prev.length - 1];
      if (!last || last.role !== "assistant") return prev;
      const next = [...prev];
      next[next.length - 1] = {
        ...last,
        content:
          fullReplacement !== null
            ? fullReplacement
            : last.content + textToAppend,
        cards:
          cardsToAppend.length > 0
            ? [...(last.cards ?? []), ...cardsToAppend]
            : last.cards,
        status: statusUpdate !== undefined ? statusUpdate : last.status,
      };
      return next;
    });
  };

  const scheduleFlush = () => {
    if (typeof requestAnimationFrame === "undefined") {
      flush();
      return;
    }
    if (rafId === null) {
      rafId = requestAnimationFrame(() => {
        rafId = null;
        flush();
      });
    }
  };

  // Ensure an empty assistant message placeholder exists (may already be added optimistically on submit)
  updateMessages((prev) => {
    const last = prev[prev.length - 1];
    if (
      last &&
      last.role === "assistant" &&
      last.content === "" &&
      (!last.cards || last.cards.length === 0)
    ) {
      return prev;
    }
    return [...prev, { role: "assistant", content: "", cards: [] }];
  });

  const queueEvent = (parsed: ChatStreamEvent | Message) => {
    if ("type" in parsed) {
      if (parsed.type === "delta" && parsed.text) {
        pendingText += parsed.text;
        pendingStatus = null;
        scheduleFlush();
      } else if (parsed.type === "reset_text") {
        pendingText = "";
        legacyReplacement = "";
        flush();
      } else if (parsed.type === "status") {
        pendingStatus = parsed.label;
        flush();
      } else if (parsed.type === "card" && parsed.card) {
        pendingCards.push(parsed.card);
        pendingStatus = null;
        flush();
      } else if (parsed.type === "done") {
        pendingStatus = null;
        flush();
      }
      return;
    }

    // Legacy fallback if full message objects are ever returned
    if ("content" in parsed && typeof parsed.content === "string") {
      legacyReplacement = parsed.content;
      scheduleFlush();
    }
  };

  const processEventBlock = (block: string) => {
    for (const line of block.split("\n")) {
      if (line.startsWith("data: ")) {
        const jsonData = line.slice(6);
        try {
          const parsedData = JSON.parse(jsonData) as ChatStreamEvent | Message;
          queueEvent(parsedData);
        } catch (error) {
          console.error("Error parsing JSON:", error);
        }
      }
    }
  };

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const events = buffer.split("\n\n");
      buffer = events.pop() ?? "";

      for (const event of events) {
        processEventBlock(event);
      }
    }

    buffer += decoder.decode();
    if (buffer.trim()) {
      processEventBlock(buffer);
    }
  } finally {
    pendingStatus = null;
    flush();
  }
}
