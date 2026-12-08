export interface FeaturedProject {
  title: string;
  description: string;
  tags: string[];
  logoPath: string;
  link: string;
}

export const featuredProjects: FeaturedProject[] = [
  {
    title: "Multiconsult",
    description:
      "Fullstack developer building React, .NET, Azure, and Azure AI Foundry applications for internal and client-facing engineering platforms.",
    tags: ["React", ".NET", "TypeScript", "Azure", "Azure AI Foundry"],
    logoPath: "/multiconsult.png",
    link: "/works",
  },
  {
    title: "Stilo.no",
    description:
      "AI-powered virtual clothing try-on platform for the Norwegian market.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn",
      "Supabase",
      "Stripe",
      "Google Generative AI",
    ],
    logoPath: "/stilo.png",
    link: "/hobby-projects",
  },
  {
    title: "Mastercard",
    description:
      "Worked on secure payment solutions and financial technology integrations for Mastercard's global platform.",
    tags: ["React", "Java", "TypeScript", "Figma", "Jest", "Playwright"],
    logoPath: "/mastercard-logo.png",
    link: "/works",
  },
];
