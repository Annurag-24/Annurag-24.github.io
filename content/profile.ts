import type { ExternalLink } from "./types";

export const profile = {
  name: "Anurag Singh",
  role: "Senior Software Engineer and Module Lead",
  location: "Mumbai, India",
  workMode: "On-site or remote",
  education: "BE IT, CGPA 9.46",
  email: "annurag2402@gmail.com",
  headline: ["Apps for", "every screen.", "Teams that", "ship them."],
  intro:
    "I'm Anurag, a Mumbai-based engineer with about four years across Flutter, React Native, native Android and iOS, React and Node.js. I build FinTech, HealthTech and supply-chain products, and lead the people who ship them.",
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

export const site = {
  url: "https://anurag-portfolio-lovat.vercel.app",
  title: "Anurag Singh | Senior Software Engineer and Module Lead",
  description:
    "Anurag Singh is a senior software engineer and module lead in Mumbai, building Flutter, React Native, native Android and iOS, and React apps for FinTech, HealthTech and supply chain.",
} as const;

export const ticker = {
  stack: ["Flutter", "React Native", "Kotlin", "Swift", "React", "Next.js", "TypeScript", "Node.js", "Firebase", "IBM Sterling OMS"],
  process: ["Listen", "Plan", "Build", "Review", "Test", "Ship", "Repeat"],
} as const;
