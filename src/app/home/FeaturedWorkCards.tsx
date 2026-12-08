import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SketchBox } from "~/components/sketch/SketchBox";
import {
  SketchScribbleBar,
  SketchTag,
} from "~/components/sketch/SketchDecorations";
import { workExperiences } from "~/data/workExperiences";

export default function FeaturedWorkCards() {
  return (
    <section
      aria-labelledby="featured-work-heading"
      className="mx-auto w-full max-w-[1120px] px-5 sm:px-8"
    >
      <div className="mb-12 max-w-[680px]">
        <h2
          id="featured-work-heading"
          className="sk-serif text-[clamp(34px,4.2vw,52px)] leading-[1.06] text-[var(--sk-ink)]"
        >
          Built for teams, shipped in the real world.
        </h2>
        <p className="mt-3.5 text-base leading-relaxed text-[var(--sk-graphite)] sm:text-[17px]">
          From enterprise engineering platforms and AI-assisted field tools to
          fintech applications and cross-platform mobile software.
        </p>
      </div>

      {/* 3 Sketchd-style tactile cards (Standard, Tape + Tilted Center, Twinkling Stars Right) */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-3 md:items-stretch md:gap-6">
        {/* Card 1: Multiconsult */}
        <SketchBox variant={0} className="p-7 sm:p-8">
          <p className="sk-hand text-[17px] text-[var(--sk-accent)]">
            Current role
          </p>
          <h3 className="sk-serif mt-1 text-[30px] leading-tight text-[var(--sk-ink)]">
            Multiconsult
          </h3>

          <div className="my-6">
            <SketchTag primary="Apr 2025" secondary="/ present" />
          </div>

          <p className="text-[14.5px] leading-relaxed text-[var(--sk-graphite)]">
            Fullstack developer standardizing internal and client-facing
            applications across the firm, including Azure AI Foundry
            infrastructure and multimodal field-inspection tools.
          </p>

          <div className="mt-auto pt-8">
            <SketchScribbleBar
              percent={88}
              label="React · .NET 10 · Azure AI Foundry · Bicep"
            />
            <Link
              href="/works#multiconsult"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--sk-ink)] underline decoration-[var(--sk-rule)] underline-offset-4 transition-colors hover:text-[var(--sk-accent)] hover:decoration-[var(--sk-accent)]"
            >
              <span>Read role notes</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </SketchBox>

        {/* Card 2: Mastercard (Masking tape + gentle tilt + elevated) */}
        <SketchBox
          variant={1}
          tape
          tilted="left"
          className="p-7 shadow-[0_24px_40px_-28px_rgba(0,0,0,0.45)] sm:p-8 md:-translate-y-2"
        >
          <p className="sk-hand text-[17px] text-[var(--sk-accent)]">
            Fintech &amp; payments
          </p>
          <h3 className="sk-serif mt-1 text-[30px] leading-tight text-[var(--sk-ink)]">
            Mastercard
          </h3>

          <div className="my-6">
            <SketchTag primary="2023–2025" secondary="/ 2 yrs" />
          </div>

          <p className="text-[14.5px] leading-relaxed text-[var(--sk-graphite)]">
            Embedded Frontend Developer on a banking and payments carveout,
            modernizing internal and external applications in React and
            TypeScript alongside legacy enterprise stacks.
          </p>

          <div className="mt-auto pt-8">
            <SketchScribbleBar
              percent={84}
              label="React · TypeScript · Playwright · Java"
            />
            <Link
              href="/works#mastercard"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--sk-ink)] underline decoration-[var(--sk-rule)] underline-offset-4 transition-colors hover:text-[var(--sk-accent)] hover:decoration-[var(--sk-accent)]"
            >
              <span>Read role notes</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </SketchBox>

        {/* Card 3: Omegapoint Norge (Twinkling stars) */}
        <SketchBox variant={2} stars className="p-7 sm:p-8">
          <p className="sk-hand text-[17px] text-[var(--sk-accent)]">
            IT consulting
          </p>
          <h3 className="sk-serif mt-1 text-[30px] leading-tight text-[var(--sk-ink)]">
            Omegapoint Norge
          </h3>

          <div className="my-6">
            <SketchTag primary="2021–2025" secondary="/ 3.5 yrs" />
          </div>

          <p className="text-[14.5px] leading-relaxed text-[var(--sk-graphite)]">
            IT Consultant &amp; Frontend Advocate delivering fullstack web,
            .NET, and cross-platform mobile apps in React Native and Flutter
            across multiple Norwegian clients.
          </p>

          <div className="mt-auto pt-8">
            <SketchScribbleBar
              percent={96}
              label="TypeScript · React · Mobile · .NET"
            />
            <Link
              href="/works#omegapoint-norge"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--sk-ink)] underline decoration-[var(--sk-rule)] underline-offset-4 transition-colors hover:text-[var(--sk-accent)] hover:decoration-[var(--sk-accent)]"
            >
              <span>View consulting history</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </SketchBox>
      </div>

      {/* Centered primary CTA */}
      <div className="mt-11 flex flex-col items-center text-center">
        <Link
          href="/works"
          className="sk-pill-primary px-8 py-3.5 text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--sk-paper)]"
        >
          <span>Explore all {workExperiences.length} roles</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <Link
          href="/skills"
          className="mt-4 border-b border-dashed border-[var(--sk-graphite)] pb-0.5 text-xs text-[var(--sk-graphite)] transition-colors hover:border-[var(--sk-ink)] hover:text-[var(--sk-ink)]"
        >
          View full skill breakdown
        </Link>
      </div>
    </section>
  );
}
