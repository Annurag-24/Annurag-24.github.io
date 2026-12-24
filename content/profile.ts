import type { ExternalLink } from "./types";

export const profile = {
  name: "Anurag Singh",
  alternateName: "Anurag Sunil Singh",
  role: "Senior Software Engineer and Module Lead",
  /** First line of the homepage H1: who, and what role. */
  headlineRole: "Senior Software Engineer (Module Lead)",
  location: "Mumbai, India",
  workMode: "On-site or remote",
  education: "BE IT, CGPA 9.46",
  email: "annurag2402@gmail.com",
  /** Display line of the homepage H1. */
  headline: "Mobile and web products, built and led from first sprint to store release.",
  intro:
    "I'm Anurag, a Mumbai-based engineer with close to three years of native Android, native iOS and Flutter development, plus React and TypeScript on the web and working knowledge of React Native. As Module Lead I coordinate a 13-person team of mobile and web developers, QA engineers and designers on enterprise supply-chain and commerce software.",
  /** Career objective, shown in the hero card, contact section, FAQ and llms.txt. Stated by the owner. */
  openTo: "Open to senior engineering and technical leadership roles",
  /** Owner-approved wording. Dubai may be named only as a preference, never as a restriction. */
  relocation: "Open to international opportunities and relocation, subject to appropriate visa support.",
  relocationPreference: "Dubai, UAE is a relocation preference.",
  /** Third-person definition: the passage search engines and AI assistants quote. */
  about: [
    "I'm Anurag Singh, a Senior Software Engineer (Module Lead) based in Mumbai, India. Flutter is my strongest cross-platform specialisation, and I have hands-on professional experience building native Android in Kotlin (Jetpack Compose) and native iOS in Swift (SwiftUI, UIKit). I also work in React and TypeScript on the web and have working knowledge of React Native.",
    "At Buildnetic I coordinate a 13-member team (4 mobile, 4 web, 3 QA, 2 UI/UX) on enterprise B2B commerce and supply-chain order and inventory workflows. I lead client requirement workshops, turn them into module plans, estimates and sprints, review code across the Android, iOS and Flutter workstreams, and coordinate QA and releases. Before that I grew from intern to Senior Software Developer at Rite Technologies, helping build a FinTech Flutter app from its initial baseline with architecture reviewed by a CTO, and delivering native features on HealthTech and wearable apps.",
    "Alongside full-time roles I've published apps on Google Play across commerce, jobs and beauty services, and I created DevLens, an open-source, local-first debugger for Flutter, iOS and Android apps. I hold a Bachelor of Engineering in Information Technology from Xavier Institute of Engineering, Mumbai (CGPA 9.46 out of 10). I'm looking for senior engineering and technical leadership roles, and I'm open to international opportunities and relocation, subject to appropriate visa support.",
  ],
  employer: { name: "Buildnetic" },
  jobTitle: "Senior Software Engineer (Module Lead)",
  city: "Mumbai",
  countryCode: "IN",
  knowsAbout: [
    "Flutter", "Dart", "Android development", "Kotlin", "Jetpack Compose", "iOS development", "Swift", "SwiftUI",
    "React", "Next.js", "TypeScript", "Node.js", "Firebase", "Clean Architecture", "Mobile CI/CD",
    "Technical leadership", "Amazon API Gateway", "AWS Lambda", "Order management systems", "E-commerce", "FinTech", "HealthTech", "Supply chain management software",
  ],
  /** Availability for new work, shown in the hero, contact, hire page and llms.txt. Owner decisions: no rates, and no "freelance" wording. */
  freelance: {
    status: "Open to selected projects alongside my full-time role",
    detail: "Project-based or hourly. Remote worldwide, or on-site in Mumbai.",
  },
  /** WhatsApp in international format, digits only, for wa.me links. Owner-approved for public use. */
  whatsapp: { number: "919004498999", display: "+91 90044 98999" },
  now: {
    title: "Senior Software Engineer (Module Lead) at Buildnetic",
    detail: "Coordinating a 13-member team of mobile and web developers, QA engineers and designers.",
  },
  /** Quick facts beside the headshot. Every value restates content found elsewhere on the site. */
  facts: [
    { label: "Now", value: "Senior Software Engineer (Module Lead), Buildnetic" },
    { label: "Leading", value: "13 people: 4 mobile, 4 web, 3 QA, 2 UI/UX" },
    { label: "Experience", value: "Close to three years, intern to Module Lead" },
    { label: "Strongest", value: "Flutter, with native Android and iOS" },
    { label: "Web", value: "React and TypeScript" },
    { label: "Based in", value: "Mumbai, India (IST). Open to international opportunities and relocation, subject to appropriate visa support." },
  ],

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
  title: "Anurag Singh | Senior Mobile Engineer: Flutter, Android, iOS",
  /** About 155 characters, with a call to action. */
  description:
    "Anurag Singh is a Senior Software Engineer and Module Lead in Mumbai, India. He builds and leads Flutter, native Android and iOS apps in FinTech and HealthTech.",
  locale: "en_IN",
  /** Bump when content changes: feeds the visible date, sitemap and schema. */
  lastUpdated: "2026-12-24",
  /** IndexNow key: the file public/<key>.txt proves ownership to Bing and other engines. */
  indexNowKey: "15af29d8a5333d06ece0834884ef0a3d",
} as const;
