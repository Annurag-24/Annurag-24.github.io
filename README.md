# Anurag Singh: portfolio

Personal portfolio of Anurag Singh, Senior Software Engineer and Module Lead. Dart, the crab mascot, walks you through selected work, client launches, skills, how I lead and my experience.

**Live:** https://anurag-portfolio-lovat.vercel.app

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, static prerendering) |
| Language | TypeScript, strict mode |
| UI | React 19 |
| Styling | Tailwind CSS v4 with design tokens in `@theme`, CSS Modules for complex illustrations |
| Motion | Motion (`motion/react`): scroll-linked transforms, springs, presence, in-view reveals |
| Fonts | Outfit and Figtree, self-hosted through `next/font/local` |
| Testing | Vitest content-contract tests |
| Quality | ESLint (Next core web vitals and TypeScript rules), `tsc` typecheck |
| CI/CD | GitHub Actions, plus Vercel Git integration with preview deploys on PRs |

## Architecture

```
app/                    routes and metadata
  layout.tsx            fonts, site-wide metadata, viewport
  page.tsx              composes the sections
  opengraph-image.tsx   link-preview card generated at build time
  not-found.tsx, robots.ts, sitemap.ts, icon.svg, apple-icon.png
content/                every word on the page, as typed data
  types.ts              CaseStudy, Launch, Role, SkillGroup, ...
  profile.ts, work.ts, launches.ts, skills.ts, experience.ts
components/
  chrome/               Intro (loader + context), Header, CursorRing, Footer
  sections/             Hero, Ticker, Work, Launches, Story, Skills, Process, Experience, Contact
  work/                 CaseCard and the animated MockScreen illustrations
  mascot/               Crab (pure SVG), LiveCrab, useEyeFollow hook
  ui/                   Container, Reveal, SectionHeader, MagneticLink, Chip
lib/                    cn() and the static crab SVG used by the OG image
tests/                  content contract tests
```

**How it fits together**

- **Content is separate from presentation.** Sections import typed arrays from `content/`, so updating a role or a launch never means touching JSX.
- **Server components by default.** Only components that need the browser (pointer tracking, scroll-linked motion, the loader) opt in with `"use client"`.
- **Static by default.** Every route is prerendered at build time. There are no runtime APIs and no external font or image requests.
- **Dart is one component.** `<Crab>` takes props for palette, mouth, pupils, phone and walking or waving. Idle motion runs in CSS, so many crabs on the page stay cheap.
- **Accessibility.** The page uses semantic landmarks and labelled sections, has visible focus rings, and gives decorative art `aria-hidden`. Visitors whose system is set to reduce motion get a still version of the page.

## SEO and GEO

- **Structured data:** one JSON-LD graph (`lib/schema.ts`) with `Person` (job, employer, location, college, skills, `sameAs` LinkedIn and GitHub), `WebSite`, `ProfilePage` (with `dateModified` and the work and published apps as lists) and `FAQPage`.
- **Crawlable by default:** every word is server-rendered and visible in the HTML; scroll animations only hide content that starts below the fold, after hydration.
- **For AI assistants:** a third-person About passage, an answer-first FAQ, `/llms.txt` generated from the same content, and `robots.txt` naming GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and other AI crawlers.
- **Freshness:** bump `site.lastUpdated` in `content/profile.ts` when content changes. It feeds the visible date, the sitemap `lastmod` and the schema `dateModified`.
- **Verification:** set `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION` in Vercel to verify Google Search Console and Bing Webmaster Tools.

## Scripts

```bash
npm run dev        # local dev server
npm run lint       # ESLint
npm run typecheck  # next typegen + tsc --noEmit
npm test           # Vitest content contract
npm run build      # production build
npm run check      # lint + typecheck + test
```

## CI/CD

```
pull request ─▶ GitHub Actions: lint ▸ typecheck ▸ test ▸ build
             └▶ Vercel preview deployment, linked on the PR
push to main ─▶ same checks ▸ Vercel production deployment
```

The repository uses SHA-256 object IDs, so the workflow checks out with plain `git` instead of `actions/checkout`.

## Content rules (enforced by `tests/content.test.ts`)

- The jewellery retail client is under an active NDA. Its name and links must never appear.
- Copy contains no performance figures (percentages or "N+" counts).
- Every external link uses https, ids are unique, and each launch shows either links or a status.
