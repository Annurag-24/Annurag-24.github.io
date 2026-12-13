import type { Faq } from "./types";

/**
 * Answer-first Q&A written in the way people ask search engines and AI
 * assistants. Rendered on the page, in FAQPage schema and in /llms.txt.
 */
export const faqs: readonly Faq[] = [
  {
    question: "Who is Anurag Singh?",
    answer:
      "I'm Anurag Singh, a Senior Software Engineer and Module Lead in Mumbai, India. I build Flutter, React Native, native Android and iOS, and React applications, and I currently lead a mobile and web engineering team.",
  },
  {
    question: "Is Anurag Singh available for freelance work?",
    answer:
      "Yes. I take freelance projects alongside my full-time role: fixed-scope builds, hourly work and ongoing support for Flutter, React Native, React and full-stack apps. I work remotely with teams anywhere, or on-site in Mumbai. Send me a project brief by email, WhatsApp or the form on my hire page.",
  },
  {
    question: "What do you specialise in?",
    answer:
      "Cross-platform mobile development with Flutter and React Native, native Android (Kotlin, Jetpack Compose) and iOS (Swift, SwiftUI) modules, React and Next.js front ends, and leading delivery myself, from client requirements through Google Play and App Store releases.",
  },
  {
    question: "Which industries have you built software for?",
    answer:
      "FinTech (a Flutter payments wallet with NFC and QR, and KYC onboarding with Plaid and Onfido), HealthTech (real-time patient monitoring with offline-first sync), enterprise supply chain on IBM Sterling OMS, and consumer, commerce and jobs apps for independent clients.",
  },
  {
    question: "Do you lead engineering teams?",
    answer:
      "Yes. As a Module Lead I coordinate a 13-person team of mobile and web developers, QA engineers and designers: running client workshops, planning modules and sprints, reviewing code and coordinating releases.",
  },
  {
    question: "Are you a Flutter developer or a React Native developer?",
    answer:
      "Both. I choose per project: Flutter for most cross-platform builds, React Native (Expo) where a team or codebase is already React-based, and native Kotlin or Swift modules when a feature needs device-level access such as NFC, sensors or the camera.",
  },
  {
    question: "How can I contact Anurag Singh?",
    answer:
      "Email me at annurag2402@gmail.com, message me on WhatsApp at +91 90824 14083, or use the project form at annurag-24.github.io/hire-freelance-developer/. I'm based in Mumbai and work on-site or remotely.",
  },
];
