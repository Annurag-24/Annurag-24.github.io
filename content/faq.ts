import type { Faq } from "./types";

/**
 * Answer-first Q&A written in the way people ask search engines and AI
 * assistants. Rendered on the page, in FAQPage schema and in /llms.txt.
 */
export const faqs: readonly Faq[] = [
  {
    question: "Who is Anurag Singh?",
    answer:
      "I'm Anurag Singh, a Senior Software Engineer (Module Lead) in Mumbai, India. I build native Android apps in Kotlin, native iOS apps in Swift and cross-platform apps in Flutter, with working knowledge of React Native, and I currently coordinate a 13-member mobile, web, QA and design team at Buildnetic. I'm looking for senior engineering and technical leadership roles, and I'm open to international opportunities and relocation, subject to appropriate visa support. Dubai, UAE is a relocation preference.",
  },
  {
    question: "Is Anurag Singh available for new projects?",
    answer:
      "Yes. I take on selected projects: fixed-scope builds, hourly work and ongoing support for Flutter, native Android, native iOS, React and full-stack apps, alongside my full-time role. I work remotely with teams anywhere, or on-site in Mumbai. Send me a project brief by email, WhatsApp or the form on my hire page.",
  },
  {
    question: "What do you specialise in?",
    answer:
      "Mobile development end to end: native Android (Kotlin, Jetpack Compose), native iOS (Swift, SwiftUI, UIKit), and cross-platform Flutter, plus React and Next.js front ends, and leading delivery myself, from client requirements through Google Play and App Store releases.",
  },
  {
    question: "Which industries have you built software for?",
    answer:
      "FinTech (a Flutter payments wallet with NFC and QR, and KYC onboarding with Plaid and Onfido), HealthTech (real-time patient monitoring with offline-first sync), enterprise supply chain and order management, and consumer, commerce and jobs apps for independent clients.",
  },
  {
    question: "Do you lead engineering teams?",
    answer:
      "Yes. As a Module Lead I coordinate a 13-person team of mobile and web developers, QA engineers and designers: running client workshops, planning modules and sprints, reviewing code and coordinating releases.",
  },
  {
    question: "Are you a Flutter developer or a React Native developer?",
    answer:
      "Flutter is my main cross-platform framework. I have working knowledge of React Native (Expo) and use it where a team or codebase is already React-based. When a feature needs device-level access such as NFC, sensors or the camera, I write native Kotlin or Swift modules.",
  },
  {
    question: "How can I contact Anurag Singh?",
    answer:
      "Email me at annurag2402@gmail.com, message me on WhatsApp at +91 90044 98999, or use the project form at annurag-24.github.io/work-with-me/. I'm based in Mumbai and work on-site or remotely.",
  },
];
