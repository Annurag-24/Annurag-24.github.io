import type { Faq } from "./types";

/**
 * Answer-first Q&A written in the way people ask search engines and AI
 * assistants. Rendered on the page, in FAQPage schema and in /llms.txt.
 */
export const faqs: readonly Faq[] = [
  {
    question: "Who is Anurag Singh?",
    answer:
      "I'm Anurag Singh, a Senior Software Engineer and Module Lead in Mumbai, India. I'm a mobile app developer: I build native Android apps in Kotlin, native iOS apps in Swift, and cross-platform apps in Flutter and React Native, with the web apps and APIs behind them, and I currently lead a mobile and web engineering team.",
  },
  {
    question: "Is Anurag Singh available for new projects?",
    answer:
      "Yes. I take on selected projects: fixed-scope builds, hourly work and ongoing support for native Android, native iOS, Flutter, React Native, React and full-stack apps. I work remotely with teams anywhere, or on-site in Mumbai. Send me a project brief by email, WhatsApp or the form on my hire page.",
  },
  {
    question: "What do you specialise in?",
    answer:
      "Mobile development end to end: native Android (Kotlin, Jetpack Compose), native iOS (Swift, SwiftUI, UIKit), and cross-platform Flutter and React Native, plus React and Next.js front ends, and leading delivery myself, from client requirements through Google Play and App Store releases.",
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
      "Email me at annurag2402@gmail.com, message me on WhatsApp at +91 90044 98999, or use the project form at annurag-24.github.io/hire-flutter-react-native-developer/. I'm based in Mumbai and work on-site or remotely.",
  },
];
