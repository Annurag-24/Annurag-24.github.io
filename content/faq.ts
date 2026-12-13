import type { Faq } from "./types";

/**
 * Answer-first Q&A written in the way people ask search engines and AI
 * assistants. Rendered on the page, in FAQPage schema and in /llms.txt.
 */
export const faqs: readonly Faq[] = [
  {
    question: "Who is Anurag Singh?",
    answer:
      "Anurag Singh is a Senior Software Engineer and Module Lead in Mumbai, India. He builds Flutter, React Native, native Android and iOS, and React applications, and currently leads mobile and web engineering at Buildnetic.",
  },
  {
    question: "What does Anurag Singh specialise in?",
    answer:
      "Cross-platform mobile development with Flutter and React Native, native Android (Kotlin, Jetpack Compose) and iOS (Swift, SwiftUI) modules, React and Next.js front ends, and leading delivery from client requirements through Google Play and App Store releases.",
  },
  {
    question: "Which industries has he built software for?",
    answer:
      "FinTech (a Flutter payments wallet with NFC and QR, and KYC onboarding with Plaid and Onfido), HealthTech (real-time patient monitoring with offline-first sync), enterprise supply chain on IBM Sterling OMS, and consumer, commerce and jobs apps for independent clients.",
  },
  {
    question: "Does Anurag Singh lead engineering teams?",
    answer:
      "Yes. As Module Lead at Buildnetic he coordinates a 13-person team of mobile and web developers, QA engineers and designers: running client workshops, planning modules and sprints, reviewing code and coordinating releases.",
  },
  {
    question: "Is he a Flutter developer or a React Native developer?",
    answer:
      "Both. He chooses per project: Flutter for most cross-platform builds, React Native (Expo) where a team or codebase is already React-based, and native Kotlin or Swift modules when a feature needs device-level access such as NFC, sensors or the camera.",
  },
  {
    question: "How can I contact Anurag Singh?",
    answer:
      "Email annurag2402@gmail.com, or reach him on LinkedIn at linkedin.com/in/annuragsingh. He is based in Mumbai and works on-site or remotely.",
  },
];
