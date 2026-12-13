import type { ExternalLink } from "./types";

export const profile = {
  name: "Anurag Singh",
  alternateName: "Anurag Sunil Singh",
  role: "Senior Software Engineer and Module Lead",
  location: "Mumbai, India",
  workMode: "On-site or remote",
  education: "BE IT, CGPA 9.46",
  email: "annurag2402@gmail.com",
  headline: ["Apps for", "every screen.", "Teams that", "ship them."],
  intro:
    "I'm Anurag, a Mumbai-based engineer with about four years across Flutter, React Native, native Android and iOS, React and Node.js. I build FinTech, HealthTech and supply-chain products, and lead the people who ship them.",
  /** Third-person definition: the passage search engines and AI assistants quote. */
  about: [
    "Anurag Singh is a Senior Software Engineer and Module Lead based in Mumbai, India. He builds mobile and web applications with Flutter, React Native, native Android (Kotlin) and iOS (Swift), React, Next.js and Node.js, and leads the teams that ship them.",
    "At Buildnetic he leads mobile and web engineering for a 13-person team of developers, QA and designers, working on enterprise supply-chain software built on IBM Sterling OMS. Before that, at Rite Technologies, he grew from intern to Senior Software Developer, architecting a Flutter payments wallet with NFC and QR, a KYC onboarding app with Plaid and Onfido, and a HealthTech patient-monitoring app with offline-first sync.",
    "Alongside his full-time roles he has shipped commerce, jobs and booking apps for independent clients on Google Play, and created DevLens, an open-source, local-first debugger for Flutter, iOS and Android apps. He holds a Bachelor of Engineering in Information Technology from Xavier Institute of Engineering, Mumbai.",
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

/** Headshot used on the page and as the Person image in structured data. */
export const photo = {
  src: "/anurag-singh.jpg",
  small: "/anurag-singh-480.webp",
  width: 800,
  height: 800,
  alt: "Anurag Singh, Flutter and React Native engineering lead in Mumbai",
} as const;

export const site = {
  url: "https://annurag-24.github.io",
  name: "Anurag Singh",
  /** 50-60 characters, name and core keywords first. */
  title: "Anurag Singh | Flutter, React Native & Web Engineering Lead",
  /** About 155 characters, with a call to action. */
  description:
    "Anurag Singh, Senior Software Engineer and Module Lead in Mumbai. Flutter, React Native, native mobile and React apps for FinTech and HealthTech. Get in touch.",
  locale: "en_IN",
  /** Bump when content changes: feeds the visible date, sitemap and schema. */
  lastUpdated: "2026-12-13",
  /** IndexNow key: the file public/<key>.txt proves ownership to Bing and other engines. */
  indexNowKey: "15af29d8a5333d06ece0834884ef0a3d",
} as const;

export const ticker = {
  stack: ["Flutter", "React Native", "Kotlin", "Swift", "React", "Next.js", "TypeScript", "Node.js", "Firebase", "IBM Sterling OMS"],
  process: ["Listen", "Plan", "Build", "Review", "Test", "Ship", "Repeat"],
} as const;
