"use client";

import React from "react";
import { ArrowUp, RotateCcw, Sparkles } from "lucide-react";
import { cn } from "~/lib/utils";

interface RainbowPromptInputProps {
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  loading?: boolean;
  placeholder?: string;
  inputRef?: React.RefObject<HTMLInputElement>;
  onReset?: () => void;
  showReset?: boolean;
  className?: string;
}

export function RainbowPromptInput({
  id,
  value,
  onChange,
  onSubmit,
  loading = false,
  placeholder = "Ask anything about my work, stack, or experience...",
  inputRef,
  onReset,
  showReset = false,
  className,
}: RainbowPromptInputProps) {
  const canSend = !loading && value.trim() !== "";

  return (
    <form
      onSubmit={onSubmit}
      className={cn("sk-prompt-wrap w-full", className)}
    >
      <div aria-hidden="true" className="sk-prompt-glow" />
      <div aria-hidden="true" className="sk-prompt-ring" />
      <div className="sk-prompt-inner flex min-h-[58px] items-center gap-2 py-2 pl-5 pr-2 sm:pl-6">
        <label htmlFor={id} className="sr-only">
          Ask a question about Blendi Maliqi
        </label>
        <input
          id={id}
          ref={inputRef}
          type="text"
          disabled={loading}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete="off"
          className="w-full min-w-0 flex-1 bg-transparent text-[15px] text-[var(--sk-ink)] placeholder:text-[var(--sk-graphite)] focus:outline-none disabled:opacity-60 sm:text-base"
        />

        <div className="flex shrink-0 items-center gap-1.5">
          {showReset && onReset && (
            <button
              type="button"
              onClick={onReset}
              title="Reset conversation"
              aria-label="Reset conversation"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--sk-graphite)] transition-colors hover:bg-[var(--sk-ink)]/10 hover:text-[var(--sk-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          <span
            aria-hidden="true"
            className="hidden h-9 w-9 items-center justify-center text-[var(--sk-graphite)]/70 sm:inline-flex"
            title="Powered by Blendi's CV AI"
          >
            <Sparkles className="h-4 w-4" />
          </span>

          <button
            type="submit"
            disabled={!canSend}
            aria-label="Send message"
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--sk-sheet)]",
              canSend
                ? "border-transparent bg-[var(--sk-pill-bg)] text-[var(--sk-pill-fg)] shadow-sm hover:scale-105"
                : "border-[var(--sk-rule)] bg-[var(--sk-paper)]/60 text-[var(--sk-graphite)] opacity-75",
            )}
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </form>
  );
}
