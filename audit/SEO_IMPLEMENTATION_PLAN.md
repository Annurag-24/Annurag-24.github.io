# SEO and GEO implementation plan

Status key: DONE (code changed and verified), OWNER (needs your access or approval), REC (recommendation, not built).

## P0 Technical blockers

| # | Item | Status | Verification |
|---|---|---|---|
| 1 | Deploy V2 to production (`/work-with-me/` and the resume PDF are 404 live) | OWNER | `curl` after deploy |
| 2 | Remove `noindex` from 7 redirect stubs that already carry a canonical to the new URL | DONE | Built HTML: 0 pages with noindex except 404 |
| 3 | `/work/` title 63 to 57 characters | DONE | Audit script |

## P1 Identity and relevance

| # | Item | Status |
|---|---|---|
| 4 | Home title "Anurag Singh \| Senior Mobile Engineer: Flutter, Android, iOS" (60) | DONE |
| 5 | Home meta description 134 to 160, adds India | DONE |
| 6 | JSON-LD `inLanguage` aligned to `en-IN` | DONE |
| 7 | Align GitHub bio, profile README, repo description, LinkedIn, Contra, Twine to "Senior Software Engineer (Module Lead)", Flutter strongest, React Native working knowledge | OWNER |
| 8 | Reciprocal contextual links between hubs, posts, case studies and the experience page | **DONE in V4** (18 pairs, `content/crosslinks.ts`; blog index from home still not added) |
| 9 | Dedicated `/experience/` page, roles from `content/experience.ts` | **DONE in V4** (WebPage, Role list, breadcrumb) |
| 10 | `how-to-hire-an-app-developer` vs the hiring blog post | **DONE in V4**: both kept, differentiated (process vs interview questions) |

## P2 Authority

| # | Item | Status |
|---|---|---|
| 11 | Publish articles from `CONTENT_PUBLICATION_ROADMAP.md`, using real episodes | OWNER |
| 12 | Screenshots and outcomes for 3 best case studies | OWNER |
| 13 | DevLens: README with screenshots, pub.dev or releases listing, one write-up | OWNER |

## P3 Measurement

| # | Item | Status |
|---|---|---|
| 14 | Google Search Console property, sitemap, Bing import, IndexNow (workflow step exists) | OWNER (see `SEARCH_CONSOLE_SETUP.md`) |
| 15 | Privacy-conscious analytics (no cookies) | Deferred by owner decision (V4) |

## Explicitly not planned

New location pages, Dubai page, keyword-variation pages, bought links, fake profiles, FAQ-only schema, AI-specific markup beyond `llms.txt`.

## Platform limits

GitHub Pages: no 301s, no custom response headers. Moving to a host that supports them (Vercel config already exists for the old alias) would give true redirects and CSP, at the cost of changing the canonical origin. Not recommended before indexing stabilises.
