"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, Check, Copy } from "lucide-react";

interface ClosingCTAProps {
  onCheckRoleFit?: () => void;
}

export default function ClosingCTA({ onCheckRoleFit }: ClosingCTAProps) {
  const [copied, setCopied] = useState(false);

  function copyEmail() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText("blendi.maliqi93@gmail.com");
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section
      aria-labelledby="closing-cta-heading"
      className="mx-auto flex w-full max-w-[760px] flex-col items-center px-5 pt-6 text-center sm:px-8"
    >
      {/* Tiny chalk dot accent like Sketchd closing section */}
      <span
        aria-hidden="true"
        className="sk-organic-dot mb-5 h-2 w-2 bg-[var(--sk-graphite)]/70"
      />

      <h2
        id="closing-cta-heading"
        className="sk-serif text-[clamp(38px,5vw,60px)] leading-[1.06] text-[var(--sk-ink)]"
      >
        Still curious? Say hello.
      </h2>

      <p className="mt-4 max-w-[32em] text-base leading-relaxed text-[var(--sk-graphite)]">
        Based in Oslo, Norway. Always happy to chat about fullstack
        architecture, frontend craft, AI workflows, or interesting projects.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/contact"
          className="sk-pill-primary px-7 py-3.5 text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--sk-paper)]"
        >
          <span>Get in touch</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        {onCheckRoleFit && (
          <button
            type="button"
            onClick={onCheckRoleFit}
            className="sk-pill-outline cursor-pointer border-dashed border-[var(--sk-accent)]/55 px-5 py-3.5 text-[14px] text-[var(--sk-accent)] hover:border-[var(--sk-accent)] hover:bg-[var(--sk-accent)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
          >
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            <span>Check job fit</span>
          </button>
        )}

        <button
          type="button"
          onClick={copyEmail}
          className="sk-pill-outline cursor-pointer px-5 py-3.5 text-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
        >
          {copied ? (
            <>
              <Check
                className="h-4 w-4 text-[var(--sk-teal)]"
                aria-hidden="true"
              />
              <span>Copied email</span>
            </>
          ) : (
            <>
              <Copy
                className="h-4 w-4 text-[var(--sk-graphite)]"
                aria-hidden="true"
              />
              <span>blendi.maliqi93@gmail.com</span>
            </>
          )}
        </button>

        <a
          href="https://linkedin.com/in/blendimaliqi"
          target="_blank"
          rel="noopener noreferrer"
          className="px-2 py-2 text-sm font-medium text-[var(--sk-ink)] underline decoration-[var(--sk-rule)] underline-offset-4 transition-colors hover:text-[var(--sk-accent)] hover:decoration-[var(--sk-accent)]"
        >
          Connect on LinkedIn
        </a>

        <span role="status" aria-live="polite" className="sr-only">
          {copied ? "Email address copied to clipboard." : ""}
        </span>
      </div>

      <p className="mt-5 text-xs text-[var(--sk-graphite)]">
        Fullstack Software Developer · React · .NET · Azure · Oslo
      </p>
    </section>
  );
}
