import type { WorkExperience } from "~/types/work";

export const profile = {
  name: "Blendi Maliqi",
  title: "Fullstack Developer",
  birthYear: 1993,
  birthplace: "Kosovo",
  movedToNorwayYear: 1999,
  location: "Oslo, Norway",
  timezone: "CET / CEST",
  languages: [
    { name: "Norwegian", level: "Native-level (lived in Norway since age 6; fully fluent spoken & written, exceeds B2/C1 requirements)" },
    { name: "English", level: "Fluent" },
    { name: "Albanian", level: "Native" },
  ],
  education: [
    "Bachelor's degree in Informatics - Design and Development of IT Systems, Østfold University College",
    "Bachelor's degree in Marketing and Brand Management, Kristiania University College",
  ],
  contact: {
    email: "blendi.maliqi93@gmail.com",
    phone: "+47 415 896 21",
    linkedin: "https://www.linkedin.com/in/blendimaliqi/",
    linkedinHandle: "linkedin.com/in/blendimaliqi",
    github: "https://github.com/blendimaliqi",
    website: "https://blendimaliqi.com",
    contactPage: "/contact",
  },
  personal:
    "Blendi is a positive and sociable person who enjoys working in teams and is equally effective independently. He has a passion for creating user-friendly solutions and continuously learning new technologies. In his spare time, he enjoys strength training, playing guitar, and competitive gaming (especially League of Legends, where he is an AD carry main who peaked Diamond).",
  approach:
    'His dream is to produce solutions that people genuinely need and that make their lives easier. He is curious about others\' viewpoints and enjoys sharing knowledge across development teams. In his day-to-day engineering workflow, Blendi rarely writes routine code by hand anymore. Instead, he orchestrates modern AI coding agents and models like Claude and Google\'s Gemini using custom skills, rules, MCP integrations, and structured workflows. To maintain high engineering quality (avoiding sloppy "vibe coding"), he maps the codebase up front, uses interactive "grill-me" design interviews to surface trade-offs before implementation, challenges plans to catch weak spots early, and applies strong architectural ownership, testing, and code review across the stack.',
  ventures: [
    {
      title: "SB Solutions",
      description: "Co-founder & Fullstack Developer",
      shortDescription:
        "Consulting company and digital tools helping Norwegian businesses with Skattefunn and innovation grants",
      content:
        "Co-founded a consulting company helping Norwegian businesses with innovation grants, with a focus on Skattefunn (Norway's tax deduction scheme for R&D). Responsible for the technical side: built and maintain sbsolutions.no and client-facing applications that help companies from startups to publicly listed firms track R&D work, structure technical documentation, and stay compliant — with a focus on proper technical descriptions and no lock-in contracts.",
      technologies: "Next.js, React, TypeScript, Tailwind CSS",
      logo: "/sbsolutions.png",
      startDate: "Nov 2025",
      endDate: "Present",
      websiteUrl: "https://sbsolutions.no",
    },
  ] satisfies WorkExperience[],
  positioningGuidance: [
    "Describe Blendi as a fullstack developer with substantial experience in both backend and frontend development. Do not label him as frontend-heavy, backend-focused, or as a specialist in only one side of the stack.",
    "When summarizing his technical profile, present his .NET/C#, API, database, and Azure experience alongside his React/TypeScript frontend experience with balanced emphasis.",
    "His former Frontend Advocate role at Omegapoint was an additional internal responsibility and should not be presented as defining his overall or current specialization.",
    "Emphasize that his current Multiconsult role spans backend services, frontend applications, cloud infrastructure, Azure AI Foundry integration, and shared engineering practices.",
    "When asked about his AI experience, highlight his production work at Multiconsult setting up Azure AI Foundry infrastructure and building multimodal field-inspection (befaring) features (hands-free voice-to-form capture and one-tap photo autofill), as well as his structured AI-assisted engineering workflow.",
    "Do not exaggerate beyond the experience and skill levels provided in the knowledge base.",
  ],
} as const;
