/**
 * Contextual internal links between hubs, posts, case studies and the
 * experience page. Each pair is declared once and linked both ways, so a
 * reader can always return to where they came from. Add a pair only when
 * each page genuinely helps a reader of the other.
 */
type Pair = { a: string; b: string; aToB: string; bToA: string };

const EXPERIENCE = "/experience/";
const FLUTTER = "/flutter-developer/";
const MOBILE = "/mobile-app-developer-mumbai/";
const NATIVE_VS_CROSS = "/native-vs-cross-platform-app/";
const FLUTTER_VS_RN = "/flutter-vs-react-native/";
const HIRE_GUIDE = "/how-to-hire-an-app-developer/";
const FULL_STACK = "/full-stack-developer/";
const post = (slug: string) => `/blog/${slug}/`;
const study = (slug: string) => `/work/${slug}/`;

const BRIDGING = post("bridging-native-modules-into-flutter-apps");
const KYC_POST = post("what-a-plaid-onfido-kyc-integration-involves");
const HIRING_POST = post("hiring-a-mobile-app-developer-questions-to-ask");
const TAKEOVER = post("taking-over-a-flutter-react-native-codebase");
const DEVLENS_POST = post("why-i-built-devlens");
const KYC_CASE = study("flutter-kyc-bank-linking-plaid-onfido");
const HEALTH_CASE = study("healthtech-patient-monitoring-offline-sync");
const OMS_CASE = study("enterprise-order-management-oms");
const DEVLENS_CASE = study("devlens-open-source-mobile-debugging-flutter-ios-android");
const WALLET_CASE = study("flutter-mobile-payments-wallet");

const pairs: readonly Pair[] = [
  { a: FLUTTER, b: BRIDGING, aToB: "When a Flutter app needs native Kotlin or Swift, and how I decide.", bToA: "The Flutter work this approach comes from." },
  { a: MOBILE, b: BRIDGING, aToB: "How native modules fit inside a Flutter app.", bToA: "Native Android and iOS work beyond Flutter." },
  { a: FLUTTER, b: KYC_POST, aToB: "What a KYC and bank-linking build involves in Flutter.", bToA: "Flutter work on payments and onboarding." },
  { a: KYC_POST, b: KYC_CASE, aToB: "The case study behind this post.", bToA: "The wider lessons from a build like this." },
  { a: KYC_CASE, b: WALLET_CASE, aToB: "A related FinTech Flutter app.", bToA: "A related KYC and bank-linking build." },
  { a: NATIVE_VS_CROSS, b: FLUTTER_VS_RN, aToB: "The same decision between two cross-platform frameworks.", bToA: "The wider native versus cross-platform decision." },
  { a: NATIVE_VS_CROSS, b: BRIDGING, aToB: "A worked example of mixing native and Flutter.", bToA: "How to choose between native and cross-platform in the first place." },
  { a: FLUTTER_VS_RN, b: TAKEOVER, aToB: "What taking over an existing Flutter or React Native app looks like.", bToA: "How the two frameworks compare before you commit." },
  { a: HIRE_GUIDE, b: HIRING_POST, aToB: "The questions worth asking a developer before you sign.", bToA: "The full hiring process: brief, ownership, milestones and ways to work." },
  { a: TAKEOVER, b: HIRING_POST, aToB: "What a new developer should ask before inheriting your app.", bToA: "What taking over an app looks like from the developer's side." },
  { a: DEVLENS_POST, b: DEVLENS_CASE, aToB: "How DevLens is built: protocol, SDKs and desktop app.", bToA: "Why it was built and the problem it solves." },
  { a: DEVLENS_CASE, b: FLUTTER, aToB: "More on my Flutter work.", bToA: "An open-source Flutter, Kotlin and Swift project of mine." },
  { a: BRIDGING, b: HEALTH_CASE, aToB: "A healthcare mobile application with native Android work.", bToA: "The general approach to native modules in cross-platform apps." },
  { a: EXPERIENCE, b: FLUTTER, aToB: "How I work with Flutter, with case studies.", bToA: "My roles, dates and responsibilities." },
  { a: EXPERIENCE, b: MOBILE, aToB: "Native Android and iOS work in detail.", bToA: "My roles, dates and responsibilities." },
  { a: EXPERIENCE, b: FULL_STACK, aToB: "Web and API work alongside mobile.", bToA: "My roles, dates and responsibilities." },
  { a: EXPERIENCE, b: OMS_CASE, aToB: "The enterprise order-management work behind my Module Lead role.", bToA: "My Module Lead role and the team behind this work." },
  { a: EXPERIENCE, b: DEVLENS_CASE, aToB: "An open-source project I built outside work.", bToA: "My roles, dates and responsibilities." },
];

export const crossLinkPairs = pairs;
/** The links declared for one page, in declaration order. */
export function crossLinksFor(path: string): { href: string; why: string }[] {
  return pairs.flatMap((p) => {
    if (p.a === path) return [{ href: p.b, why: p.aToB }];
    if (p.b === path) return [{ href: p.a, why: p.bToA }];
    return [];
  });
}
