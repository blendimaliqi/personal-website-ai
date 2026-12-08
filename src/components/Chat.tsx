"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowDown, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import type { Message } from "~/lib/chat";
import { ChatCards } from "./ChatCards";
import TypingIndicator from "./TypingIndicator";

interface ChatProps {
  messages: Message[];
  embedded?: boolean;
  loading?: boolean;
}

const NEAR_BOTTOM_THRESHOLD_PX = 72;

const MARKDOWN_COMPONENTS: Components = {
  a: ({ href, children }) => (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="font-medium text-[var(--sk-accent)] underline decoration-dashed underline-offset-4 hover:opacity-85"
    >
      {children}
    </a>
  ),
};

interface ChatBubbleProps {
  msg: Message;
  showTyping: boolean;
  activeStatus: string | null;
}

const ChatBubble = React.memo(function ChatBubble({
  msg,
  showTyping,
  activeStatus,
}: ChatBubbleProps) {
  const isUser = msg.role === "user";
  const hasCards = Boolean(msg.cards && msg.cards.length > 0);

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`${
          hasCards ? "w-full max-w-[94%]" : "max-w-[88%]"
        } rounded-2xl px-4 py-3 text-sm ${
          isUser
            ? "bg-[var(--sk-pill-bg)] text-[var(--sk-pill-fg)]"
            : "border border-[var(--sk-rule)] bg-[var(--sk-paper)]/80 text-[var(--sk-ink)]"
        }`}
      >
        <p
          className={`sk-hand mb-1 text-[13px] leading-none ${
            isUser ? "text-[var(--sk-pill-fg)]/70" : "text-[var(--sk-accent)]"
          }`}
        >
          {isUser ? "you" : "blendi's assistant"}
        </p>

        {msg.content && (
          <ReactMarkdown
            components={MARKDOWN_COMPONENTS}
            className={`prose prose-sm max-w-none leading-relaxed ${
              isUser
                ? "prose-invert text-[var(--sk-pill-fg)] dark:prose-slate dark:text-[var(--sk-pill-fg)]"
                : "prose-slate dark:prose-invert"
            }`}
          >
            {msg.content}
          </ReactMarkdown>
        )}

        {hasCards && msg.cards && <ChatCards cards={msg.cards} />}

        {activeStatus ? (
          <div
            role="status"
            aria-live="polite"
            className={`${
              msg.content || hasCards ? "mt-2.5" : "mt-1"
            } inline-flex items-center gap-2 rounded-xl border border-dashed border-[var(--sk-rule)] bg-[var(--sk-sheet)] px-3 py-2 text-xs`}
          >
            <Loader2
              className="h-3.5 w-3.5 shrink-0 animate-spin text-[var(--sk-accent)]"
              aria-hidden="true"
            />
            <span className="sk-text-shimmer font-medium">{activeStatus}</span>
          </div>
        ) : (
          showTyping && (
            <div className={hasCards ? "mt-2" : "mt-0.5"}>
              <TypingIndicator compact={hasCards} />
            </div>
          )
        )}
      </div>
    </div>
  );
});

function Chat({ messages, embedded = false, loading = false }: ChatProps) {
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const isNearBottomRef = useRef(true);
  const [showScrollButton, setShowScrollButton] = useState(false);

  // Always snap to bottom when a new message turn is added
  useEffect(() => {
    const container = chatContainerRef.current;
    if (!container) return;
    isNearBottomRef.current = true;
    container.scrollTop = container.scrollHeight;
    setShowScrollButton(false);
  }, [messages.length]);

  // Follow streamed deltas, status pills & cards inside the chat box without
  // hijacking page scroll or fighting the user if they scroll up to read
  const lastMessage = messages[messages.length - 1];
  const lastContentLength = lastMessage?.content.length ?? 0;
  const lastCardsCount = lastMessage?.cards?.length ?? 0;
  const lastStatus = lastMessage?.status ?? null;

  useEffect(() => {
    const container = chatContainerRef.current;
    if (!container) return;
    if (isNearBottomRef.current) {
      container.scrollTop = container.scrollHeight;
    } else {
      const distanceFromBottom =
        container.scrollHeight - container.scrollTop - container.clientHeight;
      setShowScrollButton(distanceFromBottom > NEAR_BOTTOM_THRESHOLD_PX);
    }
  }, [lastContentLength, lastCardsCount, lastStatus, loading]);

  function handleScroll() {
    const container = chatContainerRef.current;
    if (!container) return;
    const distanceFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;
    const nearBottom = distanceFromBottom <= NEAR_BOTTOM_THRESHOLD_PX;
    isNearBottomRef.current = nearBottom;
    setShowScrollButton(!nearBottom && messages.length > 0);
  }

  function scrollToBottom() {
    const container = chatContainerRef.current;
    if (!container) return;
    isNearBottomRef.current = true;
    setShowScrollButton(false);
    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }

  return (
    <div
      className={`relative ${embedded ? "h-full min-h-0" : "h-[calc(100vh-400px)] md:h-[500px]"}`}
    >
      <div
        ref={chatContainerRef}
        aria-live="polite"
        className="flex h-full flex-col gap-4 overflow-y-auto overscroll-contain pr-1"
        onScroll={handleScroll}
      >
        {messages.map((msg, index) => {
          const isUser = msg.role === "user";
          const hasCards = Boolean(msg.cards && msg.cards.length > 0);
          const isLast = index === messages.length - 1;
          const activeStatus = !isUser && isLast && loading ? (msg.status ?? null) : null;
          const showTyping =
            !isUser && !msg.content && (!hasCards || (isLast && loading));

          return (
            <ChatBubble
              key={`${msg.role}-${index}`}
              msg={msg}
              showTyping={showTyping}
              activeStatus={activeStatus}
            />
          );
        })}

        {loading && lastMessage?.role === "user" && (
          <ChatBubble
            msg={{ role: "assistant", content: "", cards: [] }}
            showTyping
            activeStatus={null}
          />
        )}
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
