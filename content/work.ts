import type { CaseStudy } from "./types";
import { freelanceCaseStudies } from "./work-freelance";

const coreCaseStudies: readonly CaseStudy[] = [
  {
    id: "payments",
    slug: "flutter-mobile-payments-wallet",
    title: "Mobile payments platform",
    domain: "FinTech",
    metaDescription:
      "How I architected a Flutter payments wallet with NFC tap-to-pay, QR payments, end-to-end encryption and a PCI DSS-aligned design. Case study by Anurag Singh.",
    summary:
      "I architected a Flutter wallet with NFC and QR payments, end-to-end encryption and a PCI DSS-aligned design.",
    role: "Architecture and Flutter lead for the wallet, NFC and QR flows.",
    stack: ["Flutter", "NFC", "QR", "Encryption"],
    mock: "payments",
    featured: true,
    page: {
      overview:
        "The mobile payments platform is a Flutter digital wallet that lets customers pay by tapping their phone over NFC or by scanning a QR code. I owned its architecture, from the first structure proposal I reviewed with the engineering leadership through to the payment flows that went into production.",
      challenge:
        "Payments leave no room for ambiguity. Every transaction has to be fast at the counter, safe on a device the company doesn't control, and traceable when something fails. The wallet needed two payment methods that behave very differently on Android and iOS, plus a security model strict enough to align with PCI DSS, the card industry's data security standard.",
      approach: [
        "Structured the app with Clean Architecture, so payment rules live in a pure Dart domain layer that can be tested without a device, a network or a card reader.",
        "Built NFC tap-to-pay and QR payments as separate flows behind one payment interface, so the checkout screen doesn't care which method the customer chose.",
        "Encrypted payment data end to end and kept sensitive values out of logs, crash reports and local storage, following PCI DSS-aligned design rules.",
        "Guided three Flutter developers on implementation and unit-testing approach, so the payment and authentication modules were covered by tests before release.",
      ],
      decisions: [
        {
          title: "Why Flutter",
          body: "One codebase for Android and iOS kept the payment logic identical on both platforms, which matters more in payments than almost anywhere else. Native code was used only where the device APIs demanded it.",
        },
        {
          title: "Why Clean Architecture",
          body: "Separating the domain from the UI and the platform made the riskiest code, the rules that move money, the easiest code to test and review.",
        },
      ],
    },
  },
  {
    id: "kyc",
    slug: "flutter-kyc-bank-linking-plaid-onfido",
    title: "Bank linking and KYC",
    domain: "FinTech",
    metaDescription:
      "How I built a Flutter FinTech onboarding flow with Plaid bank linking and Onfido KYC/AML checks on a GDPR-compliant Node.js API. Case study by Anurag Singh.",
    summary:
      "A production Flutter app with Plaid bank linking and Onfido KYC/AML checks, on a GDPR-compliant Node.js API.",
    role: "Flutter app, Plaid and Onfido integration, and the Node.js API layer.",
    stack: ["Flutter", "Plaid", "Onfido", "Node.js"],
    mock: "kyc",
    page: {
      overview:
        "This FinTech app onboards customers by verifying who they are and linking their bank account inside a single Flutter flow. I built the mobile app and its integrations with Plaid for bank linking and Onfido for identity (KYC) and anti-money-laundering (AML) checks, backed by a Node.js and Express API designed to comply with GDPR.",
      challenge:
        "Onboarding is where FinTech apps lose people. Identity checks and bank linking each involve a third-party flow, document capture and waiting for a result, and every extra step costs sign-ups. At the same time the data involved, identity documents and bank details, is some of the most sensitive personal data there is, so storage and access had to follow GDPR.",
      approach: [
        "Integrated Plaid Link so customers connect their bank in-app, with the API exchanging tokens server-side so bank credentials never touch the mobile app.",
        "Integrated Onfido document and identity verification, handling each result state (clear, needs review, rejected) with a clear next step for the customer.",
        "Built the Node.js and Express API layer that brokers both providers, keeping secrets on the server and personal data to the minimum each step needs.",
        "Designed the flow so a customer can leave and resume onboarding without repeating completed steps.",
      ],
      decisions: [
        {
          title: "Server-side token exchange",
          body: "Keeping provider secrets and access tokens on the API, not in the app, reduces what an attacker can extract from a device and keeps the app simpler to audit.",
        },
        {
          title: "Designing for GDPR from the start",
          body: "Deciding up front what is stored, where and for how long is far cheaper than retrofitting deletion and access rules after launch.",
        },
      ],
    },
  },
  {
    id: "monitoring",
    slug: "healthtech-patient-monitoring-offline-sync",
    title: "Real-time patient monitoring",
    domain: "HealthTech",
    metaDescription:
      "How I built native Android sensor modules and offline-first sync for a HealthTech patient-monitoring app, bridged into Flutter. Case study by Anurag Singh.",
    summary:
      "Native Android background-sensor modules with offline-first sync, bridged into Flutter through Pigeon.",
    role: "Native Android sensor modules, offline sync and the Flutter bridge.",
    stack: ["Flutter", "Kotlin", "Pigeon", "Offline-first"],
    mock: "vitals",
    page: {
      overview:
        "This HealthTech app collects patient readings from device sensors in the background and keeps them safe even when the phone loses its connection. I built the native Android sensor modules in Kotlin, the offline-first sync that queues readings until they can be delivered, and the type-safe bridge into the Flutter app using Pigeon.",
      challenge:
        "Health data can't simply be dropped when a network request fails. The app had to keep reading sensors while it wasn't on screen, which Android restricts heavily to save battery, and it had to store readings locally and sync them later without duplicates or gaps.",
      approach: [
        "Wrote the background sensor collection natively in Kotlin, where Android's background execution rules can be handled properly, instead of forcing it through a cross-platform plugin.",
        "Stored every reading locally first, then synced queued readings to the server when a connection returned, so connectivity never decides whether data is kept.",
        "Generated the Flutter-to-native interface with Pigeon, giving both sides type-checked method calls instead of hand-written, string-keyed platform channels.",
        "Kept the Flutter UI responsible only for display and user actions, with all collection and sync logic in the native and data layers.",
      ],
      decisions: [
        {
          title: "Native where it matters",
          body: "Flutter handles the interface well, but long-running background sensor work belongs in native code. Choosing per feature, not per app, kept both parts reliable.",
        },
        {
          title: "Offline-first, not offline-tolerant",
          body: "Writing locally first and syncing afterwards makes the network an optimisation rather than a dependency, which is the right default for medical data.",
        },
      ],
    },
  },
  {
    id: "oms",
    slug: "ibm-sterling-oms-order-management",
    title: "Order management on IBM Sterling OMS",
    domain: "Enterprise supply chain",
    metaDescription:
      "How I lead enterprise order management on IBM Sterling OMS: inventory search, shipment workflows and the apps around them. Case study by Anurag Singh.",
    summary:
      "Inventory search, shipment lifecycle workflows and integrations, alongside the mobile and web apps around them.",
    role: "Module lead across the mobile, web, QA and design workstreams.",
    stack: ["IBM Sterling OMS", "React", "TypeScript"],
    mock: "shipment",
    page: {
      overview:
        "I lead a module of enterprise supply-chain work built on IBM Sterling Order Management System (OMS), the platform large retailers use to track inventory and orders across warehouses, stores and carriers. My work covers inventory search, shipment lifecycle workflows and integration improvements, alongside the mobile and web applications that sit on top of them.",
      challenge:
        "Order management touches every part of a retail business. An order moves through inventory checks, allocation, picking, shipping and delivery, and each step can involve a different system. Changes have to be planned across mobile, web, QA and design together, because a gap in any one of them shows up as a stuck order.",
      approach: [
        "Turned client requirement workshops into module plans, estimates and sprint work for a 13-person team of mobile and web developers, QA engineers and designers.",
        "Worked on inventory search and shipment lifecycle workflows, the states an order passes through from allocation to delivery.",
        "Reviewed implementation approaches and code, and resolved integration dependencies between the mobile, web and OMS workstreams.",
        "Coordinated defect analysis, QA validation and release readiness across mobile and web.",
      ],
      decisions: [
        {
          title: "Lead and still build",
          body: "Staying hands-on in reviews and selected features keeps technical decisions grounded in the code the team actually ships.",
        },
        {
          title: "Plan across workstreams",
          body: "Planning mobile, web, QA and design as one module, not four queues, is what keeps integration problems from surfacing at release time.",
        },
      ],
    },
  },
  {
    id: "social",
    slug: "firebase-real-time-social-app",
    title: "Real-time social app",
    domain: "Consumer",
    metaDescription:
      "How I designed a real-time social app on Firebase, with Firestore, Realtime Database, Cloud Functions and a React web client. Case study by Anurag Singh.",
    summary:
      "Designed the Firebase backend with Firestore, Realtime Database and Cloud Functions, plus a React web client.",
    role: "Firebase backend design and the React web client.",
    stack: ["Firebase", "Cloud Functions", "React"],
    mock: "feed",
    page: {
      overview:
        "This consumer social app updates in real time as people post, react and message. I designed its Firebase backend, combining Cloud Firestore, the Realtime Database and Cloud Functions, and built the React web client that runs alongside the mobile app.",
      challenge:
        "Social features feel broken if they lag. Feeds, reactions and presence need to update instantly for everyone, while costs and security rules have to stay under control as usage grows. Each Firebase database is good at different things, so the data model had to put each kind of data in the right place.",
      approach: [
        "Used Cloud Firestore for structured, queryable data such as profiles and posts, and the Realtime Database for fast-changing state such as presence.",
        "Moved trusted logic, such as counters and notifications, into Cloud Functions so clients can't tamper with it.",
        "Wrote security rules alongside the data model, so access control was designed in rather than added later.",
        "Built a React web client on the same backend, so web and mobile users share one live feed.",
      ],
      decisions: [
        {
          title: "Two databases on purpose",
          body: "Firestore and the Realtime Database have different strengths and pricing. Splitting data by how it is read and written kept the app fast and the bill predictable.",
        },
        {
          title: "Logic on the server",
          body: "Anything that affects other users runs in Cloud Functions, which keeps the client simple and the data trustworthy.",
        },
      ],
    },
  },
  {
    id: "devlens",
    slug: "devlens-open-source-mobile-debugging-flutter-ios-android",
    title: "DevLens, open-source mobile debugger",
    domain: "Open source",
    metaDescription:
      "DevLens is my open-source, local-first debugger for Flutter, iOS and Android apps, with network, log, database and performance inspectors. By Anurag Singh.",
    summary:
      "An open-source, local-first desktop debugger for Flutter, iOS and Android apps, with SDKs for all three platforms.",
    role: "Creator and maintainer: desktop app, protocol and all three SDKs.",
    stack: ["Flutter", "Dart", "Kotlin", "Swift", "WebSockets"],
    mock: "inspector",
    repository: {
      url: "https://github.com/Annurag-24/devlens",
      license: "Apache-2.0",
      languages: ["Dart", "Kotlin", "Swift"],
    },
    page: {
      overview:
        "DevLens is an open-source, local-first platform for debugging and inspecting mobile apps built with Flutter, native iOS or native Android. I created it and maintain it. A desktop app shows network traffic, logs, database queries, performance and device state from a running app in real time, with no cloud backend required.",
      challenge:
        "Mobile teams rarely debug one platform at a time. A Flutter app talks to native modules, and a company often ships native iOS and Android apps next to it, yet each platform has its own tools and none of them shows the whole picture in one place. Cloud-based inspectors close that gap, but sending request bodies and tokens to a third-party server is a non-starter for FinTech and HealthTech work, where much of the data is regulated.",
      approach: [
        "Built the desktop app in Flutter for macOS, with Windows builds, so one interface serves every platform a team ships.",
        "Wrote SDKs for Flutter, Android in Kotlin and iOS in Swift that stream events from the app to the desktop over the local network.",
        "Designed a shared, versioned event protocol over WebSockets, so all three SDKs and the desktop app speak the same language and can evolve safely.",
        "Added inspectors for network, logs, SQLite databases, performance and device state, plus a session timeline that puts every event in one chronological view and exports to JSON.",
      ],
      decisions: [
        {
          title: "Local-first by design",
          body: "Traffic never leaves the local network: there is no cloud relay and no remote access. Pairing tokens block unknown devices, and auth headers, cookies and tokens are redacted on the device before anything is sent.",
        },
        {
          title: "Safe to leave in the codebase",
          body: "The SDKs switch themselves off in release builds and never collect device identifiers such as IMEI, advertising ID or serial number, so teams can keep DevLens wired in without a privacy review for production.",
        },
      ],
    },
  },
];

/** Display order for /work/. The first HOME_COUNT also appear on the homepage. */
const ORDER = [
  "payments",
  "gold",
  "carpool",
  "rn-monorepo",
  "attendance",
  "devlens",
  "kyc",
  "fleet",
  "school",
  "monitoring",
  "kiosk",
  "chapter-accounting",
  "salon",
  "ai-crm",
  "oms",
  "social",
] as const;

const all = [...coreCaseStudies, ...freelanceCaseStudies];

export const caseStudies: readonly CaseStudy[] = ORDER.map((id) => {
  const study = all.find((c) => c.id === id);
  if (!study) throw new Error(`Unknown case study id: ${id}`);
  return study;
});

/** One wide featured card plus an even number of cards, so no row is left half-empty. */
/**
 * Search titles (before the " | Anurag Singh" suffix), keyword-first and
 * at most 45 characters. The on-page H1 stays the plain project name.
 */
const SEO_TITLES: Record<(typeof ORDER)[number], string> = {
  payments: "Flutter Payments Wallet with NFC and QR",
  gold: "Digital Gold Platform: Django and Flutter",
  carpool: "Carpooling App: NestJS, PostGIS, Flutter",
  "rn-monorepo": "React Native and React Monorepo for B2B",
  attendance: "Face Recognition Attendance SaaS",
  devlens: "DevLens: Open-Source Flutter Debugger",
  kyc: "Flutter KYC App with Plaid and Onfido",
  fleet: "Flutter Fleet App with Background GPS",
  school: "Flutter School App with Role Permissions",
  monitoring: "HealthTech Monitoring App, Offline Sync",
  kiosk: "Flutter Self-Service Kiosk for Duty-Free",
  "chapter-accounting": "Flutter and Laravel Accounting App",
  salon: "Salon Booking and POS: Flutter and React",
  "ai-crm": "AI Social Listening CRM: NestJS, FastAPI",
  oms: "IBM Sterling OMS Order Management",
  social: "Real-Time Social App on Firebase",
};

export function seoTitle(study: CaseStudy): string {
  return SEO_TITLES[study.id as (typeof ORDER)[number]] ?? study.title;
}

/** Up to three other case studies that share the most stack items. */
export function relatedCaseStudies(study: CaseStudy, count = 3): CaseStudy[] {
  const mine = new Set(study.stack.map((s) => s.toLowerCase()));
  return caseStudies
    .filter((c) => c.id !== study.id)
    .map((c) => ({ c, score: c.stack.filter((s) => mine.has(s.toLowerCase())).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((x) => x.c);
}

export const HOME_COUNT = 7;
export const homeCaseStudies = caseStudies.slice(0, HOME_COUNT);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
