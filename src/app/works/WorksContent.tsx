"use client";

import React, { useEffect, useState } from "react";
import { workExperiences } from "~/data/workExperiences";
import { WorkExperienceCard, slugifyWorkTitle } from "./WorkExperienceCard";

export default function WorksContent() {
  const [expandedSlugs, setExpandedSlugs] = useState<Record<string, boolean>>(
    {},
  );

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const match = workExperiences.find(
      (exp) => slugifyWorkTitle(exp.title) === hash,
    );
    if (match) {
      setExpandedSlugs((prev) => ({ ...prev, [hash]: true }));
      const el = document.getElementById(hash);
      el?.scrollIntoView({ block: "start" });
    }
  }, []);

  const allExpanded = workExperiences.every(
    (exp) => expandedSlugs[slugifyWorkTitle(exp.title)],
  );

  function toggleRole(slug: string) {
    setExpandedSlugs((prev) => {
      const next = !prev[slug];
      if (typeof window !== "undefined") {
        if (next) {
          window.history.replaceState(null, "", `#${slug}`);
        } else if (window.location.hash === `#${slug}`) {
          window.history.replaceState(null, "", window.location.pathname);
        }
      }
      return { ...prev, [slug]: next };
    });
  }

  function toggleAll() {
    if (allExpanded) {
      setExpandedSlugs({});
      if (typeof window !== "undefined" && window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname);
      }
      return;
    }
    const next: Record<string, boolean> = {};
    for (const exp of workExperiences) {
      next[slugifyWorkTitle(exp.title)] = true;
    }
    setExpandedSlugs(next);
  }

  return (
    <div className="mx-auto w-full max-w-5xl pt-8 md:pt-14">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl">
            Work experience
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Consulting, inhouse product engineering, and client deliveries
            across web, mobile, and cloud.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="tabular-nums whitespace-nowrap font-mono text-xs text-muted-foreground">
            {workExperiences.length} roles · 2021–Present
          </span>
          <button
            type="button"
            onClick={toggleAll}
            className="inline-flex min-h-[36px] shrink-0 whitespace-nowrap items-center rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {allExpanded ? "Collapse all" : "Expand all"}
          </button>
        </div>
      </div>

      <ol className="divide-y divide-border border-y border-border">
        {workExperiences.map((experience) => {
          const slug = slugifyWorkTitle(experience.title);
          return (
            <WorkExperienceCard
              key={slug}
              slug={slug}
              experience={experience}
              expanded={Boolean(expandedSlugs[slug])}
              onToggle={() => toggleRole(slug)}
            />
          );
        })}
      </ol>
    </div>
  );
}
