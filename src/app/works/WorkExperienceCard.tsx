"use client";

import React from "react";
import Image from "next/image";
import { ChevronDown, Github, Globe } from "lucide-react";
import type { WorkExperience } from "~/types/work";

export function slugifyWorkTitle(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

interface WorkExperienceCardProps {
  slug: string;
  experience: WorkExperience;
  expanded: boolean;
  onToggle: () => void;
}

export function WorkExperienceCard({
  slug,
  experience,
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
    <li
      id={slug}
      className="scroll-mt-24 py-7 transition-colors"
    >
      <article className="grid gap-4 md:grid-cols-[200px_minmax(0,1fr)] md:gap-8">
        {/* Date + mark */}
        <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-3">
          <div className="relative h-9 w-9 flex-shrink-0 overflow-hidden rounded-md border border-border bg-[#FAF9F6]">
            <Image
              src={experience.logo}
              alt={`${experience.title} logo`}
              fill
              className="object-contain p-1"
              sizes="36px"
            />
          </div>
          <p className="tabular-nums font-mono text-xs text-muted-foreground">
            {experience.startDate} – {experience.endDate}
          </p>
        </div>

        {/* Main details */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-display text-xl font-bold tracking-tight text-foreground">
                {experience.title}
              </h2>
              <p className="mt-0.5 text-base font-medium text-foreground/90">
                {experience.description}
              </p>
            </div>

            {(experience.githubUrl || experience.websiteUrl) && (
              <div className="flex flex-wrap items-center gap-2">
                {experience.githubUrl && (
                  <a
                    href={experience.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
                {experience.websiteUrl && (
                  <a
                    href={experience.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Website</span>
                  </a>
                )}
              </div>
            )}
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {experience.shortDescription}
          </p>

          {/* Inline technology list — all visible without hiding behind +N more */}
          <p className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">
            {techList.join(" · ")}
          </p>

          <div className="mt-4">
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={expanded}
              aria-controls={panelId}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm py-1.5 text-sm font-medium text-primary transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span>
                {expanded ? "Hide role notes" : "Read role notes"}
                <span className="sr-only"> for {experience.title}</span>
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  expanded ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {expanded && (
            <div
              id={panelId}
              className="mt-4 space-y-3.5 border-l-2 border-primary/40 pl-4 text-sm leading-relaxed text-foreground/90 sm:text-[15px]"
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
