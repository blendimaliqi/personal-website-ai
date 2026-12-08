"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { SketchBox } from "~/components/sketch/SketchBox";
import {
  SketchDivider,
  SketchUnderline,
} from "~/components/sketch/SketchDecorations";
import { profile } from "~/data/profile";

const EMAIL = profile.contact.email;
const LINKEDIN_URL = profile.contact.linkedin;

export default function ContactPageClient() {
  const [copied, setCopied] = useState(false);

  function copyEmail() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(EMAIL);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  return (
    <div className="mx-auto w-full max-w-[980px] px-5 pt-10 sm:px-8 md:pt-16">
      {/* Header */}
      <div className="mx-auto flex max-w-[620px] flex-col items-center text-center">
        <p className="sk-hand -rotate-1 text-[20px] text-[var(--sk-accent)]">
          say hello
        </p>
        <h1 className="sk-serif mt-1 text-[clamp(40px,5.4vw,60px)] leading-[1.05] text-[var(--sk-ink)]">
          Get in touch.
        </h1>
        <div className="mt-2 w-44">
          <SketchUnderline color="var(--sk-marker)" />
        </div>
        <p className="mt-5 text-base leading-relaxed text-[var(--sk-graphite)] sm:text-[17px]">
          Based in Oslo, Norway. Always happy to talk software architecture,
          frontend craft, Azure AI workflows, or interesting collaborations.
        </p>
      </div>

      {/* Contact cards */}
      <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8">
        {/* Email card */}
        <SketchBox
          variant={0}
          tape
          tilted="left"
          className="p-7 shadow-[0_24px_40px_-28px_rgba(0,0,0,0.45)] sm:p-8"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="sk-hand text-[18px] text-[var(--sk-accent)]">
              fastest way to reach me
            </p>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--sk-rule)] bg-[var(--sk-paper)]/70 text-[var(--sk-teal)]">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <h2 className="sk-serif mt-2 text-[32px] leading-tight text-[var(--sk-ink)]">
            Email
          </h2>

          <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--sk-graphite)]">
            Drop a message anytime, whether it&apos;s about engineering,
            consulting, SB Solutions, or just to connect.
          </p>

          <div className="mt-6 rounded-xl border border-dashed border-[var(--sk-rule)] bg-[var(--sk-paper)]/70 px-4 py-3 font-mono text-sm text-[var(--sk-ink)] select-all">
            {EMAIL}
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-4 pt-6">
            <button
              type="button"
              onClick={copyEmail}
              className="sk-pill-primary cursor-pointer px-6 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--sk-sheet)]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Copied email</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${EMAIL}`}
              className="text-xs text-[var(--sk-graphite)] underline decoration-dashed decoration-[var(--sk-rule)] underline-offset-4 transition-colors hover:text-[var(--sk-ink)] hover:decoration-[var(--sk-ink)]"
            >
              Open in mail app
            </a>

            <span role="status" aria-live="polite" className="sr-only">
              {copied ? "Email address copied to clipboard." : ""}
            </span>
          </div>
        </SketchBox>

        {/* LinkedIn card */}
        <SketchBox variant={1} stars className="p-7 sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <p className="sk-hand text-[18px] text-[var(--sk-accent)]">
              connect &amp; follow
            </p>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--sk-rule)] bg-[var(--sk-paper)]/70 text-[var(--sk-blue)]">
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <h2 className="sk-serif mt-2 text-[32px] leading-tight text-[var(--sk-ink)]">
            LinkedIn
          </h2>

          <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--sk-graphite)]">
            Prefer messaging on LinkedIn or want to see my full network and
            updates? Send a connection request or message there.
          </p>

          <div className="mt-6 rounded-xl border border-dashed border-[var(--sk-rule)] bg-[var(--sk-paper)]/70 px-4 py-3 font-mono text-sm text-[var(--sk-ink)]">
            linkedin.com/in/blendimaliqi
          </div>

          <div className="mt-auto pt-6">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sk-pill-outline px-6 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
            >
              <span>Open LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </SketchBox>
      </div>

      {/* Sketchbook details strip */}
      <div className="mt-16">
        <SketchDivider color="var(--sk-blue)" seed={0} className="mb-7" />

        <dl className="grid gap-6 sm:grid-cols-3">
          <div>
            <dt className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--sk-graphite)]">
              <MapPin
                className="h-3.5 w-3.5 text-[var(--sk-blue)]"
                aria-hidden="true"
              />
              <span>Location</span>
            </dt>
            <dd className="mt-1.5 text-[15px] font-medium text-[var(--sk-ink)]">
              Oslo, Norway
            </dd>
            <p className="mt-0.5 text-xs text-[var(--sk-graphite)]">
              Central European Time (CET / CEST)
            </p>
          </div>

          <div>
            <dt className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--sk-graphite)]">
              <Globe
                className="h-3.5 w-3.5 text-[var(--sk-teal)]"
                aria-hidden="true"
              />
              <span>Languages</span>
            </dt>
            <dd className="mt-1.5 text-[15px] font-medium text-[var(--sk-ink)]">
              Norwegian, English, Albanian
            </dd>
            <p className="mt-0.5 text-xs text-[var(--sk-graphite)]">
              Feel free to write in any of the three
            </p>
          </div>

          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--sk-graphite)]">
              Currently
            </dt>
            <dd className="mt-1.5 text-[15px] font-medium text-[var(--sk-ink)]">
              Multiconsult &amp; SB Solutions
            </dd>
            <p className="mt-0.5 text-xs text-[var(--sk-graphite)]">
              Fullstack Developer · Co-founder
            </p>
          </div>
        </dl>
      </div>

      {/* Friendly pointer back to AI assistant */}
      <div className="mt-12 flex justify-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-[var(--sk-graphite)] underline decoration-dashed decoration-[var(--sk-rule)] underline-offset-4 transition-colors hover:text-[var(--sk-ink)] hover:decoration-[var(--sk-ink)]"
        >
          <span>Want a quick answer first? Ask my AI assistant on the home page</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
