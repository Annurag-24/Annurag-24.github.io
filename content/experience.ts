import type { Role, SideRole } from "./types";

export const roles: readonly Role[] = [
  {
    id: "buildnetic-module-lead",
    period: "Aug 2026 to now",
    title: "Module Lead",
    company: "Buildnetic",
    location: "Remote",
    current: true,
    highlights: [
      "Lead mobile and web engineering: Flutter, Kotlin with Jetpack Compose, Swift with SwiftUI, and React with TypeScript.",
      "Set modular architecture standards and guide native versus cross-platform decisions.",
      "Enterprise supply chain on IBM Sterling OMS: inventory search and shipment lifecycle workflows.",
      "Coordinate Google Play and App Store releases and production troubleshooting.",
    ],
  },
  {
    id: "buildnetic-mobile-lead",
    period: "Jan to Aug 2026",
    title: "Mobile Lead",
    company: "Buildnetic",
    location: "Singapore",
    highlights: [
      "Led mobile delivery across client projects in React Native (Expo).",
      "Guided developers, reviewed code and worked directly with clients on requirements.",
    ],
  },
  {
    id: "rite-senior",
    period: "May 2025 to Jan 2026",
    title: "Senior Software Developer",
    company: "Rite Technologies",
    location: "Mumbai",
    highlights: [
      "Architected the Flutter payments platform: wallet, NFC and QR.",
      "Wrote Clean Architecture guidelines for the web, Flutter and native Android team.",
      "Added automated signing, staged rollouts and release notes to CI/CD with GitHub Actions and Fastlane.",
    ],
  },
  {
    id: "rite-sde",
    period: "May 2024 to May 2025",
    title: "Software Development Engineer",
    company: "Rite Technologies",
    location: "Mumbai",
    highlights: [
      "Built the Plaid and Onfido FinTech app and the HealthTech patient-monitoring app.",
      "Improved UI performance with widget-tree refactoring and lazy loading, shipping on two-week sprints.",
    ],
  },
  {
    id: "rite-intern",
    period: "Nov 2023 to May 2024",
    title: "Software Engineer Intern",
    company: "Rite Technologies",
    location: "Mumbai",
    highlights: [
      "REST and Firebase integrations for FinTech and HealthTech pilots, plus faster app start-up.",
      "Test-first unit and widget tests on payment and authentication modules.",
    ],
  },
];

export const sideRoles: readonly SideRole[] = [
  { title: "Mobile Application Developer", org: "VDigitalize, freelance", detail: "Cross-platform apps, Next.js sites and Laravel APIs.", period: "Jan 2025 to Jan 2026" },
  { title: "Android Developer", org: "Webpie-Tech, freelance", detail: "Two Android apps with payment integration.", period: "Oct 2024 to Mar 2025" },
  { title: "Cyber Security Intern", org: "MAHEN Technologies", detail: "Vulnerability assessment and security monitoring.", period: "Aug 2023 to Jul 2024" },
];

export const education = {
  degree: "Bachelor of Engineering, Information Technology",
  school: "Xavier Institute of Engineering, Mumbai",
  period: "2020 to 2024",
  cgpa: "9.46",
} as const;
