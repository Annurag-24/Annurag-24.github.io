import type { BlogPost } from "./types";

export const posts: readonly BlogPost[] = [
  {
    id: "native-modules-in-flutter",
    slug: "bridging-native-modules-into-flutter-apps",
    title: "Bridging Native Modules Into Flutter Apps",
    h1: "When I bridge native Kotlin and Swift modules into a Flutter app",
    metaDescription:
      "Cross-platform apps still need native code sometimes. Here's how I decide when to write a native Kotlin or Swift module instead of reaching for a plugin.",
    summary:
      "Flutter covers most of an app, but background sensors, connected devices and a few platform APIs are better off native. Here's how I draw that line.",
    tags: ["Flutter", "Kotlin", "Swift", "Native modules"],
    publishedAt: "2026-12-22",
    body: [
      {
        type: "p",
        text: "Most of the apps I build are cross-platform: one Flutter or React Native codebase, one set of business rules, two stores. That's the right default for almost everything a business app needs, screens, forms, lists, payments, API calls. But every few projects, a feature comes along that a cross-platform plugin handles badly or not at all, and I write it natively instead.",
      },
      {
        type: "h2",
        text: "The features that push me toward native",
      },
      {
        type: "list",
        items: [
          "Background sensor collection. Android restricts what runs while an app isn't on screen, and those rules change often enough that a generic plugin tends to lag behind. Writing the collector in Kotlin lets me handle the platform's background execution limits directly, instead of debugging someone else's abstraction over them.",
          "Connected devices and wearables. Bluetooth and companion-device APIs differ enough between Android and iOS that a shared interface usually ends up as two native implementations anyway, just hidden behind a plugin you didn't write.",
          "Offline-first storage with strict delivery guarantees. When data can't simply be dropped on a failed network call, I want full control over the local store and the sync queue, not a plugin's opinion of what 'offline-first' means.",
          "A feature that needs the newest platform APIs the day they ship, before a cross-platform wrapper has caught up.",
        ],
      },
      {
        type: "h2",
        text: "How I keep the bridge from becoming its own problem",
      },
      {
        type: "p",
        text: "The risk with native modules isn't writing them, it's the hand-written, string-keyed platform channel that connects them to Dart: a typo in a method name fails silently at runtime instead of at compile time. For a HealthTech project with native Android sensor modules and offline-first sync, I generated the Flutter-to-native interface with Pigeon instead of writing platform channels by hand. Both sides get type-checked method calls, so a change on the Kotlin side that breaks the Dart side fails the build, not a user's phone.",
      },
      {
        type: "p",
        text: "The other half of the discipline is keeping the native module small and single-purpose. The Flutter side stays responsible for display and user actions; the native and data layers own collection and sync. That split means the native code can be tested, reviewed and replaced on its own, without the rest of the app caring that it's there.",
      },
      {
        type: "h2",
        text: "When I'd tell you not to bother",
      },
      {
        type: "p",
        text: "If the feature in question is a nice-to-have, or if a well-maintained plugin already covers it well, writing a native module is usually wasted effort. I only reach for it when the plugin's abstraction is actively working against the feature, not just when it looks unfamiliar. Most projects never need this at all, and that's fine: it means the plugin ecosystem did its job.",
      },
    ],
  },
  {
    id: "plaid-onfido-kyc",
    slug: "what-a-plaid-onfido-kyc-integration-involves",
    title: "What a Plaid and Onfido KYC Build Involves",
    h1: "What actually goes into a Plaid and Onfido KYC integration",
    metaDescription:
      "Bank linking with Plaid and identity checks with Onfido look simple from the outside. Here's what the integration, the API design and GDPR actually involve.",
    summary:
      "Bank linking and identity verification look like two form screens from the outside. The token handling, state machine and GDPR design behind them aren't.",
    tags: ["FinTech", "Plaid", "Onfido", "KYC", "Node.js"],
    publishedAt: "2026-12-22",
    body: [
      {
        type: "p",
        text: "Onboarding is where FinTech apps lose people, and a bank-linking and identity-verification flow is exactly where it happens. Both steps hand the customer off to a third party, ask them to wait, and then have to do something sensible with whatever comes back. I've built this flow with Plaid for bank linking and Onfido for identity and anti-money-laundering checks, on a Node.js and Express API designed around GDPR. Here's what's actually involved once you get past the two screens the customer sees.",
      },
      {
        type: "h2",
        text: "Bank linking: the token never touches the app",
      },
      {
        type: "p",
        text: "Plaid Link runs inside the app, but the exchange that turns a successful link into something usable happens server-side: the API exchanges tokens with Plaid directly, so bank credentials and long-lived access tokens never pass through the mobile client. That single decision shapes a lot of what follows. If an attacker compromises the device, there's no bank token sitting in local storage or memory to find. It also makes the mobile code simpler, since the app only ever handles a short-lived link session, not the credentials behind it.",
      },
      {
        type: "h2",
        text: "Identity verification: designing for three outcomes, not one",
      },
      {
        type: "p",
        text: "Onfido document and identity checks don't return a single pass or fail. A verification can come back clear, flagged for manual review, or rejected, and the app needs a sensible next step for each one, not just a success screen and an error screen. Getting that state machine right, and making sure a customer who gets flagged for review understands what happens next, matters more to completion than almost anything else in the flow.",
      },
      {
        type: "h2",
        text: "The part most teams underestimate: resuming, not restarting",
      },
      {
        type: "p",
        text: "Bank linking and identity checks both take real time, and customers leave mid-flow more often than product teams expect, a call comes in, the app backgrounds, the document photo needs a retake. The onboarding flow has to let someone come back and resume from where they left off, not repeat completed steps. That means persisting flow state server-side keyed to the customer, not just in the app's memory.",
      },
      {
        type: "h2",
        text: "Designing for GDPR before the first line of code",
      },
      {
        type: "p",
        text: "Identity documents and bank details are some of the most sensitive personal data an app can hold, so I treat data minimisation as a design constraint from day one, not a compliance pass before launch. That means deciding up front what gets stored, for how long, and who can access it, and keeping provider secrets and access tokens on the API rather than the client. Retrofitting deletion and access rules onto a system that was built without them is far more expensive than deciding those answers before the schema exists.",
      },
    ],
  },
  {
    id: "hiring-questions",
    slug: "hiring-a-mobile-app-developer-questions-to-ask",
    title: "Hiring a Mobile App Developer: What to Ask",
    h1: "Hiring a mobile app developer? Here's what to ask before you sign",
    metaDescription:
      "Questions worth asking before you hire a mobile app developer: architecture, native versus cross-platform, store releases, and what happens after launch.",
    summary:
      "The questions that tell you more about a mobile developer than their portfolio: how they'd structure your app, and what happens after it ships.",
    tags: ["Hiring", "Mobile development", "Process"],
    publishedAt: "2026-12-22",
    body: [
      {
        type: "p",
        text: "A portfolio tells you what someone has built. It doesn't tell you how they'll work on your app, how they'll make decisions when the brief is ambiguous, or what happens six months after launch when you need a feature added. These are the questions I'd want answered if I were hiring, and the ones I try to answer clearly before a client has to ask.",
      },
      {
        type: "h2",
        text: "\"Would you build this native or cross-platform, and why?\"",
      },
      {
        type: "p",
        text: "A developer who always gives the same answer, always Flutter, always native, regardless of what you describe, hasn't actually evaluated your app. The honest answer depends on whether you need both stores quickly, how much of the app leans on device hardware, and whether you already have a team whose skills point one way. A developer should be able to walk you through that trade-off in terms of your product, not recite a general preference.",
      },
      {
        type: "h2",
        text: "\"How will the app be structured, and can another developer pick it up later?\"",
      },
      {
        type: "p",
        text: "You probably won't work with the same developer forever. Ask how business logic is separated from the UI, whether there are automated tests on the parts that would be expensive to get wrong, and whether the codebase follows a structure a new developer could learn without a handover call. An app that only its original author can safely change is a liability you're buying along with the build.",
      },
      {
        type: "h2",
        text: "\"Who holds the developer accounts, and what does a release actually involve?\"",
      },
      {
        type: "p",
        text: "The Google Play and App Store accounts should be in your name, not the developer's, from day one. Beyond that, ask what the release process looks like: is it a manual upload when someone remembers, or does it run through CI with automated checks before anything reaches a store. That answer tells you a lot about how the rest of the project is likely to run.",
      },
      {
        type: "h2",
        text: "\"What happens after launch?\"",
      },
      {
        type: "p",
        text: "Apps need crash fixes, SDK and OS updates, and small features long after the first release. Ask whether ongoing support is available by the hour, what a typical turnaround looks like for a production bug, and whether you'd be starting the hiring process over again or working with someone who already knows the codebase. A good first release and a bad second year both come from the same decision made at the start.",
      },
    ],
  },
  {
    id: "taking-over-codebase",
    slug: "taking-over-a-flutter-react-native-codebase",
    title: "Taking Over a Flutter or React Native App",
    h1: "My first week on a Flutter or React Native codebase I didn't write",
    metaDescription:
      "What I actually do in the first week of taking over an existing Flutter or React Native app: triage, dependencies, tests, and what I leave well alone.",
    summary:
      "Taking over someone else's app isn't a rewrite. It's triage first, understanding second, and changing as little as the brief needs.",
    tags: ["Flutter", "React Native", "Legacy code", "Process"],
    publishedAt: "2026-12-22",
    body: [
      {
        type: "p",
        text: "Taking over a Flutter or React Native codebase another developer left behind is a different job from building one from scratch, and treating it like a rewrite is usually the first mistake. The client has an app that mostly works and users who depend on it; my job is to stabilise it, understand it, and keep shipping, not to rebuild it in my own image. Here's roughly how the first week goes.",
      },
      {
        type: "h2",
        text: "Day one and two: triage before anything else",
      },
      {
        type: "p",
        text: "Before I read a single line of business logic, I want to know: does it build, does it run, and what's currently broken. I'll pull crash reports and open issues first, because the client's actual pain usually isn't where the previous developer's comments suggest it is. Then I check dependency and SDK versions against what's current, since a codebase that's been quiet for a while is often one release away from the app store rejecting it outright.",
      },
      {
        type: "h2",
        text: "Day three and four: reading the architecture, not just the code",
      },
      {
        type: "p",
        text: "I'm looking for where business rules live, whether there's a separation between the UI and the logic underneath it, and whether any of it is covered by tests I can trust. If there's no separation at all, I don't restructure the whole app to introduce one; I isolate new work behind a cleaner boundary and extend outward from there as I touch each part, rather than pausing feature work for a rewrite nobody asked for.",
      },
      {
        type: "h2",
        text: "What I fix immediately versus what I leave alone",
      },
      {
        type: "list",
        items: [
          "Fix immediately: crashes affecting live users, security issues such as secrets committed to the repository or credentials handled on the client instead of the server, and anything blocking a store submission.",
          "Fix soon, but not on day one: out-of-date packages and SDKs that aren't yet causing failures, since upgrading everything at once without tests to catch regressions creates more risk than it removes.",
          "Leave alone unless the brief asks for it: stylistic choices, naming conventions and architectural decisions that work, even if they're not how I'd have started. A codebase doesn't need to match my taste to be worth keeping.",
        ],
      },
      {
        type: "h2",
        text: "By the end of the week",
      },
      {
        type: "p",
        text: "I want a short, honest list for the client: what's actually broken, what's fragile but working, what I'd change if asked, and a realistic release plan for the features they hired me to add. That list, more than any code I've written in the first week, is what tells a client whether taking over their app was the right call.",
      },
    ],
  },
  {
    id: "why-devlens",
    slug: "why-i-built-devlens",
    title: "Why I Built DevLens",
    h1: "Why I built DevLens, an open-source debugger for Flutter, iOS and Android",
    metaDescription:
      "Why I built DevLens, a local-first, open-source debugger for Flutter, iOS and Android apps, instead of using a cloud-based inspector for regulated data.",
    summary:
      "FinTech and HealthTech data can't go through a cloud debugger. DevLens is the local-first alternative I built because I needed it myself.",
    tags: ["DevLens", "Open source", "Flutter", "Android", "iOS"],
    publishedAt: "2026-12-22",
    body: [
      {
        type: "p",
        text: "Most of the mobile apps I work on don't ship one platform at a time. A Flutter app talks to native modules, and the same team often ships a native Android or iOS app alongside it, yet each platform has its own debugging tools and none of them shows the whole picture in one place. I built DevLens, an open-source, local-first debugger, because I kept wanting that one place and nothing on the market gave it to me without a trade-off I wasn't willing to make.",
      },
      {
        type: "h2",
        text: "The trade-off I wasn't willing to make",
      },
      {
        type: "p",
        text: "Cloud-based inspectors solve the cross-platform visibility problem well, but they do it by sending your app's traffic, request bodies, tokens and all, to a third-party server. For FinTech and HealthTech work, where much of the data is regulated, that's not a convenience trade-off, it's a non-starter. I wanted the same single view of network traffic, logs, database queries and performance across platforms, without anything leaving the local network.",
      },
      {
        type: "h2",
        text: "What DevLens actually is",
      },
      {
        type: "list",
        items: [
          "A desktop app, built in Flutter for macOS with Windows builds, so one interface serves every platform a team ships.",
          "SDKs for Flutter, native Android in Kotlin and native iOS in Swift, each streaming events to the desktop app over the local network, with nothing routed through a remote server.",
          "A shared, versioned event protocol over WebSockets, so all three SDKs and the desktop app can evolve without breaking each other.",
          "Inspectors for network traffic, logs, SQLite databases, performance and device state, plus a session timeline that puts every event from every platform in one chronological view and exports to JSON.",
        ],
      },
      {
        type: "h2",
        text: "Built to be left in the codebase",
      },
      {
        type: "p",
        text: "A debugging tool only earns its place if teams are willing to keep it wired into the app, including the parts of the app that handle regulated data. So traffic never leaves the local network, there's no cloud relay and no remote access, pairing tokens block unknown devices, and auth headers, cookies and tokens are redacted on the device before anything is sent anywhere, even locally. The SDKs also switch themselves off in release builds and never collect device identifiers such as IMEI, advertising ID or serial number, so a team can leave DevLens wired in without a separate privacy review for production.",
      },
      {
        type: "h2",
        text: "Why it's open source",
      },
      {
        type: "p",
        text: "A local-first tool that handles sensitive data only earns trust if people can read exactly what it does, so DevLens is Apache-2.0 licensed with the desktop app, the protocol and all three SDKs in the open. If you work across Flutter, iOS and Android and want one debugger instead of three, the source and a working build are both on GitHub.",
      },
    ],
  },
] as const;

export function getBlogPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

/** Newest first: the order every listing and feed uses. */
export const blogPosts: readonly BlogPost[] = [...posts].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

/** Up to three other posts that share the most tags. */
export function relatedBlogPosts(post: BlogPost, count = 3): BlogPost[] {
  const mine = new Set(post.tags.map((t) => t.toLowerCase()));
  return blogPosts
    .filter((p) => p.id !== post.id)
    .map((p) => ({ p, score: p.tags.filter((t) => mine.has(t.toLowerCase())).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((x) => x.p);
}
