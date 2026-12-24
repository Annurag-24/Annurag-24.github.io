import type { Role, SideRole } from "./types";

export const roles: readonly Role[] = [
  {
    id: "buildnetic-module-lead",
    period: "Jan 2026 to now",
    title: "Senior Software Engineer (Module Lead)",
    company: "Buildnetic",
    location: "Mumbai",
    current: true,
    start: "2026-01",
    highlights: [
      "Coordinate technical execution and delivery across a 13-member team (4 mobile, 4 web, 3 QA, 2 UI/UX) building enterprise B2B commerce, supply-chain inventory and order workflows, and multi-role platforms.",
      "Lead client requirement workshops and turn business requirements into solution approaches, module plans, estimates and sprint work.",
      "Review implementation approaches and code across native Android (Kotlin), native iOS (Swift) and Flutter workstreams, resolve cross-team integration dependencies, and contribute code to selected mobile features.",
      "Coordinate defect analysis, QA validation and release readiness across mobile and web.",
    ],
    skills: ["Requirements workshops", "Estimation and sprint planning", "Code review", "QA and release coordination", "Kotlin", "Swift", "Flutter", "OMS and SCM workflows", "B2B commerce"],
  },
  {
    id: "rite-senior",
    period: "May 2025 to Jan 2026",
    title: "Senior Software Developer, Web and Mobile",
    company: "Rite Technologies",
    location: "Mumbai",
    start: "2025-05",
    end: "2026-01",
    highlights: [
      "Contributed to cross-platform module architecture, design reviews and implementation planning, with technical guidance for a group of up to six interns and four peer engineers.",
      "Built and reviewed native Android (Kotlin) and native iOS (Swift) features directly, alongside Flutter platform-channel integration work, and supported code reviews and troubleshooting across both native platforms.",
    ],
    skills: ["Kotlin", "Swift", "Flutter platform channels", "Design reviews", "Code review", "Mentoring"],
  },
  {
    id: "rite-sde",
    period: "May 2024 to May 2025",
    title: "Software Development Engineer",
    company: "Rite Technologies",
    location: "Mumbai",
    start: "2024-05",
    end: "2025-05",
    highlights: [
      "Helped build a FinTech Flutter application from its initial baseline, proposing the application structure and architecture approaches that a manager and the CTO reviewed.",
      "Delivered native Android (Kotlin) and iOS (Swift) features as an individual mobile developer on healthcare mobile applications and connected-device (wearable) mobile applications, alongside Flutter development, and mentored three developers on implementation and unit-testing approach.",
    ],
    skills: ["Flutter", "Kotlin", "Swift", "FinTech", "HealthTech and connected devices", "Unit testing", "Mentoring"],
  },
  {
    id: "rite-intern",
    period: "Nov 2023 to May 2024",
    title: "Software Engineering Intern, Mobile",
    company: "Rite Technologies",
    location: "Mumbai",
    start: "2023-11",
    end: "2024-05",
    highlights: [
      "Implemented Flutter mobile features and REST and Firebase integrations, and supported debugging, testing and release preparation.",
    ],
    skills: ["Flutter", "REST APIs", "Firebase", "Debugging and testing", "Release preparation"],
  },
];

export const sideRoles: readonly SideRole[] = [
  {
    title: "Published mobile applications",
    org: "Independent, concurrent with employment",
    detail: "Android and Flutter apps on Google Play across commerce, jobs and beauty services, plus native Android and iOS features for two jewellery retail brands (client names withheld).",
    period: "Alongside employment",
  },
];

export const education = {
  degree: "Bachelor of Engineering, Information Technology",
  school: "Xavier Institute of Engineering, Mumbai",
  period: "2020 to 2024",
  cgpa: "9.46",
} as const;
