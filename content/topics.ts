import type { CaseStudy, Faq } from "./types";

/**
 * Expertise hub pages. Each targets one search intent, answers it in the
 * first paragraph, and links to the case studies that prove it. First
 * person, facts from real projects only, no client names, no metrics.
 */
export type Topic = {
  slug: string;
  /** Page <title> before the " | Anurag Singh" suffix. Keep it ≤ 45 characters. */
  title: string;
  h1: string;
  /** 150-160 characters. */
  description: string;
  intro: readonly string[];
  sections: readonly { heading: string; items: readonly string[] }[];
  /** Which case studies this page lists. */
  matches: (c: CaseStudy) => boolean;
  faqs: readonly Faq[];
};

const has = (c: CaseStudy, ...names: string[]) => c.stack.some((s) => names.some((n) => s.toLowerCase().includes(n.toLowerCase())));

export const topics: readonly Topic[] = [
  {
    slug: "flutter-developer",
    title: "Freelance Flutter Developer in Mumbai",
    h1: "Freelance Flutter developer in Mumbai",
    description:
      "I'm Anurag Singh, a freelance Flutter developer in Mumbai. Companies hire me by project or hourly to build, rescue and extend production Flutter apps.",
    intro: [
      "I'm Anurag Singh, a freelance Flutter developer and Module Lead based in Mumbai, India. I've built and shipped production Flutter apps for payments, KYC onboarding, digital gold investing, patient monitoring, fleet logistics, education, salons and airport retail, on Android, iOS, Windows and the web.",
      "Flutter is my default for cross-platform mobile work: one Dart codebase, native performance, and Kotlin or Swift only where a feature needs the device directly.",
    ],
    sections: [
      {
        heading: "What I build with Flutter",
        items: [
          "Consumer apps with payments, KYC, wallets, chat, maps and push notifications.",
          "Enterprise apps for field teams: trip authorisation with background GPS, attendance with face capture and geo-fencing, HR self-service.",
          "Native Android modules in Kotlin and iOS modules in Swift, bridged into Flutter with platform channels and Pigeon.",
          "Kiosk and desktop apps that lock the device, talk to serial-port hardware, take card payments and print receipts.",
          "Offline-first apps that queue data locally with Hive, SQLite or Drift and sync when the connection returns.",
        ],
      },
      {
        heading: "How I structure a Flutter app",
        items: [
          "Feature-first Clean Architecture: presentation, domain and data layers per feature, with a domain layer that has no Flutter or networking imports.",
          "Riverpod with code generation for new apps, Bloc where a team already uses it, and GetX or Provider when I'm maintaining an existing codebase.",
          "GoRouter with auth and permission guards, so access rules live in one place instead of in every screen.",
          "Dio with auth, logging, error and connectivity interceptors; freezed and json_serializable for models; secure storage for tokens.",
          "Separate development, staging and production flavours, with analysis, tests and builds running in CI.",
        ],
      },
    ],
    matches: (c) => has(c, "Flutter"),
    faqs: [
      {
        question: "Can I hire you as a freelance Flutter developer?",
        answer:
          "Yes. I take freelance Flutter work by project or by the hour: new apps, taking over an existing codebase, or adding features. Send a short brief through my hire page, WhatsApp or email and I'll reply with questions or a written proposal.",
      },
      {
        question: "Which state management do you use in Flutter?",
        answer:
          "Riverpod with code generation for most new apps, because it keeps state testable and dependencies explicit. I use Bloc when a team already standardises on it, and I maintain GetX and Provider codebases without forcing a rewrite.",
      },
      {
        question: "Can a Flutter app use native Android and iOS features?",
        answer:
          "Yes. I write native modules in Kotlin and Swift for things like background sensors, NFC and device hardware, and bridge them into Flutter with platform channels or Pigeon for type-safe calls.",
      },
      {
        question: "Do you build Flutter apps for desktop and kiosks?",
        answer:
          "Yes. I've built a Flutter self-service kiosk that runs locked on Android tablets and Windows, scans travel documents, takes card payments on a POS terminal and prints receipts, and a Flutter desktop app for debugging mobile apps.",
      },
      {
        question: "Do you work on existing Flutter codebases?",
        answer:
          "Yes. A lot of my work is taking over or extending an existing Flutter app: stabilising it, adding features, and moving it towards a cleaner architecture one feature at a time rather than in a risky rewrite.",
      },
    ],
  },
  {
    slug: "react-native-developer",
    title: "Freelance React Native Developer, Mumbai",
    h1: "Freelance React Native and React developer",
    description:
      "I'm Anurag Singh, a freelance React Native and React developer in Mumbai. I build Expo apps, React web apps and shared-code monorepos, by project or hourly.",
    intro: [
      "I'm Anurag Singh, a freelance React Native and React developer based in Mumbai, India. I build Expo apps for iOS and Android, React web apps, and monorepos where both share the same business logic, types and validation.",
      "I choose React Native when a team or codebase is already React-based, and Flutter for most other cross-platform builds. Either way, the goal is one set of business rules, not two.",
    ],
    sections: [
      {
        heading: "What I build with React Native and React",
        items: [
          "Expo apps with Expo Router, secure storage, biometric login, push notifications and native modules where needed.",
          "React web apps with React 19, Vite, Tailwind CSS and shadcn/ui, including dense admin consoles with AG Grid and TanStack Table.",
          "Operations dashboards for payments, KYC review, reconciliation, fraud alerts, bookings and reporting.",
          "Next.js sites with static export, structured data and fast loading, like this portfolio.",
        ],
      },
      {
        heading: "How I share code between web and mobile",
        items: [
          "pnpm and Turborepo monorepos with shared packages for business logic, types, utilities and cross-platform UI primitives.",
          "TanStack Query for server state, React Hook Form with Zod for validation, and Zustand for app state, identical on web and mobile.",
          "Typed API clients generated from an OpenAPI spec, so both apps are checked against the real API at compile time.",
          "Screens written per platform: dense grids on the web, quick taps on mobile, on top of the same shared logic.",
        ],
      },
    ],
    matches: (c) => has(c, "React Native", "React", "Expo"),
    faqs: [
      {
        question: "Can I hire you as a freelance React Native developer?",
        answer:
          "Yes. I take freelance React Native and React work by project or by the hour, from a new Expo app to features and fixes on an existing one. Send a short brief through my hire page, WhatsApp or email.",
      },
      {
        question: "Flutter or React Native: which do you recommend?",
        answer:
          "It depends on the team. If the company already has React web developers and wants to share logic with a web app, I use React Native with Expo in a monorepo. For most other cross-platform apps I use Flutter.",
      },
      {
        question: "Can a React Native app share code with a React web app?",
        answer:
          "Yes. I set up monorepos where business logic, types, API access and form validation live in shared packages used by both the Expo app and the React web app, while each platform keeps its own screens.",
      },
      {
        question: "Do you use Expo or bare React Native?",
        answer:
          "Expo with Expo Router for new apps, because it handles builds, updates and most native APIs well. I add custom native code only when a feature needs something Expo doesn't provide.",
      },
    ],
  },
  {
    slug: "full-stack-developer",
    title: "Freelance Full-Stack Developer for Apps",
    h1: "Freelance full-stack developer for mobile products",
    description:
      "I'm Anurag Singh, a freelance full-stack developer in Mumbai. I build the API, admin panel and mobile app in NestJS, Node.js, Django, Laravel, React, Flutter.",
    intro: [
      "I'm Anurag Singh, a freelance full-stack developer based in Mumbai, India. On most projects I build the whole product: the API, the admin console the business runs on, and the mobile app customers use.",
      "My backends are in NestJS, Node.js with Express, Django REST Framework and Laravel, on PostgreSQL or MySQL, with React for admin consoles and Flutter or React Native for mobile.",
    ],
    sections: [
      {
        heading: "What I build end to end",
        items: [
          "Money-moving systems with idempotency keys, state machines, signed payment webhooks and append-only audit logs.",
          "Multi-tenant SaaS platforms where every query is scoped to an organisation, with a super-admin above them.",
          "Location-aware platforms on PostGIS, and attendance systems with face recognition and geo-fencing.",
          "AI features as separate FastAPI services next to a NestJS modular monolith, so each can ship on its own.",
        ],
      },
      {
        heading: "How I keep the stack in sync",
        items: [
          "API contracts first: an OpenAPI spec or shared Zod schemas that the server, the admin and the app all use.",
          "CI that fails when generated contracts drift, plus integration tests against real databases rather than mocks.",
          "Role-based access in the API and the admin, with permissions the server can change without an app release.",
          "Docker Compose for local and production parity, health checks, and deploys from GitHub Actions.",
        ],
      },
    ],
    matches: (c) => has(c, "NestJS", "Node.js", "Django", "Laravel", "PHP", "FastAPI", "Firebase"),
    faqs: [
      {
        question: "Can I hire you as a freelance full-stack developer?",
        answer:
          "Yes. I take freelance full-stack projects by project or by the hour: the API, the admin panel and the mobile app, or any one of them. Send a short brief through my hire page, WhatsApp or email.",
      },
      {
        question: "Which backend technologies do you use?",
        answer:
          "NestJS and Node.js with Express for TypeScript backends, Django REST Framework for Python, and Laravel for PHP, with PostgreSQL, MySQL, Redis and Prisma. I pick based on the team and the problem, not habit.",
      },
      {
        question: "Can you build the API, the admin panel and the mobile app?",
        answer:
          "Yes. Most of my independent projects are exactly that: one API, a React admin console for the operations team, and a Flutter or React Native app for customers, designed against the same contract.",
      },
      {
        question: "How do you handle payments safely?",
        answer:
          "Every money-moving operation gets an idempotency key and a state machine, payment webhooks are signature-verified, and an append-only audit log records who did what. That way a retry or a duplicate callback can never charge or pay out twice.",
      },
    ],
  },
];

export const getTopic = (slug: string) => topics.find((t) => t.slug === slug);
