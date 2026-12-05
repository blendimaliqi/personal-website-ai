"use client";

import React, { useEffect, useState } from "react";
import { workExperiences } from "~/data/workExperiences";
import { WorkExperienceCard, slugifyWorkTitle } from "./WorkExperienceCard";

const ROW_COLORS = [
  "var(--sk-blue)",
  "var(--sk-teal)",
  "var(--sk-purple)",
  "var(--sk-coral)",
  "var(--sk-yellow)",
  "var(--sk-green)",
  "var(--sk-pink)",
];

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
    <div className="mx-auto w-full max-w-[1040px] px-5 pt-10 sm:px-8 md:pt-14">
      <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-[580px]">
          <p className="sk-hand -rotate-1 text-[19px] text-[var(--sk-accent)]">
            2021 – present
          </p>
          <h1 className="sk-serif mt-1 text-[clamp(38px,5vw,56px)] leading-[1.05] text-[var(--sk-ink)]">
            Work experience
          </h1>
          <p className="mt-3.5 text-base leading-relaxed text-[var(--sk-graphite)] sm:text-[17px]">
            Consulting, in-house product engineering, and client deliveries
            across web, mobile, and cloud.
          </p>
        </div>

        <div className="flex flex-wrap items-end gap-7">
          <div>
            <p className="sk-hand text-[52px] font-bold leading-[0.86] text-[var(--sk-ink)]">
              {workExperiences.length}
            </p>
            <p className="sk-hand mt-1 -rotate-2 text-[17px] text-[var(--sk-accent)]">
              roles
            </p>
          </div>
          <button
            type="button"
            onClick={toggleAll}
            className="sk-pill-outline mb-1 px-4 py-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
          >
            {allExpanded ? "Collapse all notes" : "Expand all notes"}
          </button>
        </div>
      </div>

      <ol className="space-y-2">
        {workExperiences.map((experience, idx) => {
          const slug = slugifyWorkTitle(experience.title);
          return (
            <WorkExperienceCard
              key={slug}
              slug={slug}
              experience={experience}
              accentColor={ROW_COLORS[idx % ROW_COLORS.length] ?? "var(--sk-blue)"}
              seed={idx}
              expanded={Boolean(expandedSlugs[slug])}
              onToggle={() => toggleRole(slug)}
            />
          );
        })}
      </ol>
    </div>
  );
}
