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
    title: "Hire a Flutter Developer in Mumbai",
    h1: "Hire a Flutter developer in Mumbai",
    description:
      "I'm Anurag Singh, a Flutter developer in Mumbai, available for new projects. Companies hire me to build, rescue and extend their production Flutter apps.",
    intro: [
      "I'm Anurag Singh, a Flutter developer and Module Lead based in Mumbai, India, available for new projects. I've built and shipped production Flutter apps for payments, KYC onboarding, digital gold investing, patient monitoring, fleet logistics, education, salons and airport retail, on Android, iOS, Windows and the web.",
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
    slug: "react-native-developer",
    kind: "service",
    label: "React Native",
    title: "Hire a React Native Developer, Mumbai",
    h1: "Hire a React Native and React developer",
    description:
      "I'm Anurag Singh, a React Native and React developer in Mumbai, available for new projects. I build Expo apps, React web apps and shared-code monorepos.",
    intro: [
      "I'm Anurag Singh, a React Native and React developer based in Mumbai, India, available for new projects. I build Expo apps for iOS and Android, React web apps, and monorepos where both share the same business logic, types and validation.",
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
        question: "Can I hire you for a React Native project?",
        answer:
          "Yes. I take on React Native and React work fixed-scope or by the hour, from a new Expo app to features and fixes on an existing one. Send a short brief through my hire page, WhatsApp or email.",
      },
      {
        question: "Do you work with clients outside Mumbai and India?",
        answer:
          "Yes. Most of my work is remote, with written updates, weekly demos and calls that overlap your working hours. For companies in Mumbai I can also meet on-site for workshops and planning.",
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
    kind: "service",
    label: "Full-stack",
    title: "Hire a Full-Stack Developer for Your App",
    h1: "Hire a full-stack developer for your app",
    description:
      "I'm Anurag Singh, a full-stack developer in Mumbai, available for new projects. I build the API, admin panel and app in NestJS, Django, Laravel, React, Flutter.",
    intro: [
      "I'm Anurag Singh, a full-stack developer based in Mumbai, India, available for new projects. On most projects I build the whole product: the API, the admin console the business runs on, and the mobile app customers use.",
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
        question: "Can I hire you for a full-stack project?",
        answer:
          "Yes. I take on full-stack projects fixed-scope or by the hour: the API, the admin panel and the mobile app, or any one of them. Send a short brief through my hire page, WhatsApp or email.",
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
  {
    slug: "mobile-app-developer-mumbai",
    kind: "service",
    label: "Mumbai app developer",
    title: "Mobile App Developer in Mumbai",
    h1: "Mobile app developer in Mumbai",
    description:
      "I'm Anurag Singh, a mobile app developer in Mumbai. I build native Android and iOS apps in Kotlin and Swift, or cross-platform in Flutter and React Native.",
    intro: [
      "I'm Anurag Singh, a mobile app developer based in Mumbai, India, available for new projects. I build Android and iOS apps for startups, small and mid-size companies and agencies: native in Kotlin and Swift, or cross-platform in Flutter and React Native, with the backend and admin panel the app needs.",
      "When you hire me you work directly with the developer who writes the code. There's no account manager in between, and I can meet on-site in Mumbai for kick-off and planning sessions.",
    ],
    sections: [
      {
        heading: "Android and iOS apps I build",
        items: [
          "Cross-platform apps in Flutter or React Native that ship to the Play Store and the App Store from one codebase.",
          "Native Android apps in Kotlin with Jetpack Compose and XML, and native iOS apps in Swift with SwiftUI and UIKit, when the product needs the best of each platform.",
          "Apps with payments, KYC, wallets, maps and background GPS, chat, push notifications and offline sync.",
          "Business apps for field teams, schools, salons, retail and networking organisations, each with its own admin panel.",
        ],
      },
      {
        heading: "What working with me looks like",
        items: [
          "A short brief, a call, then a written proposal with scope, milestones and what you'll see each week.",
          "Weekly demo builds you can install on your own phone, not just screenshots.",
          "Code in your repository from the first day, and Play Store and App Store accounts in your name.",
          "A proper handover at the end: documentation, a walkthrough and help with the first release.",
        ],
      },
    ],
    matches: (c) => has(c, "Flutter", "React Native", "Kotlin", "Swift"),
    faqs: [
      {
        question: "Who can build a mobile app for my business in Mumbai?",
        answer:
          "I can. I'm a mobile app developer based in Mumbai who builds Android and iOS apps end to end: the app, the API behind it and the admin panel your team uses. Send a short brief through my hire page, WhatsApp or email.",
      },
      {
        question: "Do you build both Android and iOS apps?",
        answer:
          "Yes. I usually build one Flutter or React Native codebase that ships to both stores, and write native Kotlin or Swift modules when a feature needs hardware such as NFC, background sensors or a card reader.",
      },
      {
        question: "Can we meet in person in Mumbai?",
        answer:
          "Yes. For companies in Mumbai I can meet on-site for the kick-off, planning sessions and the handover. Day-to-day work happens remotely with weekly demos.",
      },
      {
        question: "Why hire an independent developer instead of an app development company?",
        answer:
          "You talk directly to the person building your app, decisions are faster, and the code stays in your repository. For larger projects I can bring in other developers I've worked with, while staying your single point of contact.",
      },
    ],
  },
  {
    slug: "android-app-developer",
    kind: "service",
    label: "Android",
    title: "Hire an Android App Developer in Mumbai",
    h1: "Hire an Android app developer in Mumbai",
    description:
      "I'm Anurag Singh, an Android app developer in Mumbai. I build native Android apps in Kotlin and Jetpack Compose and publish them on Google Play, API included.",
    intro: [
      "I'm Anurag Singh, an Android app developer based in Mumbai, India, available for new projects. I write native Android in Kotlin, with Jetpack Compose and XML layouts, and I've published apps on Google Play for commerce, jobs and beauty-services businesses.",
      "I also work on Android inside larger products: native modules for background sensors and connected devices, and customer-app features for retail brands. When a project is better served by Flutter or React Native, I say so before we start.",
    ],
    sections: [
      {
        heading: "What I build on Android",
        items: [
          "Native Android apps in Kotlin with Jetpack Compose or XML, structured with MVVM and Clean Architecture.",
          "Background and device features: sensor collection, connected-device and wearable data, and offline-first storage that syncs when the network returns.",
          "Features inside existing customer apps, added without rewriting what already works.",
          "Firebase services where they fit: authentication, Firestore, Realtime Database, push notifications and Crashlytics.",
        ],
      },
      {
        heading: "How I deliver an Android app",
        items: [
          "REST API integration with clear error handling, and unit tests on the logic that matters.",
          "Code review on every change, with GitHub Actions running checks and builds.",
          "Google Play releases handled end to end, with the store account in your name.",
          "Defect triage with QA before each release, so the release candidate is clean.",
        ],
      },
    ],
    matches: (c) => has(c, "Kotlin", "Android", "Flutter", "React Native"),
    faqs: [
      {
        question: "Can I hire you as an Android developer in Mumbai?",
        answer:
          "Yes. I take on native Android work fixed-scope or by the hour: new apps, features on an existing app, or taking over a codebase. Send a short brief through my hire page, WhatsApp or email.",
      },
      {
        question: "Do you build Android apps in Kotlin or Flutter?",
        answer:
          "Both. I use Kotlin with Jetpack Compose when the app needs deep Android integration or you only need Android. I use Flutter or React Native when you need Android and iOS from one codebase. I'll recommend one after hearing your brief.",
      },
      {
        question: "Have you published Android apps on Google Play?",
        answer:
          "Yes. I've published Android apps on Google Play for commerce, jobs and beauty-services businesses, and handled store releases as part of larger teams.",
      },
      {
        question: "Can you add native Android features to my existing app?",
        answer:
          "Yes. I add features to existing Android apps, and I write native Kotlin modules for Flutter apps when a feature needs the device directly, such as background sensors.",
      },
    ],
  },
  {
    slug: "ios-app-developer",
    kind: "service",
    label: "iOS",
    title: "Hire an iOS App Developer in Mumbai",
    h1: "Hire an iOS app developer in Mumbai",
    description:
      "I'm Anurag Singh, an iOS app developer in Mumbai. I build native iPhone apps in Swift with SwiftUI and UIKit and ship them to the App Store, backend included.",
    intro: [
      "I'm Anurag Singh, an iOS app developer based in Mumbai, India, available for new projects. I write native iOS in Swift, with SwiftUI for new screens and UIKit where an existing app uses it, and I coordinate App Store releases.",
      "I've added native iOS features to customer apps for retail brands, and I write Swift modules that plug into Flutter apps when a feature needs the device. I'm an Android developer too, so I can keep both platforms consistent.",
    ],
    sections: [
      {
        heading: "What I build on iOS",
        items: [
          "Native iPhone apps in Swift with SwiftUI and UIKit, structured with MVVM and Clean Architecture.",
          "Features added to existing customer-facing iOS apps, reviewed against the app's current patterns.",
          "Swift modules and SDKs, including the iOS SDK of my open-source debugger DevLens.",
          "Firebase services such as authentication, Firestore, push notifications and Crashlytics.",
        ],
      },
      {
        heading: "How I deliver an iOS app",
        items: [
          "REST API integration and unit tests on the business logic.",
          "Fastlane and GitHub Actions for repeatable builds and releases.",
          "App Store submission and release, with the developer account in your name.",
          "Keeping iOS and Android behaviour the same, so users and your support team see one product.",
        ],
      },
    ],
    matches: (c) => has(c, "Swift", "iOS", "Flutter", "React Native"),
    faqs: [
      {
        question: "Can I hire you as an iOS developer in Mumbai?",
        answer:
          "Yes. I take on native iOS work fixed-scope or by the hour: new apps, features on an existing app, or fixes and releases. Send a short brief through my hire page, WhatsApp or email.",
      },
      {
        question: "Do you write native Swift or use Flutter for iOS?",
        answer:
          "Both. I use Swift when the app is iOS-first or needs deep platform integration. I use Flutter or React Native when you want iOS and Android from one codebase. I'll recommend one after hearing your brief.",
      },
      {
        question: "Do you use SwiftUI or UIKit?",
        answer:
          "SwiftUI for new screens, and UIKit when I'm working in an existing codebase that uses it. I don't force a rewrite.",
      },
      {
        question: "Can you handle App Store releases?",
        answer:
          "Yes. I set up Fastlane and CI for builds, prepare the release and coordinate the App Store submission, with the developer account in your name.",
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
      "Native Android and iOS or Flutter and React Native? A developer who builds in all four explains when each fits, from budget and team to device features.",
    intro: [
      "I'm Anurag Singh, and I build apps natively in Kotlin and Swift and cross-platform in Flutter and React Native, so I'm not selling one answer. The right choice depends on your product, your team and how much of the phone the app has to use.",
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
    slug: "app-developer-for-startups",
    kind: "service",
    label: "Startups",
    title: "App Developer for Startups: MVP to Launch",
    h1: "App developer for startups, from MVP to launch",
    description:
      "I'm Anurag Singh, an app developer for startups, based in Mumbai. I build your MVP end to end: the Flutter or React Native app, the API and the admin panel.",
    intro: [
      "I'm Anurag Singh, an app developer in Mumbai who builds MVPs for startups, end to end. That means the mobile app your customers use, the API behind it and the admin panel your team runs the business on, released to the Play Store and the App Store.",
      "I've built the app and the backend together for a digital gold platform, a carpooling platform, an attendance SaaS, a salon chain and a networking organisation's accounting app, so I know which parts of an MVP have to be solid from day one and which can wait.",
    ],
    sections: [
      {
        heading: "What your MVP includes",
        items: [
          "A Flutter or React Native app for Android and iOS, with sign-up, the core flow and push notifications.",
          "An API in NestJS, Node.js, Django or Laravel on PostgreSQL or MySQL, with a documented contract.",
          "A React admin panel for your team: users, content, orders, payments and reports.",
          "Payments, KYC, maps or chat if the product needs them, built so a retry can never charge a customer twice.",
          "Store listings, release builds and analytics, so you can launch and learn.",
        ],
      },
      {
        heading: "How I keep an MVP small and safe",
        items: [
          "We agree the one flow that proves the idea, and build that first.",
          "Weekly demo builds, so you can show investors and early users real progress.",
          "Clean Architecture and typed API contracts, so version two doesn't need a rewrite.",
          "Everything in your accounts: repository, cloud, Play Store and App Store.",
        ],
      },
    ],
    matches: (c) => has(c, "NestJS", "Django", "Node.js", "Laravel", "PHP") && has(c, "Flutter", "React Native"),
    faqs: [
      {
        question: "How do I find an app developer for my startup?",
        answer:
          "Look for someone who has shipped complete products, not only screens: ask for live apps, case studies and how they handle payments and releases. My case studies show the full set I've built for other products, and you can send me a brief to start.",
      },
      {
        question: "Can you build our MVP end to end?",
        answer:
          "Yes. I build the mobile app, the API and the admin panel, and release the app to both stores. If you already have part of it, such as a backend or a design, I build around what exists.",
      },
      {
        question: "How long does an MVP take?",
        answer:
          "It depends on the core flow and the integrations, such as payments or KYC. After a short brief and a call I send a written proposal with milestones and dates, and you see a working build every week.",
      },
      {
        question: "What happens after launch?",
        answer:
          "I can stay on for fixes and new features by the hour or on an ongoing basis, or hand over to your team with documentation and a walkthrough. The code is in your repository either way.",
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
      "Flutter or React Native? A developer who ships apps in both explains when each one fits, from team skills to native features and code sharing with a web app.",
    intro: [
      "I'm Anurag Singh, a Mumbai developer who builds production apps in both Flutter and React Native. Short answer: choose React Native if your team already writes React and wants to share code with a React web app; choose Flutter for most other cross-platform apps.",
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
      "I'm Anurag Singh, an app developer in Mumbai who works with startups, companies and agencies. Here is how I'd hire an app developer if I were on your side: write a short brief, check real shipped work, keep the code in your own accounts, and start with a small paid milestone.",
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
        heading: "How to check a developer",
        items: [
          "Ask for live apps or detailed case studies of work they built themselves, and what exactly their part was.",
          "Ask how they handle payments, security and releases to the Play Store and App Store.",
          "Ask to see code or an architecture explanation, not just screenshots.",
          "Talk to the person who will write the code, not only a salesperson.",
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
