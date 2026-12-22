import type { Faq } from "./types";

/**
 * The "hire me" page. Owner decisions: available for new projects (never the word
 * "freelance"), no rates or prices anywhere, contact by email, WhatsApp or the inquiry form.
 * First person, no client names, no metrics.
 */
export const hire = {
  slug: "hire-flutter-react-native-developer",
  /** ≤ 45 characters before the " | Anurag Singh" suffix. */
  title: "Hire a Mobile App Developer, Mumbai",
  h1: "Hire a mobile app developer: Android, iOS, Flutter and React Native",
  /** 150-160 characters. */
  description:
    "Hire Anurag Singh, a mobile app developer in Mumbai for native Android, iOS, Flutter and React Native, fixed-scope or hourly. Remote worldwide. Send your brief.",
  intro:
    "I'm Anurag Singh, a mobile app developer based in Mumbai, India. I build native Android in Kotlin, native iOS in Swift, and cross-platform apps in Flutter and React Native, plus the backend behind them. Startups, small and mid-size companies and agencies hire me to build new apps, take over existing ones, and add the backend and admin panel behind them, on a project or hourly basis, remotely or on-site in Mumbai.",
  services: [
    {
      title: "Build a new app",
      body: "An MVP or a full product as a native Android or iOS app, or in Flutter or React Native, with the API and admin panel it needs, published to the Play Store and the App Store under your developer account.",
    },
    {
      title: "Take over or rescue an existing app",
      body: "A native Android, native iOS, Flutter or React Native codebase another developer left behind: I stabilise it, fix crashes, update packages and SDKs, and keep shipping features.",
    },
    {
      title: "Add a feature to your app",
      body: "Payments with Razorpay or Stripe, KYC and bank linking, maps and background GPS, push notifications, chat, offline sync, or a native module in Kotlin or Swift.",
    },
    {
      title: "Backend and admin panel",
      body: "APIs in NestJS, Node.js, Django or Laravel, and React admin consoles for your operations team, with role-based access and audit logs where money or personal data is involved.",
    },
    {
      title: "Code and architecture review",
      body: "A written review of your app's architecture, security and release setup, with a prioritised plan your team can follow.",
    },
    {
      title: "White-label work for agencies",
      body: "I work as a contract developer under your agency's brand, on your client's codebase and in your tools.",
    },
  ],
  engagements: [
    {
      title: "Fixed-scope project",
      body: "We agree the scope, milestones and timeline in writing, and you pay per milestone as each one is delivered.",
    },
    {
      title: "Hourly",
      body: "For open-ended work, fixes and features on an existing app. I log time against tasks and send a weekly update.",
    },
    {
      title: "Ongoing support",
      body: "A monthly arrangement for maintenance, package and OS updates, store releases and small features.",
    },
  ],
  process: [
    { title: "Send me your brief", body: "Use the form below, WhatsApp or email. A few lines about the product, your users and your timeline are enough to start." },
    { title: "Short call", body: "We talk through what you need, what already exists and what success looks like. No cost and no obligation." },
    { title: "Written proposal", body: "You get the scope, milestones, timeline and a quote in writing, so there are no surprises later." },
    { title: "Build with weekly demos", body: "Work happens in your repository, with a demo or build you can try every week." },
    { title: "Launch and handover", body: "I publish to the stores under your accounts and hand over the source code, documentation and access." },
  ],
  guarantees: [
    "You own the code. It lives in your repository from day one.",
    "I'm happy to sign an NDA before you share details.",
    "Weekly updates you can read in two minutes.",
    "Documentation and a handover, so another developer can continue the work.",
  ],
  faqs: [
    {
      question: "How much does it cost to hire you?",
      answer:
        "It depends on the scope. Send me a short brief and I'll reply with a written quote, either fixed-price per milestone or hourly, whichever suits the work.",
    },
    {
      question: "Do you work on an hourly basis?",
      answer:
        "Yes. Hourly works well for fixes, features and ongoing work on an existing app. Larger new builds usually suit a fixed-scope project with milestones.",
    },
    {
      question: "Can you take over an app another developer built?",
      answer:
        "Yes. I start by reading the codebase and listing the risks, then stabilise the build and release process before adding features, so nothing breaks along the way.",
    },
    {
      question: "Do you sign NDAs, and who owns the code?",
      answer:
        "I sign NDAs, and you own everything I write for you. The code lives in your repository and apps are published under your developer accounts.",
    },
    {
      question: "Do you work with agencies?",
      answer:
        "Yes. I work as a white-label contract developer for agencies, on their client projects and in their tools.",
    },
    {
      question: "Which time zone do you work in?",
      answer:
        "I'm in Mumbai (IST) and work with teams in India and abroad. I schedule calls to overlap with your working hours.",
    },
  ] satisfies Faq[],
} as const;
