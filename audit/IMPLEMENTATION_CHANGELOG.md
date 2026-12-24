# Implementation changelog

All changes are in the working tree. Nothing is committed or pushed, so you can review with `git status` and `git diff`.

## Design system

- `app/globals.css`: tokens re-valued to a light-first palette, named by role (ground, raised surface, text, secondary text, accent, support). Accent is `#c2381a` (5.1:1 on the ground). Removed seven unused animation tokens and keyframes.
- `components/work/mocks.module.css`: case-study illustrations carry their own fixed dark palette (`--m-*`) so they no longer depend on the page theme.
- `app/layout.tsx`, `app/manifest.ts`: theme colour and colour scheme set to light; skip-to-content link added; loader script and hydration-warning suppression removed; share title and description rewritten.

## Components redesigned

| Component | Change |
|---|---|
| `Hero` | Rebuilt: role line, outcome-led H1, summary, two CTAs, profile links, and a headshot card of verified facts. No mascot, chips or star field |
| `Header` | Static fixed bar (no hide-on-scroll or progress glow); "Contact" CTA; new `MobileNav` (accessible menu) with shared `nav.ts` |
| `Contact` | Recruiter-first: email, copy, LinkedIn, GitHub, WhatsApp, project brief |
| `Footer` | Simplified, no outlined display name |
| `Skills`, `Launches`, `Process` | Plain cards and rows; removed rotating borders, coral flood hover and the walking mascot |
| `CaseCard` | Adds "Key decision" (first decision title already in the case content); calmer hover |
| `Crab` | Reduced to a logo mark (light outline, props actually used) |
| `MagneticLink` renamed `ButtonLink` | Same variants, no pointer-tracking motion, server component |
| `InquiryForm`, `Select` | Placeholder contrast, FormSubmit disclosure, light-theme shadows |
| `not-found` | Light, with `main` landmark |

## Removed (dead after the redesign)

`components/chrome/Intro.tsx`, `components/chrome/CursorRing.tsx`, `components/sections/Ticker.tsx`, `components/sections/Story.tsx`, `components/sections/skills.module.css`, `components/mascot/LiveCrab.tsx`, `components/mascot/useEyeFollow.ts`, `lib/intro.ts`, and the `ticker` and `orbit` fields in `content/profile.ts`.

## Content (facts unchanged, framing changed)

- `content/profile.ts`: headline role, H1, intro, title, description and a `facts` list. Every fact restates something already on the site. React Native is "working knowledge".
- `content/faq.ts`, `content/skills.ts`: Flutter named as the main cross-platform framework; React Native as working knowledge.
- `content/launches.ts`: removed the `[client domain]` link (expired certificate).
- `site.lastUpdated` set to 2026-12-24.

## Architecture and structure

- Home sections reordered: Work, Experience, Skills, How I lead, Launches, About, Contact.
- `<main id="main">` on every page; screen-reader H2 on `/work` and `/blog` lists.
- Server components where no browser API is needed (Hero, Header, Footer, ButtonLink).

## SEO and previews

- `scripts/generate-og.py`: light template, new footer line, and it now also renders the home image (`app/opengraph-image.png`) with new alt text. 34 page images in `public/og/` regenerated.

## Security and CI

- `.github/workflows/ci.yml`: all four actions pinned to commit SHAs; `npm audit --audit-level=high` step.

## Tests and docs

- `tests/site.test.ts` (7 tests), `scripts/e2e_smoke.py` (13 browser steps).
- `README.md` updated to the new structure.
- Reports in `audit/`.

## Not changed on purpose

Routes and URLs, structured-data shape, sitemap entries, all case-study and blog text, hire and topic page copy, dependency versions, experience history.

## V2 (2026-12-24)

- Added `public/Anurag_Singh_Resume.pdf`, `content/resume.ts`, `components/ui/ResumeLink.tsx`, `components/ui/RoleBridge.tsx`; resume CTAs in Hero, Experience, Contact, and the work-with-me bridge.
- Rewrote `content/experience.ts`, `content/skills.ts`, `content/profile.ts` (facts, openTo, relocation, about) from the resume; adjusted the payments case study and launches to resume wording.
- Renamed the hire route to `work-with-me`, `react-native-developer` to `react-developer`; added three redirect stubs; retitled topic pages; reordered FAQ and contact to the hiring journey.
- Tests: resume file, CTA placement, relocation wording.

## V3 (2026-12-24)

Public resume rebuilt from `scripts/resume/`; relocation wording replaced; the two named healthcare and connected-device projects added as mobile experience; OMS case generalised and renamed; unverified role wording softened; topic pages consolidated with redirect stubs; `screenshots` and `outcome` support on case pages; `LazyMotion`; OG generator skips noindex pages; new claims and asset documents.
