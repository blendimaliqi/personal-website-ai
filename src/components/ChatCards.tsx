"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import type {
  ChatCard,
  ContactCardData,
  ExperienceCardData,
  ProjectsCardData,
  RoleFitCardData,
  RoleFitPoint,
  SkillsCardData,
} from "~/types/chat";

function ContactCard({ card }: { card: ContactCardData }) {
  const [copied, setCopied] = useState(false);

  function copyEmail() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(card.email);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="rounded-xl border border-[var(--sk-rule)] bg-[var(--sk-paper)]/75 p-3.5 text-left">
      <div className="flex items-center justify-between gap-2">
        <span className="sk-hand text-[15px] text-[var(--sk-accent)]">
          direct contact
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] text-[var(--sk-graphite)]">
          <MapPin className="h-3 w-3 text-[var(--sk-teal)]" aria-hidden="true" />
          {card.location}
        </span>
      </div>

      {card.note && (
        <p className="mt-1 text-xs text-[var(--sk-graphite)]">{card.note}</p>
      )}

      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--sk-pill-bg)] px-3 py-1.5 text-xs font-medium text-[var(--sk-pill-fg)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{card.email}</span>
            </>
          )}
        </button>

        <a
          href={card.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--sk-rule)] bg-[var(--sk-sheet)] px-3 py-1.5 text-xs font-medium text-[var(--sk-ink)] transition-colors hover:border-[var(--sk-ink)]/40"
        >
          <Linkedin
            className="h-3.5 w-3.5 text-[var(--sk-blue)]"
            aria-hidden="true"
          />
          <span>LinkedIn</span>
          <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
        </a>

        <a
          href={`mailto:${card.email}`}
          className="inline-flex items-center gap-1 rounded-full border border-[var(--sk-rule)] bg-[var(--sk-sheet)] px-2.5 py-1.5 text-xs text-[var(--sk-graphite)] transition-colors hover:text-[var(--sk-ink)]"
        >
          <Mail className="h-3 w-3" aria-hidden="true" />
          <span>Mail app</span>
        </a>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-dashed border-[var(--sk-rule)] pt-2 text-[11px] text-[var(--sk-graphite)]">
        <span className="inline-flex items-center gap-1">
          <Phone className="h-3 w-3" aria-hidden="true" />
          {card.phone}
        </span>
        <span className="inline-flex items-center gap-1">
          <Globe className="h-3 w-3" aria-hidden="true" />
          {card.languages.join(" · ")}
        </span>
        <Link
          href={card.contactPage}
          className="inline-flex items-center gap-1 font-medium text-[var(--sk-accent)] hover:underline"
        >
          <span>Contact page</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function ExperienceCard({ card }: { card: ExperienceCardData }) {
  return (
    <div className="space-y-2 text-left">
      {card.items.map((item) => {
        const inner = (
          <div className="group flex items-start gap-3 rounded-xl border border-[var(--sk-rule)] bg-[var(--sk-paper)]/75 p-3 transition-colors hover:border-[var(--sk-ink)]/35">
            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-[var(--sk-rule)] bg-[#FAF9F6] p-1">
              <Image
                src={item.logo}
                alt={`${item.title} logo`}
                fill
                className="object-contain p-0.5"
                sizes="36px"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                <p className="font-medium leading-snug text-[var(--sk-ink)] group-hover:text-[var(--sk-accent)]">
                  {item.title}
                </p>
                <span className="font-mono text-[10.5px] text-[var(--sk-graphite)]">
                  {item.period}
                </span>
              </div>
              <p className="text-xs text-[var(--sk-accent)]">{item.role}</p>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--sk-graphite)]">
                {item.shortDescription}
              </p>

              {item.technologies.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--sk-rule)] bg-[var(--sk-sheet)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--sk-graphite)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <span className="mt-0.5 shrink-0 text-[var(--sk-graphite)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--sk-accent)]">
              {item.external ? (
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </span>
          </div>
        );

        return item.external ? (
          <a
            key={`${item.title}-${item.period}`}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
          >
            {inner}
          </a>
        ) : (
          <Link
            key={`${item.title}-${item.period}`}
            href={item.href}
            className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
          >
            {inner}
          </Link>
        );
      })}
    </div>
  );
}

function ProjectsCard({ card }: { card: ProjectsCardData }) {
  return (
    <div className="space-y-2 text-left">
      {card.items.map((project) => (
        <div
          key={project.title}
          className="rounded-xl border border-[var(--sk-rule)] bg-[var(--sk-paper)]/75 p-3"
        >
          <div className="flex items-start gap-3">
            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-[var(--sk-rule)] bg-[#FAF9F6]">
              <Image
                src={project.logo}
                alt={`${project.title} logo`}
                fill
                className="object-cover"
                sizes="36px"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium leading-snug text-[var(--sk-ink)]">
                  {project.title}
                </p>
                <span className="text-[11px] text-[var(--sk-graphite)]">
                  {project.role}
                </span>
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--sk-graphite)]">
                {project.shortDescription}
              </p>

              {project.technologies.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--sk-rule)] bg-[var(--sk-sheet)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--sk-graphite)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[11px] font-medium">
                {project.websiteUrl && (
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--sk-accent)] hover:underline"
                  >
                    <Globe className="h-3 w-3" aria-hidden="true" />
                    <span>Live site</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
                {project.chromeStoreUrl && (
                  <a
                    href={project.chromeStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--sk-accent)] hover:underline"
                  >
                    <span>Chrome Web Store</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--sk-graphite)] hover:text-[var(--sk-ink)]"
                  >
                    <Github className="h-3 w-3" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
                <Link
                  href={project.portfolioHref}
                  className="ml-auto inline-flex items-center gap-1 text-[var(--sk-graphite)] hover:text-[var(--sk-accent)]"
                >
                  <span>All projects</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function SkillsCard({ card }: { card: SkillsCardData }) {
  return (
    <div className="rounded-xl border border-[var(--sk-rule)] bg-[var(--sk-paper)]/75 p-3.5 text-left">
      <div className="space-y-3">
        {card.groups.map((group) => (
          <div key={group.name}>
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="sk-organic-dot"
                style={{ backgroundColor: group.color }}
              />
              <span className="text-xs font-semibold text-[var(--sk-ink)]">
                {group.name}
              </span>
            </div>

            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <span
                  key={skill.name}
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] ${
                    skill.level === "Expert"
                      ? "border-[var(--sk-ink)]/25 bg-[var(--sk-sheet)] font-medium text-[var(--sk-ink)]"
                      : "border-[var(--sk-rule)] bg-[var(--sk-sheet)]/60 text-[var(--sk-graphite)]"
                  }`}
                >
                  <span>{skill.name}</span>
                  <span className="font-mono text-[9.5px] opacity-65">
                    {skill.level}
                  </span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 border-t border-dashed border-[var(--sk-rule)] pt-2">
        <Link
          href={card.skillsHref}
          className="inline-flex items-center gap-1 text-xs font-medium text-[var(--sk-accent)] hover:underline"
        >
          <span>Explore full skills &amp; toolkit</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

function RoleFitPointRow({
  point,
  variant,
  expanded,
  onToggle,
}: {
  point: RoleFitPoint;
  variant: "match" | "gap";
  expanded: boolean;
  onToggle: () => void;
}) {
  const hasDetail = Boolean(point.detail && point.detail !== point.brief);

  return (
    <div className="transition-colors hover:bg-[var(--sk-ink)]/[0.03]">
      <button
        type="button"
        onClick={hasDetail ? onToggle : undefined}
        aria-expanded={hasDetail ? expanded : undefined}
        className={`flex w-full items-start gap-2.5 px-3 py-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--sk-accent)] ${
          hasDetail ? "cursor-pointer" : "cursor-default"
        }`}
      >
        {variant === "match" ? (
          <CheckCircle2
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--sk-teal)]"
            aria-hidden="true"
          />
        ) : (
          <AlertTriangle
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--sk-yellow)]"
            aria-hidden="true"
          />
        )}
        <div className="min-w-0 flex-1 text-xs leading-snug">
          <span className="font-medium text-[var(--sk-ink)]">
            {point.label}
          </span>
          <span className="text-[var(--sk-graphite)]"> — {point.brief}</span>
        </div>
        {hasDetail && (
          <ChevronDown
            className={`mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--sk-graphite)] transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        )}
      </button>

      {expanded && hasDetail && (
        <div className="border-t border-dashed border-[var(--sk-rule)]/70 bg-[var(--sk-paper)]/55 px-3 py-2 pl-9 text-xs leading-relaxed text-[var(--sk-graphite)]">
          {point.detail}
        </div>
      )}
    </div>
  );
}

function RoleFitCard({ card }: { card: RoleFitCardData }) {
  const [openKeys, setOpenKeys] = useState<Record<string, boolean>>({});
  const [rolesOpen, setRolesOpen] = useState(false);

  const allPointKeys = [
    ...card.matches.map((_, idx) => `m-${idx}`),
    ...card.gaps.map((_, idx) => `g-${idx}`),
  ];
  const allExpanded =
    allPointKeys.length > 0 && allPointKeys.every((key) => openKeys[key]);

  function toggleKey(key: string) {
    setOpenKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function toggleAll() {
    if (allExpanded) {
      setOpenKeys({});
      setRolesOpen(false);
    } else {
      const next: Record<string, boolean> = {};
      for (const key of allPointKeys) next[key] = true;
      setOpenKeys(next);
      setRolesOpen(true);
    }
  }

  const badgeStyles =
    card.fitLevel === "strong"
      ? "border-[var(--sk-teal)]/40 bg-[var(--sk-teal)]/12 text-[var(--sk-teal)]"
      : card.fitLevel === "good"
        ? "border-[var(--sk-blue)]/40 bg-[var(--sk-blue)]/12 text-[var(--sk-blue)]"
        : "border-[var(--sk-yellow)]/50 bg-[var(--sk-yellow)]/12 text-[var(--sk-yellow)]";

  const metaParts = [card.company, card.location].filter(Boolean);

  return (
    <div className="rounded-xl border border-[var(--sk-rule)] bg-[var(--sk-paper)]/75 p-4 text-left">
      {/* Header */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold leading-none ${badgeStyles}`}
            >
              {card.fitLabel}
            </span>
            <span className="font-mono text-[10.5px] tabular-nums text-[var(--sk-graphite)]">
              {card.matches.length} matches
              {card.gaps.length > 0 ? ` · ${card.gaps.length} notes` : ""}
            </span>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="shrink-0 rounded-full border border-[var(--sk-rule)] bg-[var(--sk-sheet)]/70 px-2.5 py-1 text-[11px] font-medium text-[var(--sk-graphite)] transition-colors hover:border-[var(--sk-ink)]/35 hover:text-[var(--sk-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
          >
            {allExpanded ? "Collapse all" : "Expand all"}
          </button>
        </div>

        <p className="mt-2 text-sm font-semibold leading-snug text-[var(--sk-ink)]">
          {card.role}
        </p>
        {metaParts.length > 0 && (
          <p className="mt-0.5 text-xs text-[var(--sk-graphite)]">
            {metaParts.join(" · ")}
          </p>
        )}
      </div>

      {/* Matches */}
      {card.matches.length > 0 && (
        <div className="mt-3.5">
          <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--sk-graphite)]">
            Key matches
          </p>
          <div className="divide-y divide-[var(--sk-rule)]/60 overflow-hidden rounded-lg border border-[var(--sk-rule)]/75 bg-[var(--sk-sheet)]/60">
            {card.matches.map((point, idx) => {
              const key = `m-${idx}`;
              return (
                <RoleFitPointRow
                  key={key}
                  point={point}
                  variant="match"
                  expanded={Boolean(openKeys[key])}
                  onToggle={() => toggleKey(key)}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Gaps & Considerations */}
      {card.gaps.length > 0 && (
        <div className="mt-3.5">
          <p className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--sk-graphite)]">
            Gaps &amp; considerations
          </p>
          <div className="divide-y divide-[var(--sk-rule)]/60 overflow-hidden rounded-lg border border-[var(--sk-rule)]/75 bg-[var(--sk-sheet)]/60">
            {card.gaps.map((point, idx) => {
              const key = `g-${idx}`;
              return (
                <RoleFitPointRow
                  key={key}
                  point={point}
                  variant="gap"
                  expanded={Boolean(openKeys[key])}
                  onToggle={() => toggleKey(key)}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* Collapsible Relevant Roles footer */}
      {card.relevantRoles.length > 0 && (
        <div className="mt-3.5 border-t border-dashed border-[var(--sk-rule)] pt-2.5">
          <button
            type="button"
            onClick={() => setRolesOpen((prev) => !prev)}
            aria-expanded={rolesOpen}
            className="flex w-full items-center justify-between text-xs font-medium text-[var(--sk-ink)] transition-colors hover:text-[var(--sk-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sk-accent)]"
          >
            <span>Relevant roles ({card.relevantRoles.length})</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-[var(--sk-graphite)] transition-transform duration-200 ${
                rolesOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {rolesOpen && (
            <div className="mt-2 divide-y divide-[var(--sk-rule)]/60 overflow-hidden rounded-lg border border-[var(--sk-rule)]/75 bg-[var(--sk-sheet)]/60">
              {card.relevantRoles.map((role) => {
                const row = (
                  <div className="group flex items-center justify-between gap-2 px-3 py-2 text-xs transition-colors hover:bg-[var(--sk-ink)]/[0.03]">
                    <div className="min-w-0">
                      <span className="font-medium text-[var(--sk-ink)] group-hover:text-[var(--sk-accent)]">
                        {role.title}
                      </span>
                      {role.period && (
                        <span className="ml-1.5 font-mono text-[10px] text-[var(--sk-graphite)]">
                          {role.period}
                        </span>
                      )}
                      <p className="text-[11px] text-[var(--sk-graphite)]">
                        {role.reason}
                      </p>
                    </div>
                    {role.external ? (
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-[var(--sk-graphite)] group-hover:text-[var(--sk-accent)]"
                        aria-hidden="true"
                      />
                    ) : (
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-[var(--sk-graphite)] group-hover:text-[var(--sk-accent)]"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );

                return role.external ? (
                  <a
                    key={role.title}
                    href={role.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    {row}
                  </a>
                ) : (
                  <Link key={role.title} href={role.href} className="block">
                    {row}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function ChatCards({ cards }: { cards: ChatCard[] }) {
  if (!cards.length) return null;

  return (
    <div className="mt-2.5 space-y-2.5">
      {cards.map((card, index) => {
        switch (card.kind) {
          case "role_fit":
            return <RoleFitCard key={`fit-${index}`} card={card} />;
          case "contact":
            return <ContactCard key={`contact-${index}`} card={card} />;
          case "experience":
            return <ExperienceCard key={`exp-${index}`} card={card} />;
          case "projects":
            return <ProjectsCard key={`proj-${index}`} card={card} />;
          case "skills":
            return <SkillsCard key={`skills-${index}`} card={card} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
