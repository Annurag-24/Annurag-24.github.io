import type { CaseStudy, Faq } from "./types";

/**
 * Expertise hub pages. Each targets one search intent, answers it in the
 * first paragraph, and links to the case studies that prove it. First
 * person, facts from real projects only, no client names, no metrics.
 */
export type Topic = {
  slug: string;
  /** "service" pages sell a service; "guide" pages answer a buyer's question. */
  kind: "service" | "guide";
  /** Short label for footer links. */
  label: string;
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
    kind: "service",
    label: "Flutter",
    title: "Senior Flutter Developer, Mumbai",
    h1: "Senior Flutter developer in Mumbai",
    description:
      "Anurag Singh is a Senior Software Engineer in Mumbai. Flutter is his strongest stack: production apps in payments, HealthTech and more on Android and iOS.",
    intro: [
      "I'm Anurag Singh, a Senior Software Engineer (Module Lead) based in Mumbai, India, and Flutter is my strongest cross-platform stack. I've built and shipped production Flutter apps for payments, KYC onboarding, digital gold investing, patient monitoring, fleet logistics, education, salons and travel retail, on Android, iOS, Windows and the web.",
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
        question: "Can I hire you for a Flutter project?",
        answer:
          "Yes. I take on Flutter work fixed-scope or by the hour: new apps, taking over an existing codebase, or adding features. Send a short brief through my hire page, WhatsApp or email and I'll reply with questions or a written proposal.",
      },
      {
        question: "Can I hire a dedicated Flutter developer from India for my remote team?",
        answer:
          "Yes. I'm based in Mumbai and work remotely with teams in India and abroad. I can join your team on an ongoing basis for a set number of hours each week, attend your stand-ups, work in your repository and follow your review process, or own a defined piece of the app on my own.",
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
    slug: "full-stack-developer",
    kind: "service",
    label: "Full-stack and MVPs",
    title: "Full-Stack, React and MVP Developer",
    h1: "Full-stack developer for mobile and web products",
    description:
      "I'm Anurag Singh, a Senior Software Engineer in Mumbai. I build the API, React admin panel and mobile app together, from startup MVPs to business platforms.",
    intro: [
      "I'm Anurag Singh, a Senior Software Engineer (Module Lead) based in Mumbai, India. On most products I build the whole stack: the API, the React and TypeScript admin console the business runs on, and the Flutter or native mobile app customers use. I have working knowledge of React Native with Expo and use it where a team already builds in React.",
      "Alongside my role I take on selected projects, including startup MVPs, built end to end and released to the Play Store and the App Store.",
    ],
    sections: [
      {
        heading: "What I build end to end",
        items: [
          "Money-moving systems with idempotency keys, state machines, signed payment webhooks and append-only audit logs.",
          "Multi-tenant SaaS platforms where every query is scoped to an organisation, with a super-admin above them.",
          "React web apps and dense admin consoles in React and TypeScript, with Next.js sites using static export and structured data, like this portfolio.",
          "Location-aware platforms on PostGIS, and attendance systems with face recognition and geo-fencing.",
        ],
      },
      {
        heading: "What a startup MVP includes",
        items: [
          "A Flutter app for Android and iOS, with sign-up, the core flow and push notifications.",
          "An API in NestJS, Node.js, Django or Laravel on PostgreSQL or MySQL, with a documented contract.",
          "A React admin panel for your team: users, content, orders, payments and reports.",
          "Store listings, release builds and analytics, so you can launch and learn.",
        ],
      },
      {
        heading: "How I keep the stack in sync",
        items: [
          "API contracts first: an OpenAPI spec or shared Zod schemas that the server, the admin and the app all use.",
          "CI that fails when generated contracts drift, plus integration tests against real databases rather than mocks.",
          "Role-based access in the API and the admin, with permissions the server can change without an app release.",
          "We agree the one flow that proves the idea and build that first, with weekly demo builds and everything in your own accounts.",
        ],
      },
    ],
    matches: (c) => has(c, "NestJS", "Node.js", "Django", "Laravel", "PHP", "FastAPI", "Firebase", "React"),
    faqs: [
      {
        question: "Can you build the API, the admin panel and the mobile app?",
        answer:
          "Yes. Most of my project work is exactly that: one API, a React admin console for the operations team, and a Flutter app for customers, designed against the same contract.",
      },
      {
        question: "Can you build our startup MVP end to end?",
        answer:
          "Yes. I build the mobile app, the API and the admin panel, and release the app to both stores. If you already have part of it, such as a backend or a design, I build around what exists.",
      },
      {
        question: "Which backend technologies do you use?",
        answer:
          "NestJS and Node.js with Express for TypeScript backends, Django REST Framework for Python, and Laravel for PHP, with PostgreSQL, MySQL, Redis and Prisma. I pick based on the team and the problem, not habit.",
      },
      {
        question: "Do you build web apps in React?",
        answer:
          "Yes. React and TypeScript are my web stack, for admin consoles, dashboards and Next.js sites. I have working knowledge of React Native, so for mobile I usually recommend Flutter or native.",
      },
      {
        question: "How do you handle payments safely?",
        answer:
          "Every money-moving operation gets an idempotency key and a state machine, payment webhooks are signature-verified, and an append-only audit log records who did what. That way a retry or a duplicate callback can never charge or pay out twice.",
      },
    ],
  },
  {
    slug: "mobile-app-developer-mumbai",
    kind: "service",
    label: "Android and iOS",
    title: "Android and iOS Developer, Mumbai",
    h1: "Android and iOS app developer in Mumbai",
    description:
      "I'm Anurag Singh, a Senior Software Engineer in Mumbai. I build native Android apps in Kotlin, native iOS apps in Swift and cross-platform apps in Flutter.",
    intro: [
      "I'm Anurag Singh, a Senior Software Engineer (Module Lead) based in Mumbai, India, with professional experience in native Android and native iOS. I write Kotlin with Jetpack Compose on Android and Swift with SwiftUI and UIKit on iOS, and I build cross-platform apps in Flutter when one codebase for both stores is the better fit.",
      "Alongside my role I take on selected projects for startups, small and mid-size companies and agencies, remotely or on-site in Mumbai.",
    ],
    sections: [
      {
        heading: "What I build on Android and iOS",
        items: [
          "Native Android apps in Kotlin with Jetpack Compose or XML, and native iOS apps in Swift with SwiftUI and UIKit, structured with MVVM and Clean Architecture.",
          "Cross-platform apps in Flutter that ship to Google Play and the App Store from one codebase, with native Kotlin or Swift modules where a feature needs the device.",
          "Features added to existing customer-facing apps, reviewed against the app's current patterns, without rewriting what already works.",
          "Firebase services where they fit: authentication, Firestore, Realtime Database, push notifications and Crashlytics.",
        ],
      },
      {
        heading: "How I deliver a mobile app",
        items: [
          "REST API integration with clear error handling, and unit tests on the logic that matters.",
          "Code review on every change, with GitHub Actions and Fastlane for repeatable builds and releases.",
          "Google Play and App Store releases handled end to end, with the store accounts in your name.",
          "Defect triage with QA before each release, so the release candidate is clean.",
        ],
      },
    ],
    matches: (c) => has(c, "Flutter", "Kotlin", "Swift"),
    faqs: [
      {
        question: "Who can build a mobile app for my business in Mumbai?",
        answer:
          "I can. I'm a Senior Software Engineer based in Mumbai who builds Android and iOS apps end to end: the app, the API behind it and the admin panel your team uses. Send a short brief through the project form, WhatsApp or email.",
      },
      {
        question: "Do you build native apps or cross-platform?",
        answer:
          "Both. I use Kotlin or Swift when the app is single-platform or needs deep platform integration, and Flutter when you need Android and iOS from one codebase. I'll recommend one after hearing your brief.",
      },
      {
        question: "Do you use SwiftUI or UIKit, and Compose or XML?",
        answer:
          "SwiftUI and Jetpack Compose for new screens, and UIKit or XML when I'm working in an existing codebase that uses them. I don't force a rewrite.",
      },
      {
        question: "Can you add native features to my existing app?",
        answer:
          "Yes. I add features to existing Android and iOS apps, and I write native Kotlin or Swift modules for Flutter apps when a feature needs the device directly, such as background sensors.",
      },
      {
        question: "Can we meet in person in Mumbai?",
        answer:
          "Yes. For companies in Mumbai I can meet on-site for the kick-off, planning sessions and the handover. Day-to-day work happens remotely with weekly demos.",
      },
    ],
  },
  {
    slug: "native-vs-cross-platform-app",
    kind: "guide",
    label: "Native vs cross-platform",
    title: "Native or Cross-Platform App: How to Choose",
    h1: "Native or cross-platform app: how should you choose?",
    description:
      "Native Android and iOS or Flutter? A mobile engineer who works in Kotlin, Swift and Flutter explains when each fits, from budget and team to device features.",
    intro: [
      "I'm Anurag Singh, and I build apps natively in Kotlin and Swift and cross-platform mainly in Flutter, with working knowledge of React Native, so I'm not selling one answer. The right choice depends on your product, your team and how much of the phone the app has to use.",
      "In short: cross-platform suits most business apps that need both stores quickly. Native suits apps that are single-platform or lean hard on the device. Many projects mix the two.",
    ],
    sections: [
      {
        heading: "When cross-platform is the better choice",
        items: [
          "You need Android and iOS at the same time and want to maintain one codebase and one set of business rules.",
          "Your app is mostly screens, forms, lists, payments and API calls.",
          "Your team is small and you want a faster first release.",
          "Your company already has React developers, which points to React Native, or you want one UI across mobile, desktop and web, which points to Flutter.",
        ],
      },
      {
        heading: "When native is the better choice",
        items: [
          "The app is for one platform only, or the platforms need to look and behave differently.",
          "It depends on deep device features, such as background sensors, connected devices and wearables.",
          "You're adding features to an app that is already native.",
          "You want the newest platform features the day they ship.",
        ],
      },
      {
        heading: "The mixed approach",
        items: [
          "Build the app in Flutter, and write the few device-heavy features as native Kotlin and Swift modules bridged in. I did this for a HealthTech app with background sensors.",
          "Start cross-platform for the first release and move individual screens to native if the product needs it later.",
        ],
      },
    ],
    matches: (c) => has(c, "Kotlin", "Swift", "Flutter", "React Native"),
    faqs: [
      {
        question: "Is native or cross-platform cheaper?",
        answer:
          "Cross-platform usually needs less total effort when you need both Android and iOS, because the business logic is built once. A single-platform app can be just as economical native. I'd scope both against your brief.",
      },
      {
        question: "Can a cross-platform app use native features?",
        answer:
          "Yes. Flutter and React Native can call native Kotlin and Swift code. I've written native Android modules for background sensors and bridged them into a Flutter app.",
      },
      {
        question: "Can I start cross-platform and go native later?",
        answer:
          "Yes. You can move individual features to native modules over time instead of rewriting the app.",
      },
      {
        question: "Which do you recommend for a startup MVP?",
        answer:
          "Usually Flutter or React Native, so you reach both stores with one team. If the product depends on one platform's hardware, I'd start native on that platform.",
      },
    ],
  },
  {
    slug: "flutter-vs-react-native",
    kind: "guide",
    label: "Flutter vs React Native",
    title: "Flutter vs React Native: Which to Choose",
    h1: "Flutter or React Native: which should you choose for your app?",
    description:
      "Flutter or React Native? A mobile engineer who works mainly in Flutter explains when each one fits, from team skills to native features and web code sharing.",
    intro: [
      "I'm Anurag Singh, a Senior Software Engineer who works mainly in Flutter and has working knowledge of React Native, so treat this as a practical view, not a benchmark. Short answer: choose React Native if your team already writes React and wants to share code with a React web app; choose Flutter for most other cross-platform apps.",
      "Both produce fast Android and iOS apps from one codebase, and both can call native Kotlin and Swift code. The better choice usually depends on your team and your product, not on benchmarks.",
    ],
    sections: [
      {
        heading: "Choose Flutter when",
        items: [
          "You're starting fresh and nobody on the team is tied to React.",
          "The app needs a custom, consistent look on every device, or runs on kiosks, tablets and desktop as well as phones.",
          "You want one language, Dart, and one UI toolkit for the whole app, with strong tooling for tests.",
          "The app talks to hardware such as NFC, card readers, serial devices or background sensors, through native modules.",
        ],
      },
      {
        heading: "Choose React Native when",
        items: [
          "Your developers already write React and TypeScript for the web.",
          "You want the mobile app and a React web app to share business logic, types and validation in one monorepo.",
          "You want Expo's managed builds and over-the-air updates.",
          "Your hiring plan is built around JavaScript and TypeScript developers.",
        ],
      },
      {
        heading: "What matters less than people think",
        items: [
          "Raw performance: both are fast enough for almost every business app when the code is structured well.",
          "Access to native features: both call Kotlin and Swift through platform channels or native modules.",
          "Popularity: both are widely used and actively maintained. Architecture and testing decide maintainability far more than the framework.",
        ],
      },
    ],
    matches: (c) => has(c, "Flutter", "React Native"),
    faqs: [
      {
        question: "Is Flutter or React Native better for a startup?",
        answer:
          "For most startups starting from scratch I recommend Flutter, because one toolkit covers the whole UI and the app looks the same on every device. If the founders or the team already work in React, React Native with Expo is the better fit.",
      },
      {
        question: "Can I switch from React Native to Flutter later, or the other way round?",
        answer:
          "Yes, but it's a rewrite of the app layer. Keeping business rules in the API and a clean domain layer makes it smaller. It's usually better to pick based on your team now and structure the code well.",
      },
      {
        question: "Which one do you use?",
        answer:
          "Both. I use Flutter for most cross-platform apps and kiosks, and React Native with Expo when the app shares code with a React web app. My case studies include production apps in each.",
      },
      {
        question: "Can you help us decide?",
        answer:
          "Yes. Send a short brief about your team, product and timeline through my hire page, and I'll recommend one with reasons, then build it if you want me to.",
      },
    ],
  },
  {
    slug: "how-to-hire-an-app-developer",
    kind: "guide",
    label: "Hiring guide",
    title: "How to Hire an App Developer in India",
    h1: "How to hire an app developer in India",
    description:
      "How to hire an app developer in India: what to put in your brief, how to check past work, how to protect your code, and which way of working fits your project.",
    intro: [
      "I'm Anurag Singh, a Senior Software Engineer in Mumbai who also takes on selected projects. Here is how I'd hire an app developer if I were on your side: write a short brief, check real shipped work, keep the code in your own accounts, and start with a small paid milestone.",
      "This works whether you hire me or someone else.",
    ],
    sections: [
      {
        heading: "Before you contact anyone",
        items: [
          "Write a one-page brief: who the app is for, the one flow it must do well, platforms, integrations such as payments or KYC, and your deadline.",
          "Decide whether you need only the app, or also the API and an admin panel.",
          "Collect examples of apps you like and features you don't need yet.",
        ],
      },
      {
        heading: "How to check a developer's work",
        items: [
          "Ask for live apps or detailed case studies of work they built themselves, and what exactly their part was.",
          "Ask to see code or an architecture explanation, not just screenshots.",
          "Talk to the person who will write the code, not only a salesperson.",
          "For the interview questions that show how someone will work on your app (native or cross-platform, structure, releases, support), use the companion post linked under Related reading.",
        ],
      },
      {
        heading: "How to protect your project",
        items: [
          "Keep the repository, cloud accounts and store accounts in your company's name from day one.",
          "Agree milestones with something you can install and test at each one.",
          "Sign an NDA and an agreement that assigns the code to you.",
          "Plan the handover: documentation, a walkthrough and access to everything.",
        ],
      },
      {
        heading: "Ways to work together",
        items: [
          "Fixed scope: a written proposal with a defined result, milestones and dates. Best for an MVP or a clear feature.",
          "Hourly: flexible for changing requirements, code reviews and rescue work.",
          "Ongoing or dedicated: a set number of hours each week, working inside your team's process.",
        ],
      },
    ],
    matches: (c) => has(c, "Flutter", "React Native"),
    faqs: [
      {
        question: "Who can help me develop an app?",
        answer:
          "An independent app developer, a small studio or an agency. If you want to work directly with the person writing the code, I build Android and iOS apps with their API and admin panel from Mumbai, for clients in India and abroad.",
      },
      {
        question: "How much does it cost to hire an app developer in India?",
        answer:
          "It depends on scope, integrations and timeline, so I don't publish rates. Send a short brief and you'll get a written proposal with scope, milestones and the price for that project, fixed-scope or hourly.",
      },
      {
        question: "Should I hire a company or an independent developer?",
        answer:
          "A company can staff a large team quickly. An independent developer gives you direct contact with the person writing the code and fewer layers. For an MVP or a focused product, an experienced independent developer is often the faster option.",
      },
      {
        question: "How do I make sure I own the app's code?",
        answer:
          "Keep the repository and store accounts in your name from the first day, and sign an agreement that assigns the code to you. I work this way by default.",
      },
    ],
  },
];

export const getTopic = (slug: string) => topics.find((t) => t.slug === slug);
