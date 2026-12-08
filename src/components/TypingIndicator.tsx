"use client";

import React, { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

const QUIRKY_PHRASES = [
  "Cooking up an answer...",
  "Flipping through Blendi's notes...",
  "Brewing something good...",
  "Skimming the CV...",
  "Connecting the dots...",
  "Rummaging through the sketchbook...",
  "Warming up the brain cells...",
  "Dusting off the portfolio...",
  "Consulting the career archives...",
  "Untangling the tech stack...",
  "Gathering the highlights...",
  "Polishing the details...",
  "Brewing a fresh summary...",
  "Checking the receipts...",
  "Assembling the good stuff...",
  "Thinking out loud...",
  "Piecing it all together...",
  "Scouting the right details...",
];

let lastInitialIndex = -1;

function createShuffledPhraseQueue(): string[] {
  const indices = QUIRKY_PHRASES.map((_, idx) => idx);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = indices[i]!;
    indices[i] = indices[j]!;
    indices[j] = tmp;
  }

  // Avoid starting two consecutive prompts on the exact same phrase
  if (indices.length > 1 && indices[0] === lastInitialIndex) {
    const swapIdx = 1 + Math.floor(Math.random() * (indices.length - 1));
    const tmp = indices[0]!;
    indices[0] = indices[swapIdx]!;
    indices[swapIdx] = tmp;
  }

  lastInitialIndex = indices[0] ?? 0;
  return indices.map((idx) => QUIRKY_PHRASES[idx]!);
}

interface TypingIndicatorProps {
  compact?: boolean;
}

function TypingIndicator({ compact = false }: TypingIndicatorProps) {
  const [queue] = useState<string[]>(() => createShuffledPhraseQueue());
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % queue.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [queue.length]);

  const currentPhrase = queue[step] ?? QUIRKY_PHRASES[0]!;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2 ${compact ? "py-0.5" : "py-1"}`}
    >
      <Sparkles
        aria-hidden="true"
        className="sk-think-spark h-3.5 w-3.5 shrink-0 text-[var(--sk-accent)]"
      />
      <span
        key={currentPhrase}
        className="sk-text-shimmer sk-phrase-enter text-[13.5px] font-medium tracking-[-0.005em]"
      >
        {currentPhrase}
      </span>
    </div>
  );
}

export default TypingIndicator;
