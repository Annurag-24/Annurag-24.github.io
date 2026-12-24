# Portfolio audit report

Scope: the whole repository (Next.js 16.5.1 static export, React 19.3.1, Tailwind 4.3.3, motion 15), audited 24 December 2026 against the built output of 82 static pages (35 in the sitemap).

## Inventory

| Area | What exists |
|---|---|
| Routes | `/`, `/work`, 16 `/work/[slug]` case studies, `/blog` and 5 posts, 10 topic landing pages, the hire page, a noindex redirect stub (`/hire-freelance-developer`), 404 |
| Machine outputs | `sitemap.xml`, `sitemap.md`, `robots.txt`, `llms.txt`, `llms-full.txt`, 35 Markdown twins under `/md`, web manifest, 35 generated Open Graph images |
| Content | Typed modules in `content/` (profile, experience, skills, work, blog, FAQ, hire, topics); structured data in `lib/schema.ts` |
| Tests | 45 Vitest tests (content, SEO outputs, structure), plus a 13-step browser smoke test in `scripts/e2e_smoke.py` |
| Deploy | `.github/workflows/ci.yml`: lint, typecheck, test, build, GitHub Pages deploy, IndexNow ping |

Baseline before any change: lint, typecheck, 38 tests and build all green, `npm audit` 0 vulnerabilities, Lighthouse 98 to 100 on every category.

## Honest verdict on the starting point

The engineering was already strong. The problems were positioning and design, not plumbing:

1. A recruiter reading the old home page learned "mobile app developer for hire, available for new projects". "Senior Software Engineer and Module Lead" appeared nowhere above the fold. The page read as a freelancer storefront.
2. The visual identity was a dark, playful theme: a full-screen crab loader, a cursor ring, magnetic buttons, a star field, two crossing marquee bands, a whole "Meet Dart" section and rotating gradient borders. None of it helps a hiring manager decide, and the loader delayed content for every first visit.
3. There was no navigation at all on phones below 1024px.
4. React Native was presented on equal footing with Flutter in many places, which does not match your stated proficiency.

## Findings

| # | Severity | Finding | Status |
|---|---|---|---|
| 1 | High | No mobile navigation (nav hidden below `lg`, nothing replaced it) | Fixed: accessible menu button, Escape closes, focus returns |
| 2 | High | Headline, title and meta framed as "mobile app developer for hire", not senior engineer and module lead | Fixed: new H1, title, description, share text, Open Graph images |
| 3 | High | A launch link pointed at `[client domain]`, whose TLS certificate has expired (browsers show a security warning) | Link removed; Play Store link kept. Needs your decision, see below |
| 4 | High | React Native described as equal to Flutter ("Both.", "ships production apps in both") | Fixed on home, FAQ, skills. Dedicated pages still need your approval, see below |
| 5 | Medium | First-visit loader (1.1 s plus 0.9 s exit) delayed content | Removed |
| 6 | Medium | Decorative motion with no purpose: cursor ring, magnetic buttons, star field, marquee bands, rotating borders, glow shadows, "Meet Dart" section | Removed |
| 7 | Medium | Header hid itself on scroll-down, which disorients keyboard and screen-reader users | Now a static fixed header |
| 8 | Medium | `/work` and `/blog` skipped from H1 to H3 | Fixed with a screen-reader H2 |
| 9 | Medium | No skip link; 404 and several pages lacked a `main` landmark id | Fixed |
| 10 | Medium | Form placeholder and select placeholder below 4.5:1 once retinted | Fixed |
| 11 | Medium | Contact form sends through a third party without saying so | One-line disclosure added |
| 12 | Medium | GitHub Actions pinned to floating tags | Pinned to commit SHAs; `npm audit --audit-level=high` added |
| 13 | Low | Recruiter order: independent launches shown before experience | Reordered: work, experience, skills, how I lead, launches, about, contact |
| 14 | Low | Skills heading was a crab pun ("Left claw, right claw, and the shell.") | Replaced |
| 15 | Low | Case cards showed role but not the engineering decision | Added "Key decision" line from the existing case content |
| 16 | Low | Dead code after the above | Deleted: intro loader, cursor ring, ticker, story section, live mascot, eye-follow hook, skills border CSS, unused keyframes and mascot props |

A regression I introduced and then caught: the case-study illustration screens read the global colour tokens, so retinting to light flipped their text and backgrounds. They now carry their own fixed dark palette (`--m-*` variables in `mocks.module.css`).

## What changed (before and after)

| | Before | After |
|---|---|---|
| Theme | Dark only | Light first, role-named tokens in `globals.css` |
| Home H1 | "Mumbai mobile app developer ... available for new projects" plus a slogan | "Anurag Singh, Senior Software Engineer and Module Lead" plus "Mobile and web products, built and led from first sprint to store release." |
| Above the fold | Mascot and floating chips | Role, headline, summary, two CTAs, headshot card with verified facts |
| Mobile nav | None | Menu button with `aria-expanded`, Escape, focus return |
| Home page height (1440 px) | 12 380 px | 10 767 px |
| Home JS (gzip) | 260 KB | 251 KB |
| Home CSS (gzip) | 12 KB | 10 KB |
| Home HTML (gzip) | 40.7 KB | 35.5 KB |
| Tests | 38 | 45 Vitest plus 13 browser steps |

## Remaining issues and decisions for you

1. **Resume.** There is no CV file in the repository, so there is no resume button. I did not add a dead one. Send a PDF and I will wire it in.
2. **Availability wording.** The contact section now says "For senior engineering roles, technical leadership or a new app project". The repository never states you are open to roles. Confirm or reword.
3. **React Native.** `/react-native-developer`, the hire page title ("Android, iOS, Flutter and React Native") and the Flutter-versus-React-Native page still claim production strength in both. Your Experience entry (Mobile Lead, "led mobile delivery ... in React Native (Expo)") and the B2B ordering case study also show real React Native work. Please decide how strong the claim should be; I will not rewrite history entries without you.
4. **Freelance versus employment positioning.** The home page now leads with the senior role; the hire pages and 10 topic pages still sell freelance services. They are intact and linked from the footer and contact section. Decide whether that split is what you want.
5. **Mascot.** I kept the crab as a small logo mark and on the 404 page and removed it everywhere else. Revert if it is part of your brand.
6. **[client domain].** Tell the client their certificate expired, then I can restore the link.
7. **Real screenshots.** The case studies use animated illustrations (labelled as such). Genuine, NDA-safe screenshots would be the single biggest credibility upgrade.
8. **Measurable impact.** No outcomes, metrics or user counts exist in the repository, so none were added. If you have approved numbers, they belong in each case study.

## V2 update (2026-12-24)

Overall 87 to 89; recruiter readiness 78 to 86. See `V2_FINAL_REVIEW.md` for scores, what changed, and what only the owner can supply.

## V3 update (2026-12-24)

Overall 89, recruiter readiness 87. See `V3_FINAL_REVIEW.md`, `CLAIMS_TO_VERIFY.md` and `ASSET_REQUIREMENTS.md`.
