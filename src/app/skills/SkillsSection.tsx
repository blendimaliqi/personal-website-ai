import React from "react";
import type { Skill } from "~/types/skills";

interface SkillCategoryData {
  name: string;
  description: string;
  skills: Skill[];
}

const skillCategories: SkillCategoryData[] = [
  {
    name: "Backend",
    description: "APIs, data, cloud infrastructure, and services",
    skills: [
      { name: "C#", level: "Expert" },
      { name: ".NET / .NET 9", level: "Expert" },
      { name: "REST APIs", level: "Expert" },
      { name: "Entity Framework Core", level: "Advanced" },
      { name: "PostgreSQL", level: "Advanced" },
      { name: "SQL", level: "Advanced" },
      { name: "Azure", level: "Advanced" },
      { name: "Azure DevOps", level: "Advanced" },
      { name: "Azure Pipelines", level: "Advanced" },
      { name: "API Integration", level: "Advanced" },
      { name: "Database Design", level: "Advanced" },
      { name: "Supabase", level: "Advanced" },
      { name: "Stripe", level: "Advanced" },
      { name: "Authentication", level: "Advanced" },
      { name: "Java", level: "Intermediate" },
      { name: "Spring Boot", level: "Intermediate" },
      { name: "Bicep / IaC", level: "Intermediate" },
      { name: "Java Cryptography API", level: "Intermediate" },
      { name: "Docker", level: "Intermediate" },
      { name: "Coolify", level: "Intermediate" },
      { name: "MongoDB", level: "Intermediate" },
      { name: "Firebase", level: "Intermediate" },
    ],
  },
  {
    name: "Frontend",
    description: "Web applications, UI architecture, and testing",
    skills: [
      { name: "React", level: "Expert" },
      { name: "Next.js", level: "Expert" },
      { name: "TypeScript", level: "Expert" },
      { name: "JavaScript", level: "Expert" },
      { name: "HTML/CSS", level: "Expert" },
      { name: "Tailwind CSS", level: "Expert" },
      { name: "Responsive Design", level: "Advanced" },
      { name: "Styled Components", level: "Advanced" },
      { name: "Shadcn/ui", level: "Advanced" },
      { name: "Framer Motion", level: "Advanced" },
      { name: "Zustand", level: "Advanced" },
      { name: "React Query", level: "Advanced" },
      { name: "Vite", level: "Advanced" },
      { name: "MUI", level: "Intermediate" },
      { name: "Storybook", level: "Intermediate" },
      { name: "Accessibility", level: "Intermediate" },
      { name: "Figma", level: "Intermediate" },
      { name: "Jest", level: "Intermediate" },
      { name: "Playwright", level: "Intermediate" },
    ],
  },
  {
    name: "AI",
    description:
      "Agentic workflows, LLM integrations, and AI-assisted engineering",
    skills: [
      { name: "AI Coding Agents", level: "Expert" },
      { name: "Custom Skills & Rules", level: "Expert" },
      { name: "MCP Integrations", level: "Expert" },
      { name: "Prompt & Context Engineering", level: "Expert" },
      { name: "LLM APIs (OpenAI, Claude, Gemini)", level: "Advanced" },
      { name: "Streaming Responses", level: "Advanced" },
      { name: "Tool Calling", level: "Advanced" },
      { name: "Structured Outputs", level: "Advanced" },
      { name: "Multi-Agent Workflows", level: "Advanced" },
      { name: "Local Models (Ollama / LM Studio)", level: "Advanced" },
      { name: "Azure OpenAI", level: "Intermediate" },
    ],
  },
  {
    name: "Mobile",
    description: "Cross-platform apps for iOS and Android",
    skills: [
      { name: "React Native", level: "Expert" },
      { name: "Cross-Platform", level: "Expert" },
      { name: "Flutter", level: "Advanced" },
      { name: "Dart", level: "Advanced" },
      { name: "Expo", level: "Advanced" },
      { name: "Mobile UI/UX", level: "Advanced" },
      { name: "Android Studio", level: "Intermediate" },
      { name: "Xcode", level: "Intermediate" },
      { name: "App Store Publishing", level: "Intermediate" },
      { name: "Play Store Publishing", level: "Intermediate" },
      { name: "BLE Integration", level: "Intermediate" },
    ],
  },
  {
    name: "Tools & practices",
    description: "Daily engineering workflows and delivery",
    skills: [
      { name: "Git", level: "Expert" },
      { name: "Agile / Scrum", level: "Expert" },
      { name: "Code Reviews", level: "Expert" },
      { name: "Jira", level: "Expert" },
      { name: "GitHub Actions", level: "Advanced" },
      { name: "CI/CD", level: "Advanced" },
      { name: "DevOps", level: "Advanced" },
      { name: "System Design", level: "Advanced" },
      { name: "Technical Docs", level: "Advanced" },
      { name: "API Testing", level: "Advanced" },
      { name: "Postman", level: "Intermediate" },
    ],
  },
];

export const SkillsSection: React.FC = () => {
  return (
    <section
      className="mx-auto w-full max-w-5xl pt-8 md:pt-14"
      aria-labelledby="skills-heading"
    >
      <div className="mb-10 max-w-2xl">
        <h1
          id="skills-heading"
          className="font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-5xl"
        >
          Skills
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
          Fullstack experience across backend, frontend, AI, cloud, and mobile,
          grouped by daily depth.
        </p>
      </div>

      <div className="divide-y divide-border border-y border-border">
        {skillCategories.map((category) => {
          const primarySkills = category.skills.filter(
            (s) => s.level === "Expert",
          );
          const confidentSkills = category.skills.filter(
            (s) => s.level === "Advanced",
          );
          const familiarSkills = category.skills.filter(
            (s) => s.level === "Intermediate" || s.level === "Beginner",
          );

          return (
            <div
              key={category.name}
              className="grid gap-6 py-8 md:grid-cols-[240px_minmax(0,1fr)] md:gap-10"
            >
              <div>
                <h2 className="font-display text-xl font-bold tracking-tight text-foreground">
                  {category.name}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {category.description}
                </p>
              </div>

              <dl className="space-y-5">
                {primarySkills.length > 0 && (
                  <div>
                    <dt className="mb-2 font-mono text-xs font-medium text-primary">
                      Primary
                    </dt>
                    <dd className="flex flex-wrap gap-2">
                      {primarySkills.map((skill) => (
                        <span
                          key={skill.name}
                          className="rounded border border-primary/30 bg-accent px-2.5 py-1 text-sm font-medium text-accent-foreground"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </dd>
                  </div>
                )}

                {confidentSkills.length > 0 && (
                  <div>
                    <dt className="mb-1.5 font-mono text-xs font-medium text-muted-foreground">
                      Confident
                    </dt>
                    <dd className="text-sm leading-relaxed text-foreground">
                      {confidentSkills.map((s) => s.name).join(" · ")}
                    </dd>
                  </div>
                )}

                {familiarSkills.length > 0 && (
                  <div>
                    <dt className="mb-1.5 font-mono text-xs font-medium text-muted-foreground">
                      Familiar
                    </dt>
                    <dd className="text-sm leading-relaxed text-muted-foreground">
                      {familiarSkills.map((s) => s.name).join(" · ")}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          );
        })}
      </div>
    </section>
  );
};
