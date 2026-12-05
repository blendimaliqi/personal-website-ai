export interface Message {
  role: "system" | "user" | "assistant";
  content: string;
}

export async function sendChatMessage(
  messageText: string,
  messages: Message[] = [],
): Promise<Response> {
  return fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: messageText,
      messages: messages,
    }),
  });
}

export async function processStreamResponse(
  response: Response,
  updateMessages: (updater: (prev: Message[]) => Message[]) => void,
): Promise<void> {
  if (!response.ok || !response.body) {
    throw new Error("Server error: " + response.statusText);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  // empty assistant message that will be updated
  updateMessages((prev) => [...prev, { role: "assistant", content: "" }]);

  const processEventBlock = (block: string) => {
    for (const line of block.split("\n")) {
      if (line.startsWith("data: ")) {
        const jsonData = line.slice(6);
        try {
          const parsedData = JSON.parse(jsonData) as Message;
          updateMessages((prev) => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1] = parsedData;
            return newMessages;
          });
        } catch (error) {
          console.error("Error parsing JSON:", error);
        }
      }
    }
  };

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
}
