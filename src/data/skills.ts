import type { Skill } from "~/types/skills";

export interface SkillCategory {
  name: string;
  iconName: string;
  skills: string[];
}

export interface DetailedSkillCategory {
  name: string;
  description: string;
  color: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Backend",
    iconName: "Cpu",
    skills: [
      "C#",
      ".NET 10",
      "REST APIs",
      "Entity Framework Core",
      "PostgreSQL",
      "SQL",
      "Azure",
      "Spring Boot",
    ],
  },
  {
    name: "Frontend",
    iconName: "Code",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
  },
  {
    name: "Mobile",
    iconName: "Briefcase",
    skills: ["React Native", "Flutter", "Cross-Platform"],
  },
];

export const detailedSkillCategories: DetailedSkillCategory[] = [
  {
    name: "Backend",
    description: "APIs, databases, authentication, and services",
    color: "var(--sk-blue)",
    skills: [
      { name: "C#", level: "Expert" },
      { name: ".NET / .NET 10", level: "Expert" },
      { name: "REST APIs", level: "Expert" },
      { name: "API Versioning", level: "Advanced" },
      { name: "Entity Framework Core", level: "Advanced" },
      { name: "PostgreSQL", level: "Advanced" },
      { name: "SQL", level: "Advanced" },
      { name: "API Integration", level: "Advanced" },
      { name: "Database Design", level: "Advanced" },
      { name: "Azure Functions", level: "Advanced" },
      { name: "Supabase", level: "Advanced" },
      { name: "Stripe", level: "Advanced" },
      { name: "Authentication", level: "Advanced" },
      { name: "Java", level: "Intermediate" },
      { name: "Spring Boot", level: "Intermediate" },
      { name: "Java Cryptography API", level: "Intermediate" },
      { name: "MongoDB", level: "Intermediate" },
      { name: "Firebase", level: "Intermediate" },
    ],
  },
  {
    name: "Frontend",
    description: "Web applications, UI architecture, and testing",
    color: "var(--sk-teal)",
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
      { name: "Mantine", level: "Advanced" },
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
    color: "var(--sk-purple)",
    skills: [
      { name: "Azure AI Foundry", level: "Expert" },
      { name: "AI Coding Agents (Claude, Gemini)", level: "Expert" },
      { name: "Custom Skills & Rules", level: "Expert" },
      { name: "MCP Integrations", level: "Expert" },
      { name: "Prompt & Context Engineering", level: "Expert" },
      { name: "Multimodal Speech & Vision", level: "Advanced" },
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
    color: "var(--sk-coral)",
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
    name: "Cloud, DevOps & Delivery",
    description: "Azure infrastructure, CI/CD, containers, and delivery workflows",
    color: "var(--sk-yellow)",
    skills: [
      { name: "Git", level: "Expert" },
      { name: "Agile / Scrum", level: "Expert" },
      { name: "Code Reviews", level: "Expert" },
      { name: "Jira", level: "Expert" },
      { name: "Azure", level: "Advanced" },
      { name: "Azure App Service", level: "Advanced" },
      { name: "Managed Identities", level: "Advanced" },
      { name: "Azure DevOps", level: "Advanced" },
      { name: "Azure Pipelines", level: "Advanced" },
      { name: "GitHub Actions", level: "Advanced" },
      { name: "CI/CD", level: "Advanced" },
      { name: "DevOps", level: "Advanced" },
      { name: "System Design", level: "Advanced" },
      { name: "Technical Docs", level: "Advanced" },
      { name: "API Testing", level: "Advanced" },
      { name: "Bicep / IaC", level: "Intermediate" },
      { name: "Application Insights", level: "Intermediate" },
      { name: "OpenTelemetry", level: "Intermediate" },
      { name: "Docker", level: "Intermediate" },
      { name: "Coolify", level: "Intermediate" },
      { name: "Postman", level: "Intermediate" },
    ],
  },
];
