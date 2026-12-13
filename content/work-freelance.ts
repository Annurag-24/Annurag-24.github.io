import type { CaseStudy } from "./types";

/**
 * Independent client builds, described by industry and stack only.
 * Facts come from each project's own README and code. Never add client
 * names, brand names or repository links here: tests enforce this.
 */
export const freelanceCaseStudies: readonly CaseStudy[] = [
  {
    id: "gold",
    slug: "digital-gold-investment-platform-django-flutter",
    title: "Digital gold investment platform",
    domain: "FinTech",
    metaDescription:
      "How I built a digital gold platform: a Django API with KYC and idempotent payments, a Flutter investing app and a React operations console. By Anurag Singh.",
    summary:
      "I built a vault-backed digital gold platform: a Django API, a Flutter investing app and a role-based React operations console.",
    role: "Architecture and full-stack build: API, mobile app and operations console.",
    stack: ["Django REST", "Flutter", "React", "Razorpay"],
    mock: "chart",
    page: {
      overview:
        "This platform lets customers buy, sell, save, gift and redeem digital gold and silver held in a partner vault. I built the Django REST Framework backend, the Flutter app customers invest through, and the React console the operations team runs the business from.",
      challenge:
        "Money moves in both directions here, and every rupee has to be accounted for. A payment callback can arrive twice, a customer can tap Buy twice, and identity checks (PAN and Aadhaar KYC) have to happen before anyone invests. The operations team also needed to act on KYC queues, withdrawals, reconciliation, fraud alerts and tax without being able to touch anything their role doesn't allow.",
      approach: [
        "Split the backend into bounded-context Django apps for accounts, KYC, pricing, portfolio, transactions, payments, SIP, support, notifications and the audit log.",
        "Gave every money-moving operation an idempotency key and a state machine, so a retried request or a duplicate webhook can't buy, sell or pay out twice.",
        "Added pluggable payment adapters for Razorpay and Cashfree with signed webhook verification, cached live metal quotes with price alerts, and recurring SIP purchases.",
        "Built the Flutter app for KYC, trading, SIP, gifting, redemption and portfolio, and a React console with role-based access for super admins, finance, compliance and support.",
      ],
      decisions: [
        {
          title: "An append-only audit log",
          body: "Middleware records every request in a log admins can read but nobody can edit, and the console shows operator actions with a diff. When money is involved, proving who did what matters as much as the feature itself.",
        },
        {
          title: "More than a login",
          body: "JWT access tokens with rotating refresh tokens, OTP, TOTP-based two-factor authentication and a separate transaction PIN mean a stolen session alone can't move money.",
        },
      ],
    },
  },
  {
    id: "carpool",
    slug: "carpooling-platform-nestjs-flutter-react",
    title: "Carpooling platform",
    domain: "Mobility",
    metaDescription:
      "How I built a carpooling platform: a NestJS and PostGIS API, an OpenAPI-generated client, a React admin and a Flutter rider and driver app. By Anurag Singh.",
    summary:
      "I built a carpooling platform end to end: a NestJS API on PostGIS, a React admin and a Flutter app for passengers and drivers.",
    role: "Architecture and full-stack build across API, admin and mobile.",
    stack: ["NestJS", "PostGIS", "Flutter", "React", "OpenAPI"],
    mock: "route",
    page: {
      overview:
        "This carpooling platform matches passengers with drivers going the same way. I built it as one monorepo: a NestJS API on Fastify with Prisma and PostgreSQL with PostGIS, a React admin dashboard, and a Flutter app that serves both passengers and drivers.",
      challenge:
        "Ride sharing touches money, location and trust at once. Riders need to find nearby rides, pay, chat and rate; drivers need earnings and payouts; operations needs to verify drivers, moderate chat, handle refunds and respond to safety reports. Three apps share one API, and if their idea of that API drifts, things break quietly.",
      approach: [
        "Built the API in NestJS on Fastify with Prisma, using PostGIS for location queries, JWT auth with Passport, rate limiting, health checks and Razorpay payments.",
        "Generated the OpenAPI spec from the API and a typed TypeScript client from the spec, so the admin is checked against the real contract at compile time.",
        "Built the React admin with TanStack Query for bookings, rides, payments, refunds, earnings, driver verification, chat moderation, safety reports and support.",
        "Built the Flutter app with Riverpod and GoRouter for ride discovery, booking, live tracking on Google Maps, chat, payments, ratings and push notifications.",
      ],
      decisions: [
        {
          title: "Contract drift fails the build",
          body: "CI regenerates the OpenAPI spec and client types on every push and fails if the committed files are stale, so an API change can't silently break the admin.",
        },
        {
          title: "Tests against real PostGIS",
          body: "API integration tests run against a real PostGIS database in CI rather than mocks, because geospatial queries are exactly where mocks give false confidence.",
        },
      ],
    },
  },
  {
    id: "rn-monorepo",
    slug: "react-react-native-monorepo-b2b-ordering",
    title: "B2B ordering on React and React Native",
    domain: "B2B commerce",
    metaDescription:
      "How I built a B2B fabric ordering product as one monorepo: a React 19 web app and an Expo React Native app sharing logic, types and UI. By Anurag Singh.",
    summary:
      "I built a B2B ordering product as one pnpm monorepo, with a React web app and an Expo app sharing business logic, types and UI.",
    role: "Monorepo architecture and development of the web and mobile apps.",
    stack: ["React Native", "Expo", "React", "TypeScript", "Turborepo"],
    mock: "swatches",
    page: {
      overview:
        "This product lets business customers of a textile manufacturer browse fabrics, build lists, place quick orders and track them, on the web and on their phones. I set it up as one pnpm and Turborepo monorepo with a React 19 web app and an Expo React Native app that share the same business logic.",
      challenge:
        "Two apps for one business usually means two copies of the same rules: pricing, validation, order states and API calls. They drift, and customers get different answers on web and mobile. The goal was both apps without paying for every feature twice.",
      approach: [
        "Created shared packages for business logic, types and utilities, cross-platform UI primitives, and common ESLint and TypeScript config.",
        "Built the web app with React 19, Vite, Tailwind CSS and shadcn/ui, using AG Grid for the dense data views business buyers work in.",
        "Built the mobile app with Expo Router: fabric catalogue and viewer, quick order, lists, orders, addresses, payment methods and company details.",
        "Shared data access and form validation through TanStack Query, React Hook Form and Zod, with Zustand for app state, so both apps behave the same way.",
      ],
      decisions: [
        {
          title: "Share logic, not screens",
          body: "Business rules and data access are shared; screens are written for each platform. Web buyers want dense grids and mobile buyers want quick taps, and one UI for both serves neither.",
        },
        {
          title: "One repo, one review",
          body: "Web, mobile and shared packages live in one repo with Git hooks, so a change to an order rule is reviewed once and lands in both apps together.",
        },
      ],
    },
  },
  {
    id: "attendance",
    slug: "face-recognition-geofenced-attendance-saas",
    title: "Face and geo-fence attendance SaaS",
    domain: "HR tech",
    metaDescription:
      "How I built a multi-tenant attendance SaaS with face recognition and geo-fencing: an Express and Prisma API, a React admin and a Flutter app. By Anurag Singh.",
    summary:
      "I built a SaaS that verifies attendance with face recognition inside a geo-fence, with an Express API, a React admin and a Flutter app.",
    role: "Architecture and full-stack build across API, web and mobile.",
    stack: ["Node.js", "Prisma", "AWS Rekognition", "Flutter", "React"],
    mock: "kyc",
    page: {
      overview:
        "This SaaS platform replaces attendance registers and fingerprint machines. Employees punch in from their phones, and a punch only counts if their face matches and they are inside their workplace's geo-fence. I built the Express and TypeScript API, the React admin and the Flutter app.",
      challenge:
        "Attendance fraud is easy when a punch is just a button: someone punches in for a colleague, or from home. The platform had to prove who and where at the moment of the punch, and still handle real life: field work, missed punches, leave, supervisor-approved corrections and payroll at month end. It also had to keep many companies' data apart.",
      approach: [
        "Built a TypeScript monorepo with an Express API, Prisma on PostgreSQL, and shared Zod schemas for the API contract used by both the server and the web app.",
        "Used AWS Rekognition for face matching and geo-fenced workplaces for location checks, with identity verification during onboarding.",
        "Covered the HR flow around a punch: leave, punch corrections, field work, policies, payroll, reports, audit logs and WhatsApp notifications.",
        "Built the Flutter app with Riverpod, GoRouter and Dio for punching, leave, corrections and a supervisor view, plus a React admin with a super-admin above every organisation.",
      ],
      decisions: [
        {
          title: "One contract, validated twice",
          body: "Request and response shapes live in a shared Zod package, so the API validates what it receives and the web app is typed from the same source.",
        },
        {
          title: "Many companies from day one",
          body: "Organisations, workplaces and policies are first-class, so onboarding a new customer is configuration rather than code.",
        },
      ],
    },
  },
  {
    id: "fleet",
    slug: "flutter-fleet-trip-authorization-gps-app",
    title: "Fleet trip authorisation app",
    domain: "Logistics",
    metaDescription:
      "How I built a Flutter fleet app for trip requests, OTP authorisation, manager approvals and background GPS, built with Riverpod and GoRouter. By Anurag Singh.",
    summary:
      "I built a Flutter app that takes a fleet trip from request to OTP authorisation, background GPS tracking and close-out.",
    role: "Architecture and Flutter development of the driver and approver app.",
    stack: ["Flutter", "Riverpod", "GoRouter", "Django REST"],
    mock: "route",
    page: {
      overview:
        "This enterprise app digitises how a fleet operation authorises vehicle trips. Drivers request a trip, receive authorisation by OTP, record the odometer at the start, are tracked by GPS while driving, and record the odometer again to close the trip. Heads of department approve trips in the same app. I built it in Flutter against a Django REST Framework backend.",
      challenge:
        "Paper trip slips are slow to approve and easy to fake. The app had to enforce the order of steps, keep tracking a trip when the phone is locked or the app is in the background, and follow approval rules the company can change on the server without shipping a new app.",
      approach: [
        "Structured the app as feature-first Clean Architecture, with presentation, domain and data layers inside each feature and shared code in a core module.",
        "Used Riverpod with code generation for state, and GoRouter with named routes and auth-based redirects.",
        "Built background location tracking with a foreground service and notification, so an active trip keeps reporting GPS when the screen is off.",
        "Added a head-of-department portal for approvals and OTP history, trip history with filters, fuel requests and in-app update checks.",
      ],
      decisions: [
        {
          title: "Approval rules stay on the server",
          body: "The app never decides who approves a trip. Routing rules live server-side, so the business can change approvers without an app release.",
        },
        {
          title: "Typed errors",
          body: "Network, auth and validation failures are separate exception types, so each screen shows the right message instead of a generic error.",
        },
      ],
    },
  },
  {
    id: "school",
    slug: "flutter-school-app-role-based-permissions",
    title: "One school app for teachers and students",
    domain: "EdTech",
    metaDescription:
      "How I built one Flutter app for both teachers and students, with server-issued permissions, Clean Architecture, Riverpod and offline caching. By Anurag Singh.",
    summary:
      "I built one Flutter app for both teachers and students, where everything a user sees comes from server-issued permissions.",
    role: "Architecture and Flutter development.",
    stack: ["Flutter", "Riverpod", "GoRouter", "Hive", "freezed"],
    mock: "feed",
    page: {
      overview:
        "This education platform gives teachers and students one Flutter app instead of two. What each person can see and do comes from the permission set the server issues at login. I designed the architecture and built the app.",
      challenge:
        "Schools often want separate teacher and student apps, but two apps mean two codebases, two releases and features that drift. One app usually ends up full of role checks scattered across screens. The goal was one codebase with no duplicate routers and no teacher-or-student checks sprinkled through the UI.",
      approach: [
        "Used Clean Architecture with a strict inward rule: the domain layer has no Flutter, Dio, JSON or Hive imports, and presentation talks only to use cases.",
        "Built access control on permissions, not roles: roles are default bundles, and the server can add or remove permissions at login.",
        "Guarded routes and filtered navigation tabs by permission in GoRouter, and showed or hid individual widgets with one permission widget.",
        "Covered the school day: timetable, attendance, assignments, exams and marks, fees, leave, messages, live classes, lesson plans, gallery and calendar.",
      ],
      decisions: [
        {
          title: "Permissions, not roles",
          body: "Asking whether a user can grade assignments, rather than whether they are a teacher, turns a new role or a one-off exception into a server change instead of an app release.",
        },
        {
          title: "Features never import each other",
          body: "Each feature depends only on core and shared code, which keeps a large feature set independent and safe to change.",
        },
      ],
    },
  },
  {
    id: "kiosk",
    slug: "flutter-airport-duty-free-kiosk-app",
    title: "Duty-free self-service kiosk",
    domain: "Travel retail",
    metaDescription:
      "How I built a Flutter self-service kiosk for airport duty-free shopping: document scans, allowance limits, card payments and printed receipts. By Anurag Singh.",
    summary:
      "I built a Flutter kiosk where travellers scan their documents, shop within their duty-free allowance, pay and get a printed receipt.",
    role: "Flutter kiosk app and hardware integration.",
    stack: ["Flutter", "Kiosk mode", "Serial devices", "POS payments"],
    mock: "kyc",
    page: {
      overview:
        "This self-service kiosk lets travellers at an airport duty-free store shop without queuing at a counter. They scan their passport and boarding pass, browse products, see their remaining duty-free allowance, pay on the card terminal and collect a printed receipt. I built the Flutter app and its integration with the store's middleware and hardware.",
      challenge:
        "A kiosk is used by a stranger in a hurry, then by the next one, with nobody watching. It must never let anyone leave the app, must enforce customs allowances correctly, and must talk to real hardware: scanners, a payment terminal and a thermal printer. Then it has to reset cleanly for the next traveller.",
      approach: [
        "Locked the app in kiosk mode on Android tablets and Windows, and returned it to the welcome screen automatically after every order.",
        "Validated each traveller's passport and boarding pass through the middleware API, which returns their allowance and purchase limits.",
        "Synced products, prices, offers and allowances at startup, and showed discounts and the remaining allowance in real time as the cart changed.",
        "Integrated card and UPI payment on a POS terminal, thermal receipt printing, serial-port devices and camera scanning, in English and Hindi.",
      ],
      decisions: [
        {
          title: "Offers live on the server",
          body: "Mix-and-match promotions change often, so the middleware calculates them rather than the kiosk, and every kiosk shows the same price.",
        },
        {
          title: "Reset is a feature",
          body: "A clean welcome screen after each order, with nothing left from the last traveller, matters as much for privacy as for the next customer.",
        },
      ],
    },
  },
  {
    id: "chapter-accounting",
    slug: "flutter-laravel-chapter-accounting-app",
    title: "Chapter accounting app",
    domain: "Membership organisations",
    metaDescription:
      "How I built a mobile-first accounting app for chapter treasurers of a business networking group, with Flutter, Riverpod, Hive and Laravel. By Anurag Singh.",
    summary:
      "I built a mobile-first accounting app for chapter treasurers of a business networking organisation, in Flutter on a Laravel API.",
    role: "Mobile app and Laravel API, from screen map and API contract to release.",
    stack: ["Flutter", "Riverpod", "Hive", "Laravel"],
    mock: "chart",
    page: {
      overview:
        "Chapters of a business networking organisation collect member fees, pay for meetings and venues, and report back to members, and the treasurer usually does it in spreadsheets. I built a mobile-first accounting app for that job: Flutter with Riverpod, GoRouter, Dio and Hive on the phone, and a Laravel API with Sanctum and MySQL behind it.",
      challenge:
        "A treasurer is a volunteer with a day job, not an accountant. Recording payments, expenses, meetings and the ledger had to be quick on a phone, the president and members needed the right view of the numbers, and financial data had to stay protected on a device that holds everything else too.",
      approach: [
        "Wrote the screen map, architecture notes and API contract before building, so the app and the API were designed against the same document.",
        "Built the Flutter app feature-first, with Riverpod for state, GoRouter for navigation and Hive for offline local data.",
        "Built the Laravel API with Sanctum authentication and role-based access for treasurers, presidents and members.",
        "Built a companion Flutter client with Bloc and clean architecture that adds biometric login and screenshot protection on financial screens.",
      ],
      decisions: [
        {
          title: "Contract first",
          body: "Agreeing the API contract up front let mobile and backend work move in parallel, and kept open questions in one written list instead of chat threads.",
        },
        {
          title: "Protect the screen, not just the server",
          body: "Biometric unlock and blocked screenshots on financial screens protect data on the device itself, where many real-world leaks happen.",
        },
      ],
    },
  },
  {
    id: "salon",
    slug: "salon-booking-platform-flutter-react",
    title: "Salon chain booking and POS platform",
    domain: "Beauty and wellness",
    metaDescription:
      "How I built a salon chain platform: Flutter customer and staff apps and a React web app with booking, POS and franchise tools, on a PHP API. By Anurag Singh.",
    summary:
      "I built a salon chain's platform: Flutter apps for customers and staff, and a React web app with booking, POS and franchise tools.",
    role: "Full-stack development and CI/CD across mobile, web and API.",
    stack: ["Flutter", "React", "PHP", "MySQL", "Firebase"],
    mock: "feed",
    page: {
      overview:
        "This platform runs a salon chain's customer bookings and day-to-day operations. I built two Flutter apps, one for customers and one for staff, a React and Vite web app, and the PHP API they share, with automated deployment from GitHub Actions.",
      challenge:
        "A salon chain sells services, products and memberships across branches and franchises. Customers want to find a salon, book a slot and pay; staff need appointments, attendance and chat; the business needs point of sale, offers, VIP plans and franchise management. All of it has to agree on the same bookings and prices.",
      approach: [
        "Built the customer app in Flutter for salon search by location, services, offers, cart and checkout, bookings, chat and referrals.",
        "Built a separate staff app for appointments, attendance and chat, so employees see only what they need.",
        "Built the React web app for customers and admins, including booking, point of sale, franchise, VIP, blog and careers sections.",
        "Set up CI/CD that builds the web app and syncs the API on every push, while keeping server-side configuration out of every sync.",
      ],
      decisions: [
        {
          title: "Two apps, not one",
          body: "Customers and staff have almost nothing in common day to day, so separate apps keep both simple and let each ship on its own schedule.",
        },
        {
          title: "Deploys that can't overwrite config",
          body: "The pipeline excludes environment and database configuration from every sync, so a routine release can never overwrite production settings.",
        },
      ],
    },
  },
  {
    id: "ai-crm",
    slug: "ai-social-listening-crm-nestjs-fastapi",
    title: "AI social listening and CRM platform",
    domain: "SaaS and AI",
    metaDescription:
      "How I built a multi-tenant AI social listening and CRM platform: a NestJS modular monolith, a FastAPI AI service and a React 19 front end. By Anurag Singh.",
    summary:
      "I built a multi-tenant platform for social listening and customer engagement, with a NestJS API, a FastAPI AI service and a React front end.",
    role: "Architecture and full-stack build.",
    stack: ["NestJS", "FastAPI", "React", "Prisma", "Redis"],
    mock: "feed",
    page: {
      overview:
        "This SaaS platform brings social listening, customer engagement and AI-driven analytics together for businesses. I set it up as a monorepo with a NestJS modular monolith for the API, a separate FastAPI service for AI inference and a React 19 front end, deployed together behind a Caddy reverse proxy.",
      challenge:
        "AI features change faster than the rest of a product and usually run in Python. Bolting them into the main API couples languages and release cycles. The platform also serves many organisations, so one customer's data must never appear in another's dashboard.",
      approach: [
        "Built the API as a NestJS modular monolith on Prisma, PostgreSQL and Redis, and kept AI inference in its own FastAPI service.",
        "Shared types, Joi and Zod validation schemas, constants and a typed API client across the monorepo packages.",
        "Scoped every query to the organisation to isolate tenants in the application layer, with database row-level security planned for a later milestone.",
        "Packaged everything with Docker Compose behind Caddy under one domain, and recorded the key choices in architecture decision records.",
      ],
      decisions: [
        {
          title: "A modular monolith first",
          body: "Modules with clear boundaries in one deployable keep the system simple to run today, with a clean path to split services out only when there's a real reason.",
        },
        {
          title: "AI in its own service",
          body: "Running inference in a separate Python service lets the AI side use the right libraries and ship on its own cadence without destabilising the core API.",
        },
      ],
    },
  },
];
