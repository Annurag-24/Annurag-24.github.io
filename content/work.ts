import type { CaseStudy } from "./types";

export const caseStudies: readonly CaseStudy[] = [
  {
    id: "payments",
    title: "Mobile payments platform",
    domain: "FinTech, Rite Technologies",
    summary:
      "I architected a Flutter wallet with NFC and QR payments, end-to-end encryption and a PCI DSS-aligned design.",
    role: "Architecture and Flutter lead for the wallet, NFC and QR flows.",
    stack: ["Flutter", "NFC", "QR", "Encryption"],
    mock: "payments",
    featured: true,
  },
  {
    id: "kyc",
    title: "Bank linking and KYC",
    domain: "FinTech, Rite Technologies",
    summary:
      "A production Flutter app with Plaid bank linking and Onfido KYC/AML checks, on a GDPR-compliant Node.js API.",
    role: "Flutter app, Plaid and Onfido integration, and the Node.js API layer.",
    stack: ["Flutter", "Plaid", "Onfido", "Node.js"],
    mock: "kyc",
  },
  {
    id: "monitoring",
    title: "Real-time patient monitoring",
    domain: "HealthTech, Rite Technologies",
    summary:
      "Native Android background-sensor modules with offline-first sync, bridged into Flutter through Pigeon.",
    role: "Native Android sensor modules, offline sync and the Flutter bridge.",
    stack: ["Flutter", "Kotlin", "Pigeon", "Offline-first"],
    mock: "vitals",
  },
  {
    id: "oms",
    title: "Order management on IBM Sterling OMS",
    domain: "Enterprise supply chain, Buildnetic",
    summary:
      "Inventory search, shipment lifecycle workflows and integrations, alongside the mobile and web apps around them.",
    role: "Module lead across the mobile, web, QA and design workstreams.",
    stack: ["IBM Sterling OMS", "React", "TypeScript"],
    mock: "shipment",
  },
  {
    id: "social",
    title: "Real-time social app",
    domain: "Consumer, Rite Technologies",
    summary:
      "Designed the Firebase backend with Firestore, Realtime Database and Cloud Functions, plus a React web client.",
    role: "Firebase backend design and the React web client.",
    stack: ["Firebase", "Cloud Functions", "React"],
    mock: "feed",
  },
];
