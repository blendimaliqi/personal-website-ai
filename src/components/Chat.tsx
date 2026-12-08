"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Briefcase, Loader2 } from "lucide-react";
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

const ROLE_FIT_PROMPT_PREFIX =
  "Evaluate Blendi's fit for this role (highlight strong matches, relevant roles, and any honest gaps):";

interface ParsedRoleFitPrompt {
  url?: string;
  urlLabel?: string;
  excerpt?: string;
}

function parseRoleFitPrompt(content: string): ParsedRoleFitPrompt | null {
  if (!content.startsWith(ROLE_FIT_PROMPT_PREFIX)) return null;
  const payload = content.slice(ROLE_FIT_PROMPT_PREFIX.length).trim();
  if (!payload) return null;

  if (/^https?:\/\/\S+$/i.test(payload)) {
    try {
      const parsed = new URL(payload);
      const host = parsed.hostname.replace(/^www\./, "");
      const path = parsed.pathname === "/" ? "" : parsed.pathname;
      const label = `${host}${path}`.slice(0, 56);
      return {
        url: payload,
        urlLabel: label.length < `${host}${path}`.length ? `${label}…` : label,
      };
    } catch {
      return { url: payload, urlLabel: payload };
    }
  }

  return { excerpt: payload };
}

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
  const roleFitPrompt = isUser ? parseRoleFitPrompt(msg.content) : null;

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-md border border-[var(--sk-accent)]/25 bg-[var(--sk-accent)]/10 px-3.5 py-2.5 text-sm text-[var(--sk-ink)]">
          <p className="sk-hand mb-1 text-[13px] leading-none text-[var(--sk-accent)]">
            you
          </p>

          {roleFitPrompt ? (
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--sk-ink)]">
                <Briefcase
                  className="h-3.5 w-3.5 shrink-0 text-[var(--sk-accent)]"
                  aria-hidden="true"
                />
                <span>Role fit check</span>
              </div>
              {roleFitPrompt.url ? (
                <a
                  href={roleFitPrompt.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full items-center gap-1 break-all font-mono text-xs text-[var(--sk-graphite)] underline decoration-dashed underline-offset-4 transition-colors hover:text-[var(--sk-ink)]"
                >
                  <span className="truncate">{roleFitPrompt.urlLabel}</span>
                  <ArrowUpRight
                    className="h-3 w-3 shrink-0 opacity-75"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <p className="line-clamp-2 text-xs leading-relaxed text-[var(--sk-graphite)]">
                  {roleFitPrompt.excerpt}
                </p>
              )}
            </div>
          ) : (
            msg.content && (
              <ReactMarkdown
                components={MARKDOWN_COMPONENTS}
                className="prose prose-sm prose-slate max-w-none leading-relaxed text-[var(--sk-ink)] dark:prose-invert"
              >
                {msg.content}
              </ReactMarkdown>
            )
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-start">
      <div className="w-full px-0.5 text-sm text-[var(--sk-ink)]">
        <p className="sk-hand mb-1.5 text-[13.5px] leading-none text-[var(--sk-accent)]">
          blendi&apos;s assistant
        </p>

        {msg.content && (
          <ReactMarkdown
            components={MARKDOWN_COMPONENTS}
            className="prose prose-sm prose-slate max-w-none leading-relaxed dark:prose-invert"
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
            } inline-flex items-center gap-2 rounded-xl border border-dashed border-[var(--sk-rule)] bg-[var(--sk-paper)]/75 px-3 py-2 text-xs`}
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
  const contentRef = useRef<HTMLDivElement>(null);
  const isNearBottomRef = useRef(true);
  const [showScrollButton, setShowScrollButton] = useState(false);

  // Keep scroll-fade / "More below" button accurate when cards expand or panel resizes
  useEffect(() => {
    const container = chatContainerRef.current;
    const content = contentRef.current;
    if (!container || !content || typeof ResizeObserver === "undefined") return;

    const updateScrollIndicator = () => {
      const distanceFromBottom =
        container.scrollHeight - container.scrollTop - container.clientHeight;
      const nearBottom = distanceFromBottom <= NEAR_BOTTOM_THRESHOLD_PX;
      isNearBottomRef.current = nearBottom;
      setShowScrollButton(!nearBottom && messages.length > 0);
    };

    const observer = new ResizeObserver(updateScrollIndicator);
    observer.observe(container);
    observer.observe(content);
    return () => observer.disconnect();
  }, [messages.length]);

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
        className="sk-chat-scroll h-full overflow-y-auto overscroll-contain pb-2 pr-1.5"
        onScroll={handleScroll}
      >
        <div ref={contentRef} className="flex flex-col gap-5">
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
      </div>

      {/* Soft bottom fade signaling additional content below the fold */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-11 bg-gradient-to-t from-[var(--sk-sheet)] via-[var(--sk-sheet)]/80 to-transparent transition-opacity duration-200 ${
          showScrollButton ? "opacity-100" : "opacity-0"
        }`}
      />

      {showScrollButton && (
        <button
          type="button"
          onClick={scrollToBottom}
          className="absolute bottom-1.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full border border-[var(--sk-rule)] bg-[var(--sk-sheet)]/95 px-3 py-1 text-[11px] font-medium text-[var(--sk-ink)] shadow-md backdrop-blur-sm transition-colors hover:border-[var(--sk-ink)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
          aria-label="Scroll to latest message"
        >
          <ArrowDown className="h-3 w-3 text-[var(--sk-accent)]" aria-hidden="true" />
          <span>More below</span>
        </button>
      )}
    </div>
  );
}

export default Chat;
