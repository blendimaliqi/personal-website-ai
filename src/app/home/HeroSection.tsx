"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import type { Message } from "~/lib/chat";
import { useChatInterface } from "~/hooks/useChatInterface";
import Chat from "~/components/Chat";
import { RainbowPromptInput } from "~/components/sketch/RainbowPromptInput";
import { SketchBox } from "~/components/sketch/SketchBox";
import {
  HeroChalkDoodles,
  SketchArrow,
} from "~/components/sketch/SketchDecorations";
import { Briefcase, Maximize2, Minimize2, RotateCcw } from "lucide-react";

interface HeroSectionProps {
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  loading: boolean;
  message: string;
  setMessage: React.Dispatch<React.SetStateAction<string>>;
  error: string | null;
  onRetry: () => void;
  onClearError: () => void;
  handleSendMessage: (customMessage?: string) => Promise<void>;
  openJobFitTrigger?: number;
  onOpenJobFit?: () => void;
  showMobileChat?: boolean;
  setShowMobileChat?: (isVisible: boolean) => void;
}

const sampleQuestions = [
  "What is Blendi working on at Multiconsult?",
  "How did he integrate AI at Multiconsult?",
  "What technologies does he use day to day?",
];

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function HeroSection({
  messages,
  setMessages,
  loading,
  message,
  setMessage,
  error,
  onRetry,
  onClearError,
  handleSendMessage,
  openJobFitTrigger = 0,
  onOpenJobFit,
  showMobileChat = false,
  setShowMobileChat,
}: HeroSectionProps) {
  const {
    resetChat,
    handleSampleQuestion,
    handleInputChange,
    handleFormSubmit,
    inputRef,
  } = useChatInterface({
    messages,
    setMessages,
    message,
    setMessage,
    handleSendMessage,
    onClearError,
    showMobileChat,
    setShowMobileChat,
  });

  const [isExpanded, setIsExpanded] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [localJobFitTrigger, setLocalJobFitTrigger] = useState(0);

  const effectiveJobFitTrigger = openJobFitTrigger + localJobFitTrigger;

  function triggerJobFit() {
    if (onOpenJobFit) {
      onOpenJobFit();
    } else {
      setLocalJobFitTrigger((n) => n + 1);
    }
  }

  const hasConversation = messages.length > 0 || Boolean(error);
  const showConversation = hasConversation && !isResetting;

  function handleResetChat() {
    if (isResetting || !hasConversation) return;
    setIsResetting(true);
  }

  function handleConversationExitComplete() {
    if (!isResetting) return;
    setIsExpanded(false);
    resetChat();
    setIsResetting(false);
    setTimeout(() => {
      inputRef.current?.focus({ preventScroll: true });
    }, 0);
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="hero-heading"
        className="relative w-full overflow-hidden px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-12"
      >
        {/* Floating colored chalk engineering doodles around the margins */}
        <HeroChalkDoodles />

        <div
          className={`relative z-10 mx-auto flex flex-col items-center text-center transition-[max-width] duration-300 [transition-timing-function:var(--ease-out)] ${
            isExpanded && !isResetting ? "max-w-[880px]" : "max-w-[760px]"
          }`}
        >
        {/* Circular hand-drawn window portrait (Sketchd hero window motif) */}
        <div className="relative mb-7">
          <div className="relative h-32 w-32 sm:h-40 sm:w-40">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-[var(--sk-sheet)] p-1.5">
              <div className="relative h-full w-full overflow-hidden rounded-full">
                <Image
                  fill
                  src="/blendi.jpg"
                  alt="Portrait of Blendi Maliqi"
                  className="object-cover"
                  style={{ objectPosition: "15% center" }}
                  sizes="160px"
                  priority
                />
              </div>
            </div>

            {/* Double hand-drawn circular sketch ring */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 180"
              fill="none"
              className="pointer-events-none absolute -inset-2 h-[calc(100%+16px)] w-[calc(100%+16px)] overflow-visible"
            >
              <path
                d="M 92 6 C 141 7, 174 44, 173 91 C 172 139, 136 174, 88 173 C 40 172, 6 135, 7 88 C 8 40, 44 6, 92 6 Z"
                stroke="var(--sk-stroke)"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <path
                d="M 88 11 C 135 9, 170 46, 169 93 C 168 136, 133 170, 90 169 C 44 168, 11 132, 12 87 C 13 43, 47 12, 88 11 Z"
                stroke="var(--sk-stroke)"
                strokeWidth="0.9"
                strokeDasharray="6 5"
                opacity="0.5"
              />
            </svg>
          </div>

          {/* Handwritten location margin note */}
          <div className="pointer-events-none absolute -right-28 top-6 hidden items-center gap-1 sm:flex">
            <SketchArrow
              direction="down-left"
              className="h-5 w-7 -scale-y-100 text-[var(--sk-accent)]"
            />
            <span className="sk-hand -rotate-3 whitespace-nowrap text-[17px] leading-none text-[var(--sk-accent)]">
              Oslo, Norway
            </span>
          </div>
        </div>

        {/* Editorial serif H1 */}
        <h1
          id="hero-heading"
          className="sk-serif text-[clamp(40px,5.4vw,60px)] leading-[1.05] text-[var(--sk-ink)]"
        >
          Blendi Maliqi
        </h1>

        <p className="mt-4 max-w-[34em] text-[15.5px] leading-[1.6] text-[var(--sk-graphite)] sm:text-[17px]">
          Fullstack developer building React, .NET, Azure, and AI applications
          at <span className="text-[var(--sk-ink)]">Multiconsult</span>,
          working with modern, evolving workflows. Ask the assistant below
          anything about my work or experience.
        </p>

        {/* Live AI Conversation Box (expands & collapses smoothly) */}
        <AnimatePresence
          initial={false}
          onExitComplete={handleConversationExitComplete}
        >
          {showConversation && (
            <motion.div
              key="hero-conversation-box"
              initial={{ height: 0, opacity: 0, y: 12, scale: 0.975 }}
              animate={{
                height: "auto",
                opacity: 1,
                y: 0,
                scale: 1,
                transition: {
                  height: { duration: 0.4, ease: SMOOTH_EASE },
                  opacity: { duration: 0.28, ease: "easeOut", delay: 0.04 },
                  y: { duration: 0.4, ease: SMOOTH_EASE },
                  scale: { duration: 0.4, ease: SMOOTH_EASE },
                },
              }}
              exit={{
                height: 0,
                opacity: 0,
                y: -10,
                scale: 0.975,
                transition: {
                  height: { duration: 0.38, ease: SMOOTH_EASE },
                  opacity: { duration: 0.22, ease: "easeIn" },
                  y: { duration: 0.34, ease: SMOOTH_EASE },
                  scale: { duration: 0.34, ease: SMOOTH_EASE },
                },
              }}
              className={`w-full overflow-hidden transition-[max-width] duration-300 [transition-timing-function:var(--ease-out)] ${
                isExpanded ? "max-w-[872px]" : "max-w-[692px]"
              }`}
            >
              {/* Inner padding prevents shadow-xl & SVG border clipping during height animation */}
              <div className="px-4 pb-3.5 pt-7">
                <SketchBox variant={0} className="w-full text-left shadow-xl">
                  <div className="flex items-center justify-between border-b border-dashed border-[var(--sk-rule)] px-5 py-3">
                    <div className="flex items-center gap-2">
                      <span className="sk-organic-dot bg-[var(--sk-teal)]" />
                      <span className="sk-hand text-[16px] text-[var(--sk-ink)]">
                        Ask Blendi&apos;s assistant
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setIsExpanded((prev) => !prev)}
                        aria-expanded={isExpanded}
                        aria-label={isExpanded ? "Collapse chat" : "Expand chat"}
                        title={isExpanded ? "Collapse chat" : "Expand chat"}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--sk-graphite)] transition-colors hover:bg-[var(--sk-ink)]/10 hover:text-[var(--sk-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
                      >
                        {isExpanded ? (
                          <Minimize2
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <Maximize2
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                      <motion.button
                        type="button"
                        onClick={handleResetChat}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        aria-label="Clear conversation"
                        title="Clear conversation"
                        className="group/reset inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--sk-graphite)] transition-colors hover:bg-[var(--sk-ink)]/10 hover:text-[var(--sk-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
                      >
                        <motion.span
                          animate={{ rotate: isResetting ? -360 : 0 }}
                          transition={{ duration: 0.36, ease: SMOOTH_EASE }}
                          className="inline-flex items-center justify-center"
                        >
                          <RotateCcw
                            className="h-3.5 w-3.5 transition-transform duration-300 [transition-timing-function:var(--ease-out)] group-hover/reset:-rotate-45"
                            aria-hidden="true"
                          />
                        </motion.span>
                      </motion.button>
                    </div>
                  </div>

                  <div
                    className={`px-4 py-4 transition-[height] duration-300 [transition-timing-function:var(--ease-out)] sm:px-5 ${
                      isExpanded
                        ? "h-[min(68vh,620px)]"
                        : "h-[310px] sm:h-[340px]"
                    }`}
                  >
                    <Chat messages={messages} embedded loading={loading} />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="mx-4 mb-4 flex items-center justify-between gap-3 rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs text-[var(--sk-ink)]"
                    >
                      <span>{error}</span>
                      <button
                        type="button"
                        onClick={onRetry}
                        className="shrink-0 rounded-full border border-[var(--sk-rule)] bg-[var(--sk-sheet)] px-3 py-1 font-medium text-[var(--sk-ink)] transition-colors hover:border-[var(--sk-ink)]/40"
                      >
                        Retry
                      </button>
                    </div>
                  )}
                </SketchBox>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Signature Sketchd Rainbow-Aura Prompt Pill */}
        <div
          className={`w-full transition-[max-width,margin,padding] duration-300 [transition-timing-function:var(--ease-out)] ${
            showConversation
              ? isExpanded && !isResetting
                ? "mt-0 max-w-[872px] px-4"
                : "mt-0 max-w-[692px] px-4"
              : "mt-7 max-w-[640px]"
          }`}
        >
          <RainbowPromptInput
            id="hero-ai-prompt"
            value={message}
            onChange={handleInputChange}
            onSubmit={handleFormSubmit}
            onQuickPrompt={handleSampleQuestion}
            openJobFitTrigger={effectiveJobFitTrigger}
            loading={loading || isResetting}
            subtle={showConversation}
            inputRef={inputRef}
            placeholder="Ask about my experience, stack, Multiconsult, Mastercard..."
          />
        </div>

        {/* Quick starter prompts */}
        <AnimatePresence initial={false}>
          {!hasConversation && (
            <motion.div
              key="hero-starter-prompts"
              initial={{ height: 0, opacity: 0 }}
              animate={{
                height: "auto",
                opacity: 1,
                transition: {
                  height: { duration: 0.3, ease: SMOOTH_EASE },
                  opacity: { duration: 0.25, ease: "easeOut", delay: 0.04 },
                },
              }}
              exit={{
                height: 0,
                opacity: 0,
                transition: {
                  height: { duration: 0.22, ease: SMOOTH_EASE },
                  opacity: { duration: 0.16, ease: "easeIn" },
                },
              }}
              className="mx-auto w-full max-w-[640px] overflow-hidden"
            >
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 pb-1">
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      duration: 0.28,
                      ease: SMOOTH_EASE,
                    },
                  }}
                  exit={{
                    opacity: 0,
                    y: -4,
                    transition: { duration: 0.14 },
                  }}
                  onClick={triggerJobFit}
                  className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[var(--sk-accent)]/55 bg-[var(--sk-accent)]/10 px-3.5 py-1.5 text-[13px] font-medium text-[var(--sk-accent)] transition-all hover:border-[var(--sk-accent)] hover:bg-[var(--sk-accent)]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
                >
                  <Briefcase className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Check role fit</span>
                </motion.button>
                {sampleQuestions.map((question, idx) => (
                  <motion.button
                    key={question}
                    type="button"
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: {
                        duration: 0.28,
                        delay: (idx + 1) * 0.045,
                        ease: SMOOTH_EASE,
                      },
                    }}
                    exit={{
                      opacity: 0,
                      y: -4,
                      transition: { duration: 0.14 },
                    }}
                    onClick={() => handleSampleQuestion(question)}
                    className="rounded-full border border-[var(--sk-rule)] bg-[var(--sk-sheet)]/75 px-3.5 py-1.5 text-[13px] text-[var(--sk-graphite)] transition-all hover:border-[var(--sk-ink)]/40 hover:bg-[var(--sk-sheet)] hover:text-[var(--sk-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
                  >
                    {question}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Handwritten blue pointer note to the deep-night craft stage below */}
        <a
          href="#craft-stage"
          className="group mt-9 inline-flex items-center gap-2 text-[var(--sk-accent)] transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
        >
          <span className="sk-hand -rotate-2 text-[20px] leading-none">
            look through the sketchbook
          </span>
          <SketchArrow
            direction="down-right"
            className="mt-2 h-6 w-8 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
          />
        </a>
        </div>
      </section>
    </MotionConfig>
  );
}
