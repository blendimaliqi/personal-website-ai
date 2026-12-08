"use client";

import React from "react";
import { ArrowUp, Maximize2, Minimize2, RotateCcw } from "lucide-react";
import type { Message } from "~/lib/chat";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import Chat from "~/components/Chat";

interface DesktopChatProps {
  expandedChat: boolean;
  messages: Message[];
  message: string;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  resetChat: () => void;
  toggleChatSize: () => void;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleFormSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  sampleQuestions: string[];
  handleSampleQuestion: (question: string) => void;
  inputRef: React.RefObject<HTMLInputElement>;
}

export function DesktopChat({
  expandedChat,
  messages,
  message,
  loading,
  error,
  onRetry,
  resetChat,
  toggleChatSize,
  handleInputChange,
  handleFormSubmit,
  sampleQuestions,
  handleSampleQuestion,
  inputRef,
}: DesktopChatProps) {
  const canSend = !loading && message.trim() !== "";

  return (
    <div className="flex flex-col rounded-lg border border-border bg-card text-card-foreground">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="min-w-0">
          <h2 className="font-display text-sm font-semibold text-foreground">
            Ask about Blendi&apos;s work
          </h2>
          <p className="text-xs text-muted-foreground">
            AI assistant trained on his CV and projects
          </p>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={resetChat}
            disabled={messages.length === 0 && !error}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:pointer-events-none disabled:opacity-40"
            aria-label="Reset conversation"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={toggleChatSize}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            aria-label={
              expandedChat
                ? "Collapse assistant panel"
                : "Expand assistant panel"
            }
            aria-expanded={expandedChat}
          >
            {expandedChat ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        className={`flex flex-col overflow-hidden px-4 py-4 ${
          messages.length > 0
            ? expandedChat
              ? "h-[420px]"
              : "h-[300px]"
            : ""
        }`}
      >
        {messages.length === 0 ? (
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Ask a quick question about Blendi&apos;s experience at
              Multiconsult, Omegapoint, or Mastercard, or check which tools he
              uses across frontend, backend, and cloud.
            </p>
            <div className="flex flex-col gap-2">
              {sampleQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => handleSampleQuestion(question)}
                  className="min-h-[38px] w-full rounded-md border border-border bg-background px-3 py-2 text-left text-sm text-foreground transition-colors hover:border-primary/50 hover:bg-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <Chat messages={messages} embedded loading={loading} />
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="mx-4 mb-3 flex items-center justify-between gap-3 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-foreground"
        >
          <span>{error}</span>
          <button
            type="button"
            onClick={onRetry}
            className="min-h-[28px] shrink-0 rounded border border-border bg-background px-2.5 py-1 font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Retry
          </button>
        </div>
      )}

      <form onSubmit={handleFormSubmit} className="border-t border-border p-3">
        <label htmlFor="desktop-chat-input" className="sr-only">
          Ask a question about Blendi
        </label>
        <div className="flex items-center gap-2">
          <Input
            id="desktop-chat-input"
            ref={inputRef}
            disabled={loading}
            onChange={handleInputChange}
            value={message}
            placeholder="Ask about his work or stack..."
            className="h-10 flex-1 bg-background"
          />
          <Button
            type="submit"
            size="icon"
            variant={canSend ? "default" : "secondary"}
            disabled={!canSend}
            aria-label="Send message"
            className="h-10 w-10 shrink-0 disabled:opacity-70"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </form>
    </div>
  );
}
