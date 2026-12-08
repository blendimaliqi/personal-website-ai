"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUp,
  Briefcase,
  FileText,
  Loader2,
  Mail,
  Sparkles,
} from "lucide-react";
import { cn } from "~/lib/utils";

interface QuickAction {
  label: string;
  prompt: string;
  icon: React.ComponentType<{ className?: string }>;
}

const QUICK_ACTIONS: QuickAction[] = [
  {
    label: "30-second recruiter summary",
    prompt:
      "Give me a concise 30-second recruiter summary of Blendi's background, strengths, and current work.",
    icon: FileText,
  },
  {
    label: "Direct contact info",
    prompt: "How can I contact Blendi?",
    icon: Mail,
  },
];

interface RainbowPromptInputProps {
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onQuickPrompt?: (prompt: string) => void;
  openJobFitTrigger?: number;
  loading?: boolean;
  subtle?: boolean;
  placeholder?: string;
  inputRef?: React.RefObject<HTMLInputElement>;
  className?: string;
}

export function RainbowPromptInput({
  id,
  value,
  onChange,
  onSubmit,
  onQuickPrompt,
  openJobFitTrigger = 0,
  loading = false,
  subtle = false,
  placeholder = "Ask anything about my work, stack, or experience...",
  inputRef,
  className,
}: RainbowPromptInputProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [jobFitMode, setJobFitMode] = useState(false);
  const [jobDescription, setJobDescription] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const canSend = !loading && value.trim() !== "";

  useEffect(() => {
    if (!menuOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
        setJobFitMode(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setJobFitMode(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!openJobFitTrigger) return;
    setMenuOpen(true);
    setJobFitMode(true);
  }, [openJobFitTrigger]);

  useEffect(() => {
    if (menuOpen && jobFitMode) {
      setTimeout(() => textareaRef.current?.focus({ preventScroll: true }), 0);
    }
  }, [menuOpen, jobFitMode]);

  function handleSelectAction(prompt: string) {
    setMenuOpen(false);
    setJobFitMode(false);
    onQuickPrompt?.(prompt);
  }

  function handleJobFitSubmit() {
    const trimmed = jobDescription.trim();
    if (!trimmed || loading) return;
    setMenuOpen(false);
    setJobFitMode(false);
    setJobDescription("");
    onQuickPrompt?.(
      `Evaluate Blendi's fit for this role (highlight strong matches, relevant roles, and any honest gaps):\n\n${trimmed}`,
    );
  }

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      {menuOpen && onQuickPrompt && (
        <div
          role="dialog"
          aria-label={jobFitMode ? "Check role fit" : "Quick AI actions"}
          className="absolute bottom-full right-0 z-30 mb-2.5 w-[min(calc(100vw-2.5rem),340px)] rounded-2xl border border-[var(--sk-rule)] bg-[var(--sk-sheet)] p-2.5 text-left shadow-xl"
        >
          {jobFitMode ? (
            <div className="space-y-2.5 p-1">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setJobFitMode(false)}
                  className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-xs text-[var(--sk-graphite)] transition-colors hover:text-[var(--sk-ink)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back</span>
                </button>
                <span className="sk-hand text-[15px] text-[var(--sk-accent)]">
                  check role fit
                </span>
              </div>

              <textarea
                ref={textareaRef}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                    e.preventDefault();
                    handleJobFitSubmit();
                  }
                }}
                rows={4}
                placeholder="Paste a FINN.no / career page link, or paste the job description text (EN or NO)..."
                className="w-full resize-none rounded-xl border border-dashed border-[var(--sk-rule)] bg-[var(--sk-paper)]/70 p-2.5 text-xs leading-relaxed text-[var(--sk-ink)] placeholder:text-[var(--sk-graphite)] focus:border-[var(--sk-accent)] focus:outline-none"
              />

              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-[var(--sk-graphite)]">
                  Honest matches &amp; gaps
                </span>
                <button
                  type="button"
                  disabled={!jobDescription.trim() || loading}
                  onClick={handleJobFitSubmit}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--sk-pill-bg)] px-3.5 py-1.5 text-xs font-medium text-[var(--sk-pill-fg)] transition-opacity hover:opacity-90 disabled:opacity-45"
                >
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>Check fit</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => setJobFitMode(true)}
                className="flex w-full items-start gap-2.5 rounded-xl border border-dashed border-[var(--sk-rule)] bg-[var(--sk-paper)]/70 px-3 py-2.5 text-left transition-colors hover:border-[var(--sk-accent)]/60 hover:bg-[var(--sk-paper)]"
              >
                <Briefcase
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--sk-accent)]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[var(--sk-ink)]">
                    Check role fit
                  </p>
                  <p className="text-[11px] text-[var(--sk-graphite)]">
                    Paste a FINN.no link or job ad text (EN or NO)
                  </p>
                </div>
              </button>

              <div className="my-1.5 border-t border-dashed border-[var(--sk-rule)]" />

              {QUICK_ACTIONS.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.label}
                    type="button"
                    onClick={() => handleSelectAction(action.prompt)}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs text-[var(--sk-ink)] transition-colors hover:bg-[var(--sk-paper)]"
                  >
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-[var(--sk-graphite)]"
                      aria-hidden="true"
                    />
                    <span>{action.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      <form
        onSubmit={onSubmit}
        data-loading={loading ? "true" : undefined}
        data-subtle={subtle ? "true" : undefined}
        className="sk-prompt-wrap w-full"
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
            placeholder={loading ? "Thinking..." : placeholder}
            autoComplete="off"
            className="w-full min-w-0 flex-1 bg-transparent text-[15px] text-[var(--sk-ink)] placeholder:text-[var(--sk-graphite)] focus:outline-none disabled:opacity-60 sm:text-base"
          />

          <div className="flex shrink-0 items-center gap-1.5">
            {onQuickPrompt && (
              <button
                type="button"
                disabled={loading}
                onClick={() => {
                  setMenuOpen((prev) => {
                    if (prev) setJobFitMode(false);
                    return !prev;
                  });
                }}
                aria-expanded={menuOpen}
                aria-label="Quick prompts and role fit check"
                title="Quick prompts & role fit check"
                className={cn(
                  "inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)] disabled:opacity-45",
                  menuOpen
                    ? "bg-[var(--sk-ink)]/10 text-[var(--sk-accent)]"
                    : "text-[var(--sk-graphite)] hover:bg-[var(--sk-ink)]/10 hover:text-[var(--sk-ink)]",
                )}
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </button>
            )}

            <button
              type="submit"
              disabled={!canSend}
              aria-label={loading ? "Generating answer" : "Send message"}
              className={cn(
                "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--sk-sheet)]",
                canSend
                  ? "border-transparent bg-[var(--sk-pill-bg)] text-[var(--sk-pill-fg)] shadow-sm hover:scale-105"
                  : loading
                    ? "border-[var(--sk-accent)]/40 bg-[var(--sk-accent)]/10 text-[var(--sk-accent)]"
                    : "border-[var(--sk-rule)] bg-[var(--sk-paper)]/60 text-[var(--sk-graphite)] opacity-75",
              )}
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
