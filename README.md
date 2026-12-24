# Anurag Singh: portfolio

Personal portfolio of Anurag Singh, Senior Software Engineer and Module Lead. The home page walks through selected work, experience, skills, how I lead, independent client launches and contact.

**Live:** https://annurag-24.github.io

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, static HTML export) |
| Hosting | GitHub Pages, deployed by GitHub Actions |
| Language | TypeScript, strict mode |
| UI | React 19 |
| Styling | Tailwind CSS v4 with design tokens in `@theme`, CSS Modules for complex illustrations |
| Motion | Motion (`motion/react`): scroll-linked transforms, springs, presence, in-view reveals |
| Fonts | Outfit and Figtree, self-hosted through `next/font/local` |
| Testing | Vitest content-contract tests |
| Quality | ESLint (Next core web vitals and TypeScript rules), `tsc` typecheck |
| CI/CD | GitHub Actions: checks on every push and PR, deploy to Pages from main |

## Architecture

```
app/                    routes and metadata
  layout.tsx            fonts, site-wide metadata, viewport
  page.tsx              composes the sections
  work/[slug]/page.tsx  one statically generated page per case study (Article + BreadcrumbList)
  opengraph-image.png   1200×630 link-preview card
  llms.txt/route.ts     /llms.txt generated from content at build time
  not-found.tsx, robots.ts, sitemap.ts, icon.svg, apple-icon.png
content/                every word on the page, as typed data
  types.ts              CaseStudy, Launch, Role, SkillGroup, ...
  profile.ts, work.ts, launches.ts, skills.ts, experience.ts
components/
  chrome/               Header, MobileNav, shared nav data, Footer
  sections/             Hero, Work, Experience, Skills, Process, Launches, About, Contact
  work/                 CaseCard and the animated MockScreen illustrations
  mascot/               Crab (pure SVG logo mark, also used on the 404 page)
  ui/                   Container, Reveal, SectionHeader, ButtonLink, Chip
lib/                    cn(), JSON-LD graph (schema.ts), llms.txt builder
tests/                  content and structure tests (Vitest)
scripts/                generate-og.py (preview images), e2e_smoke.py (browser smoke test)
```

**How it fits together**

- **Content is separate from presentation.** Sections import typed arrays from `content/`, so updating a role or a launch never means touching JSX.
- **Server components by default.** Only components that need the browser (scroll-linked motion, the mobile menu, the contact copy button) opt in with `"use client"`.
- **Fully static.** `output: "export"` turns every route into a plain file in `out/`. There is no server at all, and no external font or image requests.
- **Light-first design tokens.** `app/globals.css` names colours by role (ground, text, accent), so a retheme is a token change. The case-study illustration screens keep their own fixed dark palette in `components/work/mocks.module.css`.
- **Accessibility.** The page uses semantic landmarks and labelled sections, has visible focus rings, and gives decorative art `aria-hidden`. Visitors whose system is set to reduce motion get a still version of the page.

## Resume

The download is `public/Anurag_Singh_Resume.pdf`, served at `/Anurag_Singh_Resume.pdf`. It is built from `scripts/resume/resume.html` with `python3 scripts/resume/build.py` (Playwright must be installed); it is the owner's resume with the headline, relocation line and phone number changed for public use. The original is not in the repository. To update it, edit the HTML and rebuild, or replace the PDF under the same name. `ResumeLink` renders nothing if the file is missing, so the site never links to a dead file. Filename and label live in `content/resume.ts`.

## SEO and GEO

- **Structured data:** one JSON-LD graph (`lib/schema.ts`) with `Person` (job, employer, location, college, skills, `sameAs` LinkedIn and GitHub), `WebSite`, `ProfilePage` (with `dateModified` and the work and published apps as lists) and `FAQPage`.
- **Crawlable by default:** every word is server-rendered and visible in the HTML; scroll animations only hide content that starts below the fold, after hydration.
- **For AI assistants:** a third-person About passage, an answer-first FAQ, `/llms.txt` generated from the same content, and `robots.txt` naming GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot and other AI crawlers.
- **Case study pages:** `/work/<slug>/` pages with keyword-first slugs, their own titles, descriptions and canonicals, `Article` schema authored by the `Person`, breadcrumbs, and links from the homepage cards.
- **Identity and indexing:** `rel="me"` links to LinkedIn and GitHub, and an IndexNow key (`public/<key>.txt`). After every deploy, CI submits the sitemap URLs to Bing and other IndexNow engines.
- **Freshness:** bump `site.lastUpdated` in `content/profile.ts` when content changes. It feeds the visible date, the sitemap `lastmod` and the schema `dateModified`.
- **Verification:** add `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION` as repository variables (Settings → Secrets and variables → Actions → Variables). The deploy build passes them in, and the verification tags appear on the page.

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
push to main ─▶ same checks ▸ static export ▸ deploy to GitHub Pages
```

The deploy job only runs after every check passes, so a broken build never goes live. The repository uses SHA-256 object IDs, so the workflow checks out with plain `git` instead of `actions/checkout`.

The old Vercel address (`anurag-portfolio-lovat.vercel.app`) permanently redirects here through `vercel.json`, so search engines see one site.

## Content rules (enforced by `tests/content.test.ts`)

- Client confidentiality: no client, brand, customer or product names, store links or client-size claims anywhere in public content (case studies, launches, schema, llms.txt, Markdown, resume). Describe the industry and the work only. See `audit/CONFIDENTIALITY_POLICY.md`; `tests/site.test.ts` enforces it.
- Copy contains no performance figures (percentages or "N+" counts).
- Every external link uses https, ids are unique, and each launch shows either links or a status.

### Preview images

Each hire, expertise and case page has its own 1200×630 preview image in `public/og/`. After changing a page title, run `npm run build && python3 scripts/generate-og.py && npm run build` and commit the images. A test fails if any page is missing its image.
