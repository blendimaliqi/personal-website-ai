import React from "react";
import Image from "next/image";
import { HobbyProject } from "@/types/hobby-project";
import { ArrowUpRight, ExternalLink, Globe } from "lucide-react";
import { SketchBox } from "~/components/sketch/SketchBox";

interface HobbyProjectCardProps {
  project: HobbyProject;
  index: number;
  onClick: () => void;
}

const DOT_COLORS = [
  "var(--sk-teal)",
  "var(--sk-blue)",
  "var(--sk-purple)",
  "var(--sk-coral)",
  "var(--sk-yellow)",
  "var(--sk-green)",
];

export function HobbyProjectCard({
  project,
  index,
  onClick,
}: HobbyProjectCardProps) {
  const accentColor = DOT_COLORS[index % DOT_COLORS.length] ?? "var(--sk-blue)";
  const techItems = project.technologies
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick();
    }
  };

  const handleExternalClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    url: string,
  ) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <SketchBox
      variant={(index % 3) as 0 | 1 | 2}
      tape={index === 0 || index === 4}
      stars={index === 8}
      tilted={index === 1 ? "left" : index === 5 ? "right" : "none"}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role="article"
      aria-label={`Project: ${project.title}`}
      tabIndex={0}
      className="group h-full cursor-pointer p-6 transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--sk-paper)] sm:p-7"
    >
      <div className="flex items-start gap-3.5">
        <div className="sk-photo-frame relative h-11 w-11 shrink-0 -rotate-2 overflow-hidden rounded-xl bg-[#FAF9F6]">
          <Image
            src={project.logo}
            alt={`${project.title} logo`}
            fill
            sizes="44px"
            className="object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <p
            className="sk-hand text-[15px] leading-none"
            style={{ color: accentColor }}
          >
            {project.description}
          </p>
          <h2 className="sk-serif mt-1 text-[24px] leading-tight text-[var(--sk-ink)]">
            {project.title}
          </h2>
        </div>
      </div>

      <p className="mt-4 text-[14.5px] leading-relaxed text-[var(--sk-graphite)]">
        {project.shortDescription}
      </p>

      <ul className="mt-5 flex flex-wrap gap-x-3.5 gap-y-1.5 text-xs text-[var(--sk-ink)]/85">
        {techItems.slice(0, 4).map((tech) => (
          <li key={tech} className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className="sk-organic-dot h-[6px] w-[6px]"
              style={{ backgroundColor: accentColor }}
            />
            <span>{tech}</span>
          </li>
        ))}
        {techItems.length > 4 && (
          <li className="font-mono text-[11px] text-[var(--sk-graphite)]">
            +{techItems.length - 4} more
          </li>
        )}
      </ul>

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-dashed border-[var(--sk-rule)] pt-4 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {project.websiteUrl && (
            <button
              type="button"
              onClick={(e) => handleExternalClick(e, project.websiteUrl!)}
              className="sk-pill-outline px-3 py-1 text-xs"
              aria-label={`Visit ${project.title} website (opens in new tab)`}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Site</span>
            </button>
          )}
          {project.chromeStoreUrl && (
            <button
              type="button"
              onClick={(e) => handleExternalClick(e, project.chromeStoreUrl!)}
              className="sk-pill-outline px-3 py-1 text-xs"
              aria-label={`Open ${project.title} on Chrome Web Store`}
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Chrome</span>
            </button>
          )}
        </div>

        <span className="inline-flex items-center gap-1 font-medium text-[var(--sk-graphite)] transition-colors group-hover:text-[var(--sk-ink)]">
          <span>Read notes</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </SketchBox>
  );
}
