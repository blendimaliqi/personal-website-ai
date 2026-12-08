"use client";

import React from "react";
import { ArrowUp, RotateCcw } from "lucide-react";
import type { Message } from "~/lib/chat";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";
import Chat from "~/components/Chat";

interface MobileChatOverlayProps {
  isVisible: boolean;
  messages: Message[];
  message: string;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  resetChat: () => void;
  toggleMobileChat: (value?: boolean) => void;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleFormSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  sampleQuestions: string[];
  handleSampleQuestion: (question: string) => void;
  inputRef: React.RefObject<HTMLInputElement>;
}

export function MobileChatOverlay({
  isVisible,
  messages,
  message,
  loading,
  error,
  onRetry,
  resetChat,
  toggleMobileChat,
  handleInputChange,
  handleFormSubmit,
  sampleQuestions,
  handleSampleQuestion,
  inputRef,
}: MobileChatOverlayProps) {
  return (
    <Dialog open={isVisible} onOpenChange={(open) => toggleMobileChat(open)}>
      <DialogContent className="flex h-[85dvh] max-w-md flex-col gap-0 overflow-hidden p-0">
        <DialogHeader className="border-b border-border px-4 py-3 pr-14 text-left">
          <div className="flex items-center justify-between gap-2">
            <div>
              <DialogTitle className="font-display text-base font-semibold">
                Ask about Blendi&apos;s work
              </DialogTitle>
              <DialogDescription className="text-xs">
                AI assistant trained on his CV and projects
              </DialogDescription>
            </div>
            <button
              type="button"
              onClick={resetChat}
              disabled={messages.length === 0 && !error}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
              aria-label="Reset conversation"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </DialogHeader>

        <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-4 py-4">
          {messages.length === 0 ? (
            <div className="flex flex-1 flex-col justify-between gap-4">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Ask about Blendi&apos;s roles at Multiconsult, Omegapoint, or
                Mastercard, or the technologies he works with.
              </p>
              <div className="flex flex-col gap-2">
                {sampleQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => handleSampleQuestion(question)}
                    className="min-h-[44px] w-full rounded-md border border-border bg-card px-3 py-2.5 text-left text-sm text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
              className="min-h-[32px] shrink-0 rounded border border-border bg-background px-2.5 py-1 font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Retry
            </button>
          </div>
        )}

        <form
          onSubmit={handleFormSubmit}
          className="border-t border-border p-3"
        >
          <label htmlFor="mobile-chat-input" className="sr-only">
            Ask a question about Blendi
          </label>
          <div className="flex items-center gap-2">
            <Input
              id="mobile-chat-input"
              ref={inputRef}
              disabled={loading}
              onChange={handleInputChange}
              value={message}
              placeholder="Ask about his work or stack..."
              className="h-11 flex-1 bg-background text-base"
            />
            <Button
              type="submit"
              size="icon"
              variant={!loading && message.trim() !== "" ? "default" : "secondary"}
              disabled={loading || message.trim() === ""}
              aria-label="Send message"
              className="h-11 w-11 shrink-0 disabled:opacity-70"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
