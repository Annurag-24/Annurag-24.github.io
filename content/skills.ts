import type { ProcessStep, SkillGroup } from "./types";

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "mobile",
    title: "Mobile",
    summary: "Flutter is my strongest cross-platform stack, alongside hands-on native Android and iOS. React Native is working knowledge.",
    items: ["Flutter", "Dart", "Flutter platform channels", "Kotlin", "Jetpack Compose", "Android XML", "Swift", "SwiftUI", "UIKit", "Android Studio", "Xcode", "React Native (working knowledge)"],
  },
  {
    id: "architecture",
    title: "Architecture and quality",
    summary: "How a module stays maintainable as a team grows around it.",
    items: ["Clean Architecture", "MVVM", "State management", "Modular design", "Code review", "Unit and widget tests", "Git", "GitHub Actions", "Fastlane", "CI/CD", "Release management"],
  },
  {
    id: "web",
    title: "Web, API and cloud",
    summary: "Front ends and the services behind them, with Firebase for mobile back ends.",
    items: ["React", "Next.js", "TypeScript", "Node.js", "Express", "PHP / Laravel", "PostgreSQL", "REST APIs", "Amazon API Gateway", "AWS Lambda", "Amazon CloudWatch", "SFCC OCAPI/SCAPI", "Firebase Auth", "Firestore", "Realtime Database", "FCM", "Crashlytics"],
  },
  {
    id: "delivery",
    title: "Delivery and domains",
    summary: "Running a multidisciplinary team, in the domains I have shipped in.",
    items: ["Requirements workshops", "Solution design", "Estimation", "Resource allocation", "Agile sprints", "Stakeholder communication", "Order management (OMS)", "Supply chain (SCM)", "FinTech", "HealthTech", "E-commerce"],
  },
];

export const processSteps: readonly ProcessStep[] = [
  { title: "Listen", detail: "Run client requirement workshops and write down what the business actually needs." },
  { title: "Plan", detail: "Turn requirements into module plans, estimates, resourcing and sprint work." },
  { title: "Build and review", detail: "Review implementation approaches and code, contribute to selected features, resolve cross-team dependencies." },
  { title: "Test", detail: "Work defects through with QA until the release candidate is clean." },
  { title: "Ship", detail: "Coordinate release readiness across mobile and web, and stay close for the first days live." },
];
