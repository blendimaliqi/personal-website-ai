import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { workExperiences } from "~/data/workExperiences";

const skillGroups = [
  {
    label: "Backend",
    skills: [
      "C#",
      ".NET 9",
      "REST APIs",
      "Entity Framework Core",
      "PostgreSQL",
      "SQL",
      "Spring Boot",
      "API Integration",
    ],
  },
  {
    label: "Frontend",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
  },
  {
    label: "Mobile",
    skills: ["React Native", "Flutter"],
  },
  {
    label: "Infrastructure",
    skills: ["Azure", "Bicep / IaC", "CI/CD", "Docker", "Coolify"],
  },
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function SkillsSection() {
  const recentRoles = workExperiences.slice(0, 3);

  return (
    <div className="flex flex-col gap-16 md:gap-20">
      {/* Recent work ledger */}
      <section
        aria-labelledby="recent-work-heading"
        className="border-t border-border pt-10"
      >
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="recent-work-heading"
            className="font-display text-2xl font-bold tracking-tight text-foreground"
          >
            Recent work
          </h2>
          <Link
            href="/works"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm py-1.5 text-sm font-medium text-primary transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span>All {workExperiences.length} roles</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ol className="divide-y divide-border border-y border-border">
          {recentRoles.map((role) => (
            <li key={role.title}>
              <Link
                href={`/works#${slugify(role.title)}`}
                className="group grid gap-3 py-5 transition-colors hover:bg-card/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-3 md:grid-cols-[180px_minmax(0,1fr)_auto] md:items-baseline md:gap-6"
              >
                <span className="tabular-nums font-mono text-xs text-muted-foreground">
                  {role.startDate} – {role.endDate}
                </span>

                <div className="min-w-0">
                  <div className="flex items-start gap-3">
                    <div className="relative mt-0.5 h-7 w-7 flex-shrink-0 overflow-hidden rounded border border-border bg-[#FAF9F6] p-0.5">
                      <Image
                        src={role.logo}
                        alt=""
                        fill
                        className="object-contain p-0.5"
                        sizes="28px"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-2">
                        <h3 className="font-display text-base font-semibold text-foreground group-hover:text-primary">
                          {role.title}
                        </h3>
                        <span className="text-sm text-muted-foreground">
                          {role.description}
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {role.shortDescription}
                      </p>
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 pl-10 font-mono text-xs text-muted-foreground transition-colors group-hover:text-primary md:justify-self-end md:pl-0">
                  Details
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Core stack index */}
      <section aria-labelledby="stack-heading">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="stack-heading"
            className="font-display text-2xl font-bold tracking-tight text-foreground"
          >
            Core stack
          </h2>
          <Link
            href="/skills"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm py-1.5 text-sm font-medium text-primary transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span>Full skill breakdown</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <dl className="divide-y divide-border border-y border-border">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="grid gap-2 py-4 sm:grid-cols-[180px_minmax(0,1fr)] sm:items-baseline sm:gap-6"
            >
              <dt className="font-display text-sm font-semibold text-foreground">
                {group.label}
              </dt>
              <dd className="text-sm leading-relaxed text-foreground">
                {group.skills.map((skill, idx) => (
                  <React.Fragment key={skill}>
                    <span>{skill}</span>
                    {idx < group.skills.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="mx-2 text-muted-foreground"
                      >
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
