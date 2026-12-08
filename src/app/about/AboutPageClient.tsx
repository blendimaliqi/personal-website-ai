"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Plus } from "lucide-react";
import { SketchDivider } from "~/components/sketch/SketchDecorations";

const interests = [
  "Strength Training",
  "Playing Guitar",
  "Competitive Gaming",
];

const workflowPractices = [
  "Codebase mapping",
  "Grill-me design reviews",
  "Challenging plans & edge cases",
  "Claude & Gemini coding agents",
  "Custom skills & MCP",
  "Architecture & code review",
];

const coreTechnologies = [
  "React",
  "TypeScript",
  "Next.js",
  "Tailwind CSS",
  "C#",
  ".NET 10",
  "Azure & AI Foundry",
  "React Native",
  "Flutter",
];

const FAQ_ITEMS = [
  {
    q: "What are you working on right now?",
    a: "During the day I build and standardize internal and client-facing applications at Multiconsult using React, .NET, Azure, Bicep, and Azure AI Foundry. On the side, I co-founded SB Solutions to help Norwegian companies with innovation grants and Skattefunn.",
  },
  {
    q: "What does AI-driven development look like without turning into vibe coding?",
    a: "I rarely type boilerplate by hand anymore, but I never prompt blindly and hope for the best. Every feature starts with mapping the existing codebase, running a 'grill-me' interrogation to lock down requirements and trade-offs, and challenging the plan before writing code. The agent writes the syntax; I own the architecture, security boundaries, tests, and final review.",
  },
  {
    q: "How have you shipped AI inside production products?",
    a: "At Multiconsult, I established the company's Azure AI Foundry infrastructure and built multimodal features for consulting engineers conducting site inspections (befaring). They can speak freely on their phone to auto-populate observation forms, or tap once to analyze captured photos and fill in structured report fields.",
  },
  {
    q: "What do you do outside of software?",
    a: "You'll usually find me lifting weights, playing guitar, or queueing up for competitive games.",
  },
];

const AboutPageClient = () => {
  return (
    <div className="mx-auto w-full max-w-[1040px] px-5 pt-10 sm:px-8 md:pt-14">
      <div className="grid gap-12 md:grid-cols-[270px_minmax(0,1fr)] md:gap-14">
        {/* Left dossier rail with taped polaroid frame */}
        <aside className="flex flex-col items-start gap-7">
          <div className="relative pt-2">
            <span
              aria-hidden="true"
              className="sk-tape pointer-events-none absolute -top-1 left-1/2 z-20 -translate-x-1/2 rotate-[4deg]"
            />
            <div className="sk-photo-frame relative w-44 -rotate-[1.6deg] rounded-2xl p-2 pb-4 sm:w-48">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl">
                <Image
                  fill
                  src="/blendi.jpg"
                  alt="Portrait of Blendi Maliqi"
                  className="object-cover"
                  style={{ objectPosition: "15% center" }}
                  sizes="192px"
                  priority
                />
              </div>
              <p className="sk-hand mt-2.5 text-center text-[16px] leading-none text-[var(--sk-graphite)]">
                Blendi · Oslo
              </p>
            </div>
          </div>

          <dl className="w-full space-y-4 border-t border-dashed border-[var(--sk-rule)] pt-5 text-sm">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--sk-graphite)]">
                Location
              </dt>
              <dd className="mt-1 inline-flex items-center gap-1.5 font-medium text-[var(--sk-ink)]">
                <MapPin
                  className="h-3.5 w-3.5 text-[var(--sk-accent)]"
                  aria-hidden="true"
                />
                <span>Oslo, Norway</span>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--sk-graphite)]">
                Languages
              </dt>
              <dd className="mt-1 font-medium text-[var(--sk-ink)]">
                Norwegian, English, Albanian
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--sk-graphite)]">
                Current role
              </dt>
              <dd className="mt-1 font-medium text-[var(--sk-ink)]">
                Fullstack Developer, Multiconsult
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--sk-graphite)]">
                Side venture
              </dt>
              <dd className="mt-1 font-medium text-[var(--sk-ink)]">
                Co-founder, SB Solutions
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--sk-graphite)]">
                Education
              </dt>
              <dd className="mt-1 font-medium text-[var(--sk-ink)]">
                Informatics, Østfold University College
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--sk-graphite)]">
                Email
              </dt>
              <dd className="mt-1">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-xs text-[var(--sk-ink)] underline decoration-[var(--sk-rule)] underline-offset-4 transition-colors hover:decoration-[var(--sk-accent)]"
                >
                  <Mail
                    className="h-3.5 w-3.5 text-[var(--sk-accent)]"
                    aria-hidden="true"
                  />
                  <span>blendi.maliqi93@gmail.com</span>
                </Link>
              </dd>
            </div>
          </dl>
        </aside>

        {/* Right editorial column */}
        <div className="min-w-0">
          <p className="sk-hand -rotate-1 text-[19px] text-[var(--sk-accent)]">
            Fullstack Software Developer
          </p>
          <h1 className="sk-serif mt-1 text-[clamp(38px,5vw,56px)] leading-[1.05] text-[var(--sk-ink)]">
            Blendi Maliqi
          </h1>

          <div className="mt-7 space-y-4 text-[16px] leading-[1.7] text-[var(--sk-ink)]/90">
            <p>
              I am a software developer based in Oslo, currently building
              internal and client-facing applications at Multiconsult and
              co-founding SB Solutions on the side. I hold a degree in
              Informatics from Østfold University College.
            </p>
            <p>
              Today, I rarely write routine code by hand. Frameworks and syntax
              are increasingly written by AI, so I focus on orchestrating modern
              coding agents and models like Claude and Google&apos;s Gemini
              through custom skills, rules, and structured workflows to deliver
              faster across React, .NET, mobile, and Azure.
            </p>
            <p>
              The difference between real engineering and vibe coding is
              discipline. Before code gets written, I map the codebase, run
              interactive &ldquo;grill-me&rdquo; sessions to pressure-test
              requirements and trade-offs, and challenge the plan to catch weak
              spots early. Years of shipping production software across
              Multiconsult, Omegapoint, and Mastercard gave me the architectural
              judgment to steer the tools, spot subtle mistakes, and keep the
              quality bar high.
            </p>
          </div>

          <div className="mt-10 space-y-7">
            <div>
              <SketchDivider
                color="var(--sk-purple)"
                seed={2}
                className="mb-4"
              />
              <section className="grid gap-2 sm:grid-cols-[150px_minmax(0,1fr)] sm:items-baseline sm:gap-6">
                <h2 className="sk-serif text-[20px] text-[var(--sk-ink)]">
                  How I build
                </h2>
                <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[14.5px] text-[var(--sk-ink)]/90">
                  {workflowPractices.map((practice) => (
                    <li
                      key={practice}
                      className="inline-flex items-center gap-2"
                    >
                      <span
                        aria-hidden="true"
                        className="sk-organic-dot bg-[var(--sk-purple)]"
                      />
                      <span>{practice}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div>
              <SketchDivider color="var(--sk-teal)" seed={0} className="mb-4" />
              <section className="grid gap-2 sm:grid-cols-[150px_minmax(0,1fr)] sm:items-baseline sm:gap-6">
                <h2 className="sk-serif text-[20px] text-[var(--sk-ink)]">
                  Key tools
                </h2>
                <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[14.5px] text-[var(--sk-ink)]/90">
                  {coreTechnologies.map((tool) => (
                    <li key={tool} className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="sk-organic-dot bg-[var(--sk-teal)]"
                      />
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div>
              <SketchDivider
                color="var(--sk-yellow)"
                seed={1}
                className="mb-4"
              />
              <section className="grid gap-2 sm:grid-cols-[150px_minmax(0,1fr)] sm:items-baseline sm:gap-6">
                <h2 className="sk-serif text-[20px] text-[var(--sk-ink)]">
                  Outside work
                </h2>
                <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[14.5px] text-[var(--sk-ink)]/90">
                  {interests.map((interest) => (
                    <li
                      key={interest}
                      className="inline-flex items-center gap-2"
                    >
                      <span
                        aria-hidden="true"
                        className="sk-organic-dot bg-[var(--sk-yellow)]"
                      />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/works"
              className="sk-pill-primary px-6 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
            >
              <span>Read full work history</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/skills"
              className="text-sm font-medium text-[var(--sk-ink)] underline decoration-[var(--sk-rule)] underline-offset-4 transition-colors hover:text-[var(--sk-accent)] hover:decoration-[var(--sk-accent)]"
            >
              Explore skills &amp; stack
            </Link>
          </div>
        </div>
      </div>

      {/* Sketchd-style FAQ section ("A few things to know") */}
      <section
        aria-labelledby="about-faq-heading"
        className="mx-auto mt-24 max-w-[760px]"
      >
        <h2
          id="about-faq-heading"
          className="sk-serif text-[clamp(32px,4vw,46px)] leading-[1.08] text-[var(--sk-ink)]"
        >
          A few things to know
        </h2>

        <p className="sk-hand mt-8 text-[21px] font-bold text-[var(--sk-accent)]">
          About Blendi
        </p>

        <div className="mt-3 divide-y divide-dashed divide-[var(--sk-rule)] border-y border-dashed border-[var(--sk-rule)]">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-1 text-[16px] font-medium text-[var(--sk-ink)] marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]">
                <span>{item.q}</span>
                <Plus
                  className="h-4 w-4 shrink-0 text-[var(--sk-accent)] transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 pr-8 text-[15px] leading-relaxed text-[var(--sk-graphite)]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPageClient;
