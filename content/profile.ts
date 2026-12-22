import type { ExternalLink } from "./types";

export const profile = {
  name: "Anurag Singh",
  alternateName: "Anurag Sunil Singh",
  role: "Senior Software Engineer and Module Lead",
  /** Shown in the homepage H1: the hiring search intent comes first. */
  headlineRole: "mobile app developer in Mumbai: Android, iOS, Flutter and React Native, available for new projects",
  location: "Mumbai, India",
  workMode: "On-site or remote",
  education: "BE IT, CGPA 9.46",
  email: "annurag2402@gmail.com",
  headline: ["Apps for", "every screen.", "Teams that", "ship them."],
  intro:
    "I'm Anurag, a Mumbai-based developer with about three years across Flutter, React Native, native Android and iOS, React and Node.js. Startups and growing companies hire me to build new apps, rescue existing ones, and ship the API and admin panel behind them.",
  /** Third-person definition: the passage search engines and AI assistants quote. */
  about: [
    "I'm Anurag Singh, a Senior Software Engineer and Module Lead based in Mumbai, India. I build mobile applications natively for Android (Kotlin, Jetpack Compose) and iOS (Swift, SwiftUI, UIKit) and cross-platform with Flutter and React Native, along with the web apps and APIs behind them, and I lead the teams that ship them. I also take on projects for companies in India and abroad, fixed-scope or hourly.",
    "Today I lead mobile and web engineering for a 13-person team of developers, QA engineers and designers, working on enterprise supply-chain software built on IBM Sterling OMS. Before that I grew from intern to Senior Software Developer, architecting a Flutter payments wallet with NFC and QR, a KYC onboarding app with Plaid and Onfido, and a HealthTech patient-monitoring app with offline-first sync.",
    "Alongside my full-time roles I've shipped commerce, jobs and booking apps for independent clients on Google Play, and I created DevLens, an open-source, local-first debugger for Flutter, iOS and Android apps. I hold a Bachelor of Engineering in Information Technology from Xavier Institute of Engineering, Mumbai.",
  ],
  employer: { name: "Buildnetic" },
  jobTitle: "Senior Software Engineer and Module Lead",
  city: "Mumbai",
  countryCode: "IN",
  knowsAbout: [
    "Flutter", "Dart", "React Native", "Android development", "Kotlin", "Jetpack Compose", "iOS development", "Swift", "SwiftUI",
    "React", "Next.js", "TypeScript", "Node.js", "Firebase", "IBM Sterling OMS", "Clean Architecture", "Mobile CI/CD",
    "Technical leadership", "FinTech", "HealthTech", "Supply chain management software",
  ],
  /** Availability for new work, shown in the hero, contact, hire page and llms.txt. Owner decisions: no rates, and no "freelance" wording. */
  freelance: {
    status: "Available for new projects",
    detail: "Project-based or hourly. Remote worldwide, or on-site in Mumbai.",
  },
  /** WhatsApp in international format, digits only, for wa.me links. Owner-approved for public use. */
  whatsapp: { number: "919004498999", display: "+91 90044 98999" },
  now: {
    title: "Module Lead at Buildnetic",
    detail: "Leading mobile and web engineering for a 13-person team.",
  },
  orbit: ["Flutter", "React Native", "Swift", "Kotlin", "React"],
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/annuragsingh/" },
    { label: "GitHub", href: "https://github.com/Annurag-24" },
  ] satisfies ExternalLink[],
} as const;

/**
 * Public profiles on hiring platforms. Not shown as buttons on the page; they go
 * into Person.sameAs and rel="me" so search engines and AI assistants can tell
 * these profiles belong to the same Anurag Singh. `inText: false` keeps a URL out
 * of llms.txt and Markdown (Truelancer's path contains a word the owner keeps off
 * the site's copy).
 */
export const hiringProfiles = [
  { label: "Twine", href: "https://www.twine.net/annuragsingh", inText: true },
  { label: "Contra", href: "https://contra.com/anurag_singh_01z2cl22", inText: true },
  { label: "Truelancer", href: "https://www.truelancer.com/freelancer/anuragsingh191518", inText: false },
] as const;

/** Headshot used on the page and as the Person image in structured data. */
export const photo = {
  src: "/anurag-singh.jpg",
  small: "/anurag-singh-480.webp",
  avatar: "/anurag-singh-96.webp",
  width: 800,
  height: 800,
  alt: "Anurag Singh, mobile app developer and engineering lead in Mumbai",
} as const;

export const site = {
  url: "https://annurag-24.github.io",
  name: "Anurag Singh",
  /** 50-60 characters, name and core keywords first. */
  title: "Anurag Singh | Mobile App Developer for Hire, Mumbai",
  /** About 155 characters, with a call to action. */
  description:
    "I'm Anurag Singh, a mobile app developer in Mumbai, available for new projects. I build native Android, iOS, Flutter and React Native apps and their APIs.",
  locale: "en_IN",
  /** Bump when content changes: feeds the visible date, sitemap and schema. */
  lastUpdated: "2026-12-22",
  /** IndexNow key: the file public/<key>.txt proves ownership to Bing and other engines. */
  indexNowKey: "15af29d8a5333d06ece0834884ef0a3d",
} as const;

export const ticker = {
  stack: ["Flutter", "React Native", "Kotlin", "Swift", "React", "Next.js", "TypeScript", "Node.js", "Firebase", "IBM Sterling OMS"],
  process: ["Listen", "Plan", "Build", "Review", "Test", "Ship", "Repeat"],
} as const;
