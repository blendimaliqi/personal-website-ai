"use client";

import React from "react";
import Image from "next/image";
import { Globe, Plus } from "lucide-react";
import type { WorkExperience } from "~/types/work";
import { SketchDivider } from "~/components/sketch/SketchDecorations";

export function slugifyWorkTitle(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

interface WorkExperienceCardProps {
  slug: string;
  experience: WorkExperience;
  accentColor: string;
  seed: number;
  expanded: boolean;
  onToggle: () => void;
}

export function WorkExperienceCard({
  slug,
  experience,
  accentColor,
  seed,
  expanded,
  onToggle,
}: WorkExperienceCardProps) {
  const techList = experience.technologies
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  const paragraphs = experience.content
    .trim()
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const panelId = `role-notes-${slug}`;

  return (
    <li id={slug} className="scroll-mt-24">
      <SketchDivider color={accentColor} seed={seed} className="mb-7" />

      <article className="grid gap-5 pb-9 md:grid-cols-[210px_minmax(0,1fr)] md:gap-8">
        {/* Date + tilted tactile logo frame */}
        <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-3.5">
          <div className="sk-photo-frame relative h-11 w-11 flex-shrink-0 -rotate-2 overflow-hidden rounded-xl bg-[#FAF9F6] p-1">
            <Image
              src={experience.logo}
              alt={`${experience.title} logo`}
              fill
              className="object-contain p-1"
              sizes="44px"
            />
          </div>
          <p className="tabular-nums font-mono text-xs text-[var(--sk-graphite)]">
            {experience.startDate} – {experience.endDate}
          </p>
        </div>

        {/* Main details */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="sk-serif text-[28px] leading-[1.15] text-[var(--sk-ink)]">
                {experience.title}
              </h2>
              <p
                className="sk-hand mt-0.5 text-[18px]"
                style={{ color: accentColor }}
              >
                {experience.description}
              </p>
            </div>

            {experience.websiteUrl && (
              <a
                href={experience.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sk-pill-outline px-3.5 py-1.5 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Website</span>
              </a>
            )}
          </div>

          <p className="mt-3 text-[15px] leading-relaxed text-[var(--sk-graphite)]">
            {experience.shortDescription}
          </p>

          {/* Organic-dot tech list */}
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[13.5px] text-[var(--sk-ink)]/90">
            {techList.map((tech) => (
              <li key={tech} className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="sk-organic-dot"
                  style={{ backgroundColor: accentColor }}
                />
                <span>{tech}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5">
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={expanded}
              aria-controls={panelId}
              className="group inline-flex min-h-[36px] items-center gap-2 rounded-full border border-dashed border-[var(--sk-rule)] px-3.5 py-1.5 text-sm font-medium text-[var(--sk-ink)] transition-colors hover:border-[var(--sk-ink)]/45 hover:bg-[var(--sk-sheet)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
            >
              <span>
                {expanded ? "Hide role notes" : "Read role notes"}
                <span className="sr-only"> for {experience.title}</span>
              </span>
              <Plus
                className={`h-4 w-4 text-[var(--sk-accent)] transition-transform duration-200 ${
                  expanded ? "rotate-45" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {expanded && (
            <div
              id={panelId}
              className="mt-5 space-y-3.5 rounded-2xl border border-dashed border-[var(--sk-rule)] bg-[var(--sk-sheet)]/70 p-5 text-[15px] leading-relaxed text-[var(--sk-ink)]/90"
            >
              {paragraphs.map((paragraph, idx) => (
                <p key={idx} className="whitespace-pre-line">
                  {paragraph}
                </p>
              ))}
            </div>
          )}
        </div>
      </article>
    </li>
  );
}
