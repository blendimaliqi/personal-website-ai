"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "~/lib/utils";
import {
  SketchArrow,
  SketchUnderline,
} from "~/components/sketch/SketchDecorations";

type PillarId = "frontend" | "backend" | "ai" | "mobile";

interface Pillar {
  id: PillarId;
  tabLabel: string;
  eyebrow: string;
  question: string;
  color: string;
  marginNote: string;
  highlights: string[];
  proof: string;
}

const PILLARS: Pillar[] = [
  {
    id: "frontend",
    tabLabel: "Frontend",
    eyebrow: "FRONTEND LAB · INTERFACES",
    question: "How do complex workflows stay calm and fast?",
    color: "var(--sk-teal)",
    marginNote: "design systems + typed state",
    highlights: [
      "Frontend Advocate at ITverket across web & design systems",
      "2 years shipping financial web apps with React & TypeScript at Mastercard",
      "Accessibility, Storybook, Playwright & responsive architecture",
    ],
    proof: "React · Next.js · TypeScript · Tailwind · Mantine",
  },
  {
    id: "backend",
    tabLabel: "Backend & Cloud",
    eyebrow: "BACKEND LAB · .NET & AZURE",
    question: "How do APIs and infrastructure scale cleanly?",
    color: "var(--sk-blue)",
    marginNote: "clean contracts + IaC",
    highlights: [
      "Standardizing internal & client-facing .NET APIs (with versioning & Managed Identity auth) at Multiconsult",
      "Azure App Service, Azure Functions (GDPR retention automation), Bicep IaC, Pipelines, OpenTelemetry & App Insights",
      "PostgreSQL, Entity Framework Core, Spring Boot & cryptography at Entur",
    ],
    proof: "C# · .NET 10 · Azure · Bicep · PostgreSQL",
  },
  {
    id: "ai",
    tabLabel: "AI & Agents",
    eyebrow: "AI LAB · AZURE AI FOUNDRY",
    question: "Where does AI actually solve real problems?",
    color: "var(--sk-purple)",
    marginNote: "voice + vision → structured forms",
    highlights: [
      "Set up Azure AI Foundry infrastructure and integration powering AI across Multiconsult's apps",
      "Built voice capture & photo autofill for site inspections (befaring) so forms fill themselves",
      "Deterministic structured output is a game changer, letting me build apps we could not do before AI",
    ],
    proof: "Azure AI Foundry · Structured Output · Vision · .NET 10 · MCP",
  },
  {
    id: "mobile",
    tabLabel: "Mobile",
    eyebrow: "MOBILE LAB · CROSS-PLATFORM",
    question: "One codebase, native feel on iOS and Android.",
    color: "var(--sk-coral)",
    marginNote: "real hardware + store releases",
    highlights: [
      "Built SOS Sikkerhetsgruppen mobile app in React Native (Xcode & Android Studio)",
      "Shipped DigitalKey app in Flutter for keyless access & BLE workflows",
      "Full store publishing lifecycle across App Store and Google Play",
    ],
    proof: "React Native · Flutter · Dart · Expo · BLE",
  },
];

function PillarTabIcon({ id }: { id: PillarId }) {
  switch (id) {
    case "frontend":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
          <rect
            x="3.5"
            y="4.5"
            width="17"
            height="15"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M3.5 9.5 H20.5 M9 9.5 V19.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "backend":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
          <ellipse
            cx="12"
            cy="6.5"
            rx="7"
            ry="2.8"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M5 6.5 V17.5 C5 19 8.1 20.3 12 20.3 C 15.9 20.3 19 19 19 17.5 V6.5 M5 12 C5 13.5 8.1 14.8 12 14.8 C15.9 14.8 19 13.5 19 12"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
          <path
            d="M12 3.5 L14.2 9.8 L20.5 12 L14.2 14.2 L12 20.5 L9.8 14.2 L3.5 12 L9.8 9.8 Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "mobile":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
          <rect
            x="6.5"
            y="3"
            width="11"
            height="18"
            rx="2.2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M10.5 17.5 H13.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

function PillarDiagram({ id, color }: { id: PillarId; color: string }) {
  if (id === "frontend") {
    return (
      <svg
        viewBox="0 0 520 260"
        fill="none"
        className="h-auto w-full max-w-[520px]"
        aria-hidden="true"
      >
        <path
          d="M 28 36 C 140 33, 360 37, 488 35 C 495 35, 498 40, 497 48 L 496 218 C 496 226, 492 229, 484 229 L 32 230 C 24 230, 20 225, 21 217 L 22 46 C 22 39, 24 36, 28 36 Z"
          stroke="var(--sk-ink)"
          strokeOpacity="0.65"
          strokeWidth="1.6"
        />
        <path
          d="M 23 64 C 180 62, 340 66, 495 63"
          stroke="var(--sk-ink)"
          strokeOpacity="0.35"
          strokeWidth="1.3"
        />
        <circle cx="42" cy="50" r="3.5" stroke="var(--sk-coral)" strokeWidth="1.4" />
        <circle cx="56" cy="50" r="3.5" stroke="var(--sk-yellow)" strokeWidth="1.4" />
        <circle cx="70" cy="50" r="3.5" stroke="var(--sk-teal)" strokeWidth="1.4" />

        <rect
          x="44"
          y="84"
          width="112"
          height="124"
          rx="10"
          stroke={color}
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <path
          d="M 60 110 H 136 M 60 132 H 120 M 60 154 H 140 M 60 176 H 106"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        <path
          d="M 184 96 C 240 94, 310 97, 360 95 L 360 156 L 184 157 Z"
          stroke="var(--sk-blue)"
          strokeWidth="1.6"
          fill="var(--sk-blue)"
          fillOpacity="0.09"
        />
        <path
          d="M 380 95 L 474 95 L 473 156 L 380 156 Z"
          stroke="var(--sk-yellow)"
          strokeWidth="1.5"
          fill="var(--sk-yellow)"
          fillOpacity="0.09"
        />
        <path
          d="M 184 176 Q 260 162, 330 192 T 472 184"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="330" cy="192" r="5" fill="var(--sk-ink)" />

        <text
          x="48"
          y="252"
          fill="var(--sk-graphite)"
          fontSize="14"
          fontFamily="var(--font-hand), cursive"
        >
          design tokens &amp; accessible primitives
        </text>
        <text
          x="338"
          y="214"
          fill={color}
          fontSize="14"
          fontFamily="var(--font-hand), cursive"
        >
          60fps interactions
        </text>
      </svg>
    );
  }

  if (id === "backend") {
    return (
      <svg
        viewBox="0 0 520 260"
        fill="none"
        className="h-auto w-full max-w-[520px]"
        aria-hidden="true"
      >
        <rect
          x="22"
          y="96"
          width="96"
          height="64"
          rx="12"
          stroke="var(--sk-ink)"
          strokeOpacity="0.8"
          strokeWidth="1.6"
        />
        <text
          x="70"
          y="133"
          textAnchor="middle"
          fill="var(--sk-ink)"
          fontSize="16"
          fontFamily="var(--font-hand), cursive"
        >
          Client
        </text>

        <path
          d="M 122 128 Q 156 112, 188 128"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 180 120 L 190 128 L 180 135"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <rect
          x="196"
          y="78"
          width="144"
          height="100"
          rx="14"
          stroke={color}
          strokeWidth="1.8"
          fill={color}
          fillOpacity="0.1"
        />
        <text
          x="268"
          y="123"
          textAnchor="middle"
          fill="var(--sk-ink)"
          fontSize="18"
          fontFamily="var(--font-hand), cursive"
        >
          .NET 10 API
        </text>
        <text
          x="268"
          y="148"
          textAnchor="middle"
          fill="var(--sk-graphite)"
          fontSize="13"
          fontFamily="var(--font-hand), cursive"
        >
          C# · EF Core · Auth
        </text>

        <path
          d="M 344 110 Q 376 78, 404 78"
          stroke="var(--sk-teal)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M 344 146 Q 376 178, 404 178"
          stroke="var(--sk-yellow)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        <ellipse
          cx="450"
          cy="64"
          rx="40"
          ry="12"
          stroke="var(--sk-teal)"
          strokeWidth="1.6"
        />
        <path
          d="M 410 64 V 98 C 410 105, 428 110, 450 110 C 472 110, 490 105, 490 98 V 64"
          stroke="var(--sk-teal)"
          strokeWidth="1.6"
        />
        <text
          x="450"
          y="92"
          textAnchor="middle"
          fill="var(--sk-ink)"
          fontSize="14"
          fontFamily="var(--font-hand), cursive"
        >
          Postgres
        </text>

        <rect
          x="408"
          y="150"
          width="86"
          height="56"
          rx="12"
          stroke="var(--sk-yellow)"
          strokeWidth="1.6"
          strokeDasharray="5 4"
        />
        <text
          x="451"
          y="183"
          textAnchor="middle"
          fill="var(--sk-yellow)"
          fontSize="15"
          fontFamily="var(--font-hand), cursive"
        >
          Azure
        </text>
        <text
          x="268"
          y="224"
          textAnchor="middle"
          fill="var(--sk-graphite)"
          fontSize="14"
          fontFamily="var(--font-hand), cursive"
        >
          Bicep IaC + CI/CD pipelines
        </text>
      </svg>
    );
  }

  if (id === "ai") {
    return (
      <svg
        viewBox="0 0 520 260"
        fill="none"
        className="h-auto w-full max-w-[520px]"
        aria-hidden="true"
      >
        {/* Voice input card */}
        <rect
          x="18"
          y="58"
          width="126"
          height="52"
          rx="14"
          stroke="var(--sk-teal)"
          strokeWidth="1.6"
          fill="var(--sk-teal)"
          fillOpacity="0.08"
        />
        <text
          x="81"
          y="89"
          textAnchor="middle"
          fill="var(--sk-ink)"
          fontSize="15"
          fontFamily="var(--font-hand), cursive"
        >
          Voice notes
        </text>

        {/* Site photos input card */}
        <rect
          x="18"
          y="142"
          width="126"
          height="52"
          rx="14"
          stroke="var(--sk-yellow)"
          strokeWidth="1.6"
          fill="var(--sk-yellow)"
          fillOpacity="0.08"
        />
        <text
          x="81"
          y="173"
          textAnchor="middle"
          fill="var(--sk-ink)"
          fontSize="15"
          fontFamily="var(--font-hand), cursive"
        >
          Site photos
        </text>

        <text
          x="81"
          y="218"
          textAnchor="middle"
          fill="var(--sk-graphite)"
          fontSize="13"
          fontFamily="var(--font-hand), cursive"
        >
          field inspection
        </text>

        {/* Arrows into Foundry */}
        <path
          d="M 148 84 Q 178 96, 200 112"
          stroke="var(--sk-teal)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M 148 168 Q 178 156, 200 140"
          stroke="var(--sk-yellow)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Azure AI Foundry core */}
        <circle
          cx="264"
          cy="126"
          r="58"
          stroke={color}
          strokeWidth="1.8"
          strokeDasharray="7 5"
          fill={color}
          fillOpacity="0.09"
        />
        <circle cx="264" cy="126" r="40" stroke="var(--sk-ink)" strokeOpacity="0.8" strokeWidth="1.4" />
        <text
          x="264"
          y="121"
          textAnchor="middle"
          fill="var(--sk-ink)"
          fontSize="15"
          fontFamily="var(--font-hand), cursive"
        >
          Azure AI
        </text>
        <text
          x="264"
          y="140"
          textAnchor="middle"
          fill={color}
          fontSize="13"
          fontFamily="var(--font-hand), cursive"
        >
          Foundry
        </text>

        <text
          x="264"
          y="48"
          textAnchor="middle"
          fill="var(--sk-graphite)"
          fontSize="13"
          fontFamily="var(--font-hand), cursive"
        >
          speech &amp; vision models
        </text>

        {/* Arrow to structured form */}
        <path
          d="M 326 126 Q 356 118, 384 126"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M 376 118 L 386 126 L 376 133"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Auto-filled observation form */}
        <rect
          x="392"
          y="70"
          width="110"
          height="112"
          rx="14"
          stroke="var(--sk-blue)"
          strokeWidth="1.7"
          fill="var(--sk-blue)"
          fillOpacity="0.08"
        />
        <circle cx="410" cy="96" r="3.5" fill="var(--sk-teal)" />
        <path d="M 421 96 H 484" stroke="var(--sk-ink)" strokeOpacity="0.85" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="410" cy="122" r="3.5" fill="var(--sk-yellow)" />
        <path d="M 421 122 H 476" stroke="var(--sk-ink)" strokeOpacity="0.85" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="410" cy="148" r="3.5" fill={color} />
        <path d="M 421 148 H 468" stroke="var(--sk-ink)" strokeOpacity="0.85" strokeWidth="1.8" strokeLinecap="round" />
        <text
          x="447"
          y="206"
          textAnchor="middle"
          fill="var(--sk-blue)"
          fontSize="14"
          fontFamily="var(--font-hand), cursive"
        >
          auto-filled form
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 520 260"
      fill="none"
      className="h-auto w-full max-w-[520px]"
      aria-hidden="true"
    >
      <rect
        x="34"
        y="86"
        width="156"
        height="84"
        rx="14"
        stroke={color}
        strokeWidth="1.7"
        fill={color}
        fillOpacity="0.09"
      />
      <text
        x="112"
        y="124"
        textAnchor="middle"
        fill="var(--sk-ink)"
        fontSize="17"
        fontFamily="var(--font-hand), cursive"
      >
        Shared Core
      </text>
      <text
        x="112"
        y="147"
        textAnchor="middle"
        fill="var(--sk-graphite)"
        fontSize="13"
        fontFamily="var(--font-hand), cursive"
      >
        React Native / Flutter
      </text>

      <path
        d="M 196 114 Q 236 84, 276 88"
        stroke="var(--sk-blue)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M 196 142 Q 236 174, 276 172"
        stroke="var(--sk-teal)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      <rect
        x="284"
        y="40"
        width="76"
        height="136"
        rx="14"
        stroke="var(--sk-ink)"
        strokeWidth="1.6"
      />
      <path
        d="M 310 52 H 334 M 302 88 H 342 M 302 108 H 334 M 308 162 H 336"
        stroke="var(--sk-blue)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <text
        x="322"
        y="198"
        textAnchor="middle"
        fill="var(--sk-blue)"
        fontSize="15"
        fontFamily="var(--font-hand), cursive"
      >
        iOS
      </text>

      <rect
        x="390"
        y="66"
        width="76"
        height="136"
        rx="12"
        stroke="var(--sk-ink)"
        strokeWidth="1.6"
      />
      <path
        d="M 408 104 H 448 M 408 124 H 440 M 408 144 H 432"
        stroke="var(--sk-teal)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <text
        x="428"
        y="224"
        textAnchor="middle"
        fill="var(--sk-teal)"
        fontSize="15"
        fontFamily="var(--font-hand), cursive"
      >
        Android
      </text>

      <path
        d="M 476 112 Q 490 124, 476 136 M 484 104 Q 504 124, 484 144"
        stroke="var(--sk-yellow)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <text
        x="484"
        y="94"
        textAnchor="middle"
        fill="var(--sk-yellow)"
        fontSize="13"
        fontFamily="var(--font-hand), cursive"
      >
        BLE
      </text>
    </svg>
  );
}

const NIGHT_STARS = [
  { x: "7%", y: "14%", cls: "sk-star-a" },
  { x: "18%", y: "82%", cls: "sk-star-b" },
  { x: "86%", y: "16%", cls: "sk-star-b" },
  { x: "93%", y: "48%", cls: "sk-star-a" },
  { x: "78%", y: "80%", cls: "sk-star-a" },
  { x: "32%", y: "12%", cls: "sk-star-b" },
];

export default function CraftShowcase() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const active = PILLARS[activeIndex] ?? PILLARS[0]!;

  function goPrev() {
    setActiveIndex((prev) => (prev - 1 + PILLARS.length) % PILLARS.length);
  }

  function goNext() {
    setActiveIndex((prev) => (prev + 1) % PILLARS.length);
  }

  function handleTabKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  }

  return (
    <section
      id="craft-stage"
      aria-labelledby="craft-stage-heading"
      className="w-full px-4 sm:px-8"
    >
      <div className="sk-night-stage relative mx-auto max-w-[1220px] overflow-hidden rounded-[28px] border border-[var(--sk-rule)] px-6 py-10 sm:px-10 sm:py-14 lg:px-16 dark:border-white/10">
        {/* Subtle twinkling stars */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {NIGHT_STARS.map((s, idx) => (
            <svg
              key={idx}
              viewBox="0 0 12 12"
              className={cn(
                "absolute h-2.5 w-2.5 text-[var(--sk-ink)]/20 dark:text-white/45",
                s.cls,
              )}
              style={{ left: s.x, top: s.y }}
            >
              <path
                d="M6 1.5 V10.5 M1.5 6 H10.5"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          ))}
        </div>

        <div className="relative z-10 flex flex-col items-center">
          {/* Top slide bar: clear page indicator + prev/next controls */}
          <div className="mb-7 flex w-full items-center justify-between gap-4 border-b border-[var(--sk-rule)] pb-4 dark:border-white/[0.08]">
            <div className="flex items-center gap-3">
              <span
                className="inline-flex items-center gap-2 rounded-full border border-[var(--sk-rule)] bg-[var(--sk-paper)] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.16em] dark:border-white/15 dark:bg-white/[0.05]"
                style={{ color: active.color }}
              >
                <span
                  aria-hidden="true"
                  className="sk-organic-dot h-2 w-2"
                  style={{ backgroundColor: active.color }}
                />
                <span>
                  0{activeIndex + 1} / 0{PILLARS.length}
                </span>
              </span>
              <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--sk-graphite)] sm:inline dark:text-[#9aa4b8]">
                {active.eyebrow}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="sk-hand mr-1 hidden text-[16px] text-[var(--sk-accent)] md:inline dark:text-[#9dbbfa]">
                4 interactive labs
              </span>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous engineering lab"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--sk-rule)] bg-[var(--sk-paper)]/80 text-[var(--sk-ink)] transition-colors hover:border-[var(--sk-ink)]/40 hover:bg-[var(--sk-paper)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)] dark:border-white/20 dark:bg-white/[0.06] dark:text-[#e9ebee] dark:hover:border-white/45 dark:hover:bg-white/[0.14] dark:focus-visible:ring-white/70"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next engineering lab"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--sk-rule)] bg-[var(--sk-paper)]/80 text-[var(--sk-ink)] transition-colors hover:border-[var(--sk-ink)]/40 hover:bg-[var(--sk-paper)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)] dark:border-white/20 dark:bg-white/[0.06] dark:text-[#e9ebee] dark:hover:border-white/45 dark:hover:bg-white/[0.14] dark:focus-visible:ring-white/70"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Animated active slide content — grid-stacked so all tabs share identical height */}
          <div className="grid w-full">
            {PILLARS.map((pillar, idx) => {
              const isActive = idx === activeIndex;
              const HeadingTag = isActive ? "h2" : "p";

              return (
                <div
                  key={pillar.id}
                  role="tabpanel"
                  id={`craft-panel-${pillar.id}`}
                  aria-labelledby={`craft-tab-${pillar.id}`}
                  aria-hidden={!isActive}
                  className={cn(
                    "col-start-1 row-start-1 flex w-full flex-col items-center",
                    isActive
                      ? "sk-stage-enter visible relative z-10"
                      : "pointer-events-none invisible select-none",
                  )}
                >
                  {/* Mobile eyebrow */}
                  <p
                    className="mb-2 text-center font-mono text-[11px] font-medium uppercase tracking-[0.2em] sm:hidden"
                    style={{ color: pillar.color }}
                  >
                    {pillar.eyebrow}
                  </p>

                  {/* Handwritten headline + colored underline */}
                  <div className="flex flex-col items-center text-center">
                    <HeadingTag
                      id={isActive ? "craft-stage-heading" : undefined}
                      className="sk-hand text-[clamp(28px,4vw,44px)] font-bold leading-[1.12] text-[var(--sk-ink)] dark:text-[#f3f5f9]"
                    >
                      {pillar.question}
                    </HeadingTag>
                    <div className="mt-1.5 w-full max-w-[360px]">
                      <SketchUnderline color={pillar.color} />
                    </div>
                  </div>

                  {/* Interactive stage body: Diagram + real highlights */}
                  <div className="mt-9 grid w-full flex-1 items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12">
                    <div className="flex items-center justify-center rounded-2xl border border-[var(--sk-rule)] bg-[var(--sk-paper)]/65 p-5 sm:p-7 dark:border-white/[0.08] dark:bg-white/[0.025]">
                      <PillarDiagram id={pillar.id} color={pillar.color} />
                    </div>

                    <div className="flex flex-col text-left">
                      <p
                        className="sk-hand -rotate-1 text-[22px] leading-snug"
                        style={{ color: pillar.color }}
                      >
                        {pillar.marginNote}
                      </p>

                      <ul className="mt-5 space-y-3.5 text-[15px] leading-relaxed text-[#2c313a] dark:text-[#cfd5e2]">
                        {pillar.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="sk-organic-dot mt-2"
                              style={{ backgroundColor: pillar.color }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="mt-6 border-t border-dashed border-[var(--sk-rule)] pt-4 font-mono text-xs text-[var(--sk-graphite)] dark:border-white/15 dark:text-[#9aa4b8]">
                        {pillar.proof}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Unmistakable interactive tab switcher */}
          <div className="mt-10 flex w-full flex-col items-center border-t border-[var(--sk-rule)] pt-7 dark:border-white/[0.08]">
            <div className="mb-3.5 flex items-center gap-2 text-[var(--sk-accent)] dark:text-[#9dbbfa]">
              <span className="sk-hand -rotate-1 text-[17px] leading-none">
                switch labs
              </span>
              <SketchArrow direction="down-right" className="h-4 w-6" />
            </div>

            <div
              role="tablist"
              aria-label="Engineering disciplines"
              onKeyDown={handleTabKeyDown}
              className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5"
            >
              {PILLARS.map((pillar, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={pillar.id}
                    id={`craft-tab-${pillar.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={`craft-panel-${pillar.id}`}
                    onClick={() => setActiveIndex(idx)}
                    style={
                      isSelected
                        ? ({
                            "--pillar-color": pillar.color,
                          } as React.CSSProperties)
                        : undefined
                    }
                    className={cn(
                      "group inline-flex cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)] dark:focus-visible:ring-white/70",
                      isSelected
                        ? "sk-stage-tab-active bg-[var(--sk-sheet)] text-[var(--sk-ink)] dark:bg-white/[0.12] dark:text-white"
                        : "border-[var(--sk-rule)] bg-[var(--sk-paper)]/75 text-[var(--sk-graphite)] hover:-translate-y-0.5 hover:border-[var(--sk-ink)]/35 hover:bg-[var(--sk-paper)] hover:text-[var(--sk-ink)] dark:border-white/20 dark:bg-white/[0.04] dark:text-[#cfd5e2] dark:hover:border-white/40 dark:hover:bg-white/[0.10] dark:hover:text-white",
                    )}
                  >
                    <span
                      className={cn(
                        "inline-flex h-7 w-7 items-center justify-center rounded-full border transition-transform duration-200 group-hover:scale-105",
                        isSelected
                          ? "border-current bg-black/[0.03] dark:bg-white/[0.08]"
                          : "border-[var(--sk-rule)] bg-[var(--sk-sheet)] dark:border-white/20 dark:bg-white/[0.04]",
                      )}
                      style={{ color: pillar.color }}
                    >
                      <PillarTabIcon id={pillar.id} />
                    </span>
                    <span style={isSelected ? { color: pillar.color } : undefined}>
                      {pillar.tabLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
