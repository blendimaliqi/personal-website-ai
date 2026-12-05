import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { workExperiences } from "~/data/workExperiences";
import { SketchDivider } from "~/components/sketch/SketchDecorations";

const monthIndexes: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

function getYearsOfExperience(): number {
  const earliest = workExperiences.reduce<Date | null>((min, exp) => {
    const [month = "", year = ""] = exp.startDate.trim().split(/\s+/);
    const monthIndex = monthIndexes[month.toLowerCase().slice(0, 3)];
    const yearNumber = Number(year);
    if (monthIndex === undefined || !Number.isInteger(yearNumber)) return min;
    const date = new Date(Date.UTC(yearNumber, monthIndex, 1));
    return !min || date < min ? date : min;
  }, null);

  if (!earliest) return 5;
  const today = new Date();
  let years = today.getUTCFullYear() - earliest.getUTCFullYear();
  const reachedAnniversary =
    today.getUTCMonth() > earliest.getUTCMonth() ||
    (today.getUTCMonth() === earliest.getUTCMonth() &&
      today.getUTCDate() >= earliest.getUTCDate());
  if (!reachedAnniversary) years -= 1;
  return Math.max(years, 1);
}

interface MatrixDomain {
  name: string;
  countLabel: string;
  color: string;
  primary: string[];
  daily: string[];
  also: string[];
}

const STACK_MATRIX: MatrixDomain[] = [
  {
    name: "Frontend",
    countLabel: "19 tools",
    color: "var(--sk-teal)",
    primary: ["React & Next.js", "TypeScript & JavaScript", "Tailwind CSS"],
    daily: ["Shadcn/ui & Mantine", "React Query & Zustand", "Responsive UI"],
    also: ["Playwright & Jest", "Storybook & Figma"],
  },
  {
    name: "Backend",
    countLabel: "16 tools",
    color: "var(--sk-blue)",
    primary: ["C# & .NET 10", "REST APIs", "Entity Framework Core"],
    daily: ["PostgreSQL & SQL", "Supabase & Stripe", "Auth & Security"],
    also: ["Java & Spring Boot", "MongoDB & Firebase"],
  },
  {
    name: "AI & Agents",
    countLabel: "13 tools",
    color: "var(--sk-purple)",
    primary: ["Azure AI Foundry", "AI Coding Agents", "MCP Integrations"],
    daily: ["Speech & Vision Autofill", "OpenAI, Claude & Gemini"],
    also: ["Multi-Agent Workflows", "Structured Outputs & Ollama"],
  },
  {
    name: "Cloud & Mobile",
    countLabel: "28 tools",
    color: "var(--sk-yellow)",
    primary: ["Azure & Azure DevOps", "React Native & Flutter"],
    daily: ["Bicep / IaC & CI/CD", "Docker & Coolify"],
    also: ["App Store & Play Store", "BLE Integration"],
  },
];

export default function SkillsSection() {
  const years = getYearsOfExperience();

  return (
    <section
      aria-labelledby="stack-matrix-heading"
      className="mx-auto w-full max-w-[1176px] px-5 sm:px-8"
    >
      {/* Header + Oversized rotated Kalam statistics (Sketchd Courses Matrix style) */}
      <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-[540px]">
          <h2
            id="stack-matrix-heading"
            className="sk-serif text-[clamp(34px,4.4vw,54px)] leading-[1.06] text-[var(--sk-ink)]"
          >
            Across the stack.
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[var(--sk-graphite)] sm:text-[17px]">
            From React interfaces and mobile apps to .NET services, Azure
            infrastructure, and AI-assisted workflows.
          </p>
        </div>

        <dl className="flex flex-wrap items-end gap-8 sm:gap-11">
          <div>
            <dt className="sk-hand text-[clamp(44px,5vw,66px)] font-bold leading-[0.88] tracking-tight text-[var(--sk-ink)]">
              {years}+
            </dt>
            <dd className="sk-hand mt-1.5 -rotate-2 text-[18px] text-[var(--sk-accent)]">
              years
            </dd>
          </div>
          <div>
            <dt className="sk-hand text-[clamp(44px,5vw,66px)] font-bold leading-[0.88] tracking-tight text-[var(--sk-ink)]">
              {workExperiences.length}
            </dt>
            <dd className="sk-hand mt-1.5 rotate-1 text-[18px] text-[var(--sk-accent)]">
              roles
            </dd>
          </div>
          <div>
            <dt className="sk-hand text-[clamp(44px,5vw,66px)] font-bold leading-[0.88] tracking-tight text-[var(--sk-ink)]">
              76
            </dt>
            <dd className="sk-hand mt-1.5 -rotate-1 text-[18px] text-[var(--sk-accent)]">
              skills
            </dd>
          </div>
        </dl>
      </div>

      {/* Column headers on desktop */}
      <div className="mb-4 hidden grid-cols-[190px_repeat(3,minmax(0,1fr))] gap-6 md:grid">
        <div />
        <div>
          <p className="sk-serif text-[19px] text-[var(--sk-ink)]">Core</p>
          <p className="font-serif text-[13.5px] italic text-[var(--sk-graphite)]">
            used almost every day
          </p>
        </div>
        <div>
          <p className="sk-serif text-[19px] text-[var(--sk-ink)]">
            Production
          </p>
          <p className="font-serif text-[13.5px] italic text-[var(--sk-graphite)]">
            shipped across client teams
          </p>
        </div>
        <div>
          <p className="sk-serif text-[19px] text-[var(--sk-ink)]">
            Supporting
          </p>
          <p className="font-serif text-[13.5px] italic text-[var(--sk-graphite)]">
            testing, ops &amp; exploration
          </p>
        </div>
      </div>

      {/* Matrix rows separated by colored hand-drawn lines */}
      <div className="space-y-8">
        {STACK_MATRIX.map((row, idx) => (
          <div key={row.name}>
            <SketchDivider color={row.color} seed={idx} className="mb-5" />
            <div className="grid gap-5 md:grid-cols-[190px_repeat(3,minmax(0,1fr))] md:gap-6">
              <div>
                <h3 className="sk-serif text-[22px] leading-snug text-[var(--sk-ink)]">
                  {row.name}
                </h3>
                <p className="font-serif text-sm italic text-[var(--sk-graphite)]">
                  {row.countLabel}
                </p>
              </div>

              {[row.primary, row.daily, row.also].map((group, gIdx) => (
                <ul key={gIdx} className="space-y-2">
                  {group.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14.5px] leading-snug text-[var(--sk-ink)]/92"
                    >
                      <span
                        aria-hidden="true"
                        className="sk-organic-dot mt-[6px]"
                        style={{ backgroundColor: row.color }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-end">
        <Link
          href="/skills"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--sk-accent)] underline decoration-[var(--sk-accent)]/40 underline-offset-4 transition-colors hover:decoration-[var(--sk-accent)]"
        >
          <span>See full 76-skill breakdown</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
