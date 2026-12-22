import type { ProcessStep, SkillGroup } from "./types";

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "mobile",
    title: "Mobile",
    summary: "Native Android and iOS, plus cross-platform Flutter and React Native: the right tool for each app.",
    items: ["Kotlin", "Jetpack Compose", "Android XML", "Swift", "SwiftUI", "UIKit", "Flutter", "Dart", "React Native (Expo)", "Platform channels", "MVVM", "Firebase", "FCM", "Crashlytics"],
  },
  {
    id: "web",
    title: "Web and API",
    summary: "Front ends that share a design system, APIs that stay documented.",
    items: ["React", "Next.js", "TypeScript", "Node.js", "Express", "PHP / Laravel", "PostgreSQL", "REST APIs"],
  },
  {
    id: "delivery",
    title: "Delivery",
    summary: "The shell that keeps a team moving.",
    items: ["Clean Architecture", "Code review", "Unit and widget tests", "GitHub Actions", "Fastlane", "Play Store releases", "App Store releases", "Agile sprints", "Estimation"],
  },
];

export const processSteps: readonly ProcessStep[] = [
  { title: "Listen", detail: "Run client requirement workshops and write down what the business actually needs." },
  { title: "Plan", detail: "Turn requirements into module plans, estimates, resourcing and sprint work." },
  { title: "Build and review", detail: "Pair on tricky features, review every pull request, untangle cross-team dependencies." },
  { title: "Test", detail: "Work defects through with QA until the release candidate is clean." },
  { title: "Ship", detail: "Coordinate Google Play and App Store releases and stay close for the first days live." },
];
