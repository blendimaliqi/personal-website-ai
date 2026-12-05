"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import ReactMarkdown from "react-markdown";
import type { Message } from "~/lib/chat";
import TypingIndicator from "./TypingIndicator";

interface ChatProps {
  messages: Message[];
  embedded?: boolean;
}

function Chat({ messages, embedded = false }: ChatProps) {
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const lastMessageRef = useRef<HTMLDivElement>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "auto",
      });
    }
  }, [messages.length]);

  useEffect(() => {
    if (messages.length > 0 && lastMessageRef.current) {
      lastMessageRef.current.scrollIntoView({
        behavior: "auto",
        block: "end",
      });
    }
  }, [messages]);

  function handleScroll() {
    if (chatContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } =
        chatContainerRef.current;
      const isScrolledUp = scrollHeight - scrollTop - clientHeight > 80;
      setShowScrollButton(isScrolledUp && messages.length > 0);
    }
  }

  function scrollToBottom() {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }

  return (
    <div
      className={`relative ${embedded ? "h-full min-h-0" : "h-[calc(100vh-400px)] md:h-[500px]"}`}
    >
      <div
        ref={chatContainerRef}
        aria-live="polite"
        className="flex h-full flex-col gap-4 overflow-y-auto pr-1"
        onScroll={handleScroll}
      >
        {messages.map((msg, index) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={`${msg.role}-${index}`}
              ref={index === messages.length - 1 ? lastMessageRef : undefined}
              className={`flex ${isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm ${
                  isUser
                    ? "bg-[var(--sk-pill-bg)] text-[var(--sk-pill-fg)]"
                    : "border border-[var(--sk-rule)] bg-[var(--sk-paper)]/80 text-[var(--sk-ink)]"
                }`}
              >
                <p
                  className={`sk-hand mb-1 text-[13px] leading-none ${
                    isUser
                      ? "text-[var(--sk-pill-fg)]/70"
                      : "text-[var(--sk-accent)]"
                  }`}
                >
                  {isUser ? "you" : "blendi's assistant"}
                </p>
                {msg.content ? (
                  <ReactMarkdown
                    className={`prose prose-sm max-w-none leading-relaxed ${
                      isUser
                        ? "prose-invert text-[var(--sk-pill-fg)] dark:prose-slate dark:text-[var(--sk-pill-fg)]"
                        : "prose-slate dark:prose-invert"
                    }`}
                  >
                    {msg.content}
                  </ReactMarkdown>
                ) : (
                  !isUser && <TypingIndicator />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showScrollButton && (
        <button
          type="button"
          onClick={scrollToBottom}
          className="absolute bottom-2 right-2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--sk-rule)] bg-[var(--sk-sheet)] text-[var(--sk-ink)] shadow-sm transition-colors hover:border-[var(--sk-ink)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
          aria-label="Scroll to latest message"
        >
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default Chat;
