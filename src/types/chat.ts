import type { SkillLevel } from "~/types/skills";

export interface ContactCardData {
  kind: "contact";
  email: string;
  phone: string;
  linkedin: string;
  linkedinHandle: string;
  location: string;
  timezone: string;
  languages: string[];
  contactPage: string;
  note?: string;
}

export interface ExperienceCardItem {
  title: string;
  role: string;
  period: string;
  shortDescription: string;
  technologies: string[];
  logo: string;
  href: string;
  external?: boolean;
}

export interface ExperienceCardData {
  kind: "experience";
  items: ExperienceCardItem[];
}

export interface ProjectCardItem {
  title: string;
  role: string;
  shortDescription: string;
  technologies: string[];
  logo: string;
  websiteUrl?: string;
  githubUrl?: string;
  chromeStoreUrl?: string;
  portfolioHref: string;
}

export interface ProjectsCardData {
  kind: "projects";
  items: ProjectCardItem[];
}

export interface SkillGroupCardItem {
  name: string;
  description: string;
  color: string;
  skills: Array<{ name: string; level: SkillLevel }>;
}

export interface SkillsCardData {
  kind: "skills";
  groups: SkillGroupCardItem[];
  skillsHref: string;
}

export interface RoleFitPoint {
  label: string;
  brief: string;
  detail: string;
}

export interface RoleFitRelatedRole {
  title: string;
  period: string;
  reason: string;
  href: string;
  external?: boolean;
}

export interface RoleFitCardData {
  kind: "role_fit";
  role: string;
  company?: string;
  location?: string;
  fitLevel: "strong" | "good" | "partial";
  fitLabel: string;
  matches: RoleFitPoint[];
  gaps: RoleFitPoint[];
  relevantRoles: RoleFitRelatedRole[];
}

export type ChatCard =
  | ContactCardData
  | ExperienceCardData
  | ProjectsCardData
  | SkillsCardData
  | RoleFitCardData;

export interface Message {
  role: "system" | "user" | "assistant";
  content: string;
  cards?: ChatCard[];
  status?: string | null;
}

export type ChatStreamEvent =
  | { type: "delta"; text: string }
  | { type: "reset_text" }
  | { type: "status"; label: string | null }
  | { type: "card"; card: ChatCard }
  | { type: "done" };
