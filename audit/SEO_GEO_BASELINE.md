# SEO and GEO baseline (V3)

Date: 2026-12-24. Method: source read, `npm run check`, `npm run build`, a script over every built `out/**/index.html`, `curl` against production, Lighthouse (Chrome for Testing, mobile default, local static server), `gh api` for GitHub, WebSearch for SERP context.

## 0. Two baselines, not one

| | Production (`annurag-24.github.io`) | Working tree (uncommitted V2 plus other-session consolidation) |
|---|---|---|
| Version | Pre-V2 | V2 |
| `/work-with-me/` | **404** | 200 |
| `/Anurag_Singh_Resume.pdf` | **404** | present in `public/` |
| `/robots.txt` header comment | "available for new projects (Android, iOS, Flutter, React Native)" | senior-roles wording |
| Sitemap | 35 URLs | 31 URLs |
| Old hire URLs | live pages | redirect stubs |

**Finding P0-1 (owner action): none of V2, and none of this V3 work, is live.** Every claim below about the working tree is verified locally only. Nothing was committed, pushed or deployed (instruction 14).

Note on process: another Claude session was editing this tree while this audit started (topics 10 to 6, new stubs). The baseline here is the settled tree after it went quiet.

## 1. Checks that passed (working tree, before V3 edits)

- Lint, typecheck, 50 tests, production build: all green.
- 31 sitemap URLs, every one resolves to a built file. `robots.txt` allows all and names AI crawlers.
- Every indexable page: unique title and meta description, one H1, canonical, OG image, `lang="en-IN"`, no `<img>` without alt.
- 72 JSON-LD blocks, all parse. Types: Person, WebSite, ProfilePage, CollectionPage, BreadcrumbList, Article/BlogPosting, FAQPage, SoftwareSourceCode, OfferCatalog.
- No broken internal links (built-HTML scan of every `href="/..."`).
- Live: HTTPS with HSTS, Google site-verification file and IndexNow key file both return 200.

## 2. Findings

| ID | Sev | Finding | Evidence | URLs | Status |
|---|---|---|---|---|---|
| P0-1 | High | V2 not deployed | `curl` 404 on `/work-with-me/`, `/Anurag_Singh_Resume.pdf` | site-wide | Owner |
| P0-2 | Med | Redirect stubs combined `noindex` with a canonical to another URL. Google treats that as conflicting signals and can drop the consolidation | `<meta robots noindex>` and `rel=canonical` to target in 7 stubs | `/hire-freelance-developer/`, `/hire-flutter-react-native-developer/`, `/react-native-developer/`, `/android-app-developer/`, `/ios-app-developer/`, `/app-developer-for-startups/`, a retired case-study URL | **Fixed** |
| P0-3 | Low | `/work/` title 63 characters, truncates in results | audit script | `/work/` | **Fixed** (57) |
| P1-1 | Med | Home title did not name the stack; "Mumbai" only. Primary keywords (Flutter, Android, iOS) absent from the most important `<title>` | title 54 chars | `/` | **Fixed** (60) |
| P1-2 | Low | Home meta description 134 characters, under-uses the snippet and omitted "India" | audit script | `/` | **Fixed** (160) |
| P1-3 | Low | JSON-LD `inLanguage: "en"` while `<html lang="en-IN">` | `lib/schema.ts` | all | **Fixed** |
| P1-4 | Med | GitHub profile README, bio and portfolio repo description contradict the site (see GEO audit) | `gh api` | github.com/Annurag-24 | Owner |
| P1-5 | Low | All 5 blog posts carry the same `publishedAt` (2026-12-22): reads as a batch, weak freshness signal | `content/blog.ts` | `/blog/*` | Recommendation |
| P1-6 | Med | Topic pages are written in a freelance-hiring voice; the stated goal is senior-role and leadership discovery. Intent mismatch, not a technical fault | page copy, SERP check | topic hubs | Recommendation |
| P2-1 | Med | Case studies are 430 to 545 words, no screenshots, no outcomes (owner has supplied none) | word count | `/work/*` | Owner input needed |
| P2-2 | Low | No analytics at all | grep of `app/`, `components/` | site-wide | Recommendation |
| P2-3 | Info | Resume PDF has a descriptive Title but no Author, untagged | `pdfinfo` | `/Anurag_Singh_Resume.pdf` | Owner (PDF left unchanged by owner choice) |
| P3-1 | Info | No security headers beyond HSTS (CSP, X-Content-Type-Options, frame protection). GitHub Pages cannot set custom headers | `curl -I` | site-wide | Platform limit |
| P3-2 | Info | Redirects are client-side (meta refresh). GitHub Pages cannot send 301 | design | stubs | Platform limit |

Not found: indexability blockers, duplicate content among live pages, redirect chains or loops, broken internal links, missing alt text, missing H1.

## 3. Performance (lab, not field)

Lighthouse mobile default, local static server, one run each:

| Page | Perf | A11y | BP | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| `/` | 96 | 100 | 100 | 100 | 2.3 s | 40 ms | 0 |
| `/work-with-me/` | 98 | 100 | 100 | 100 | 1.8 s | 10 ms | 0 |
| `/flutter-developer/` | 98 | 100 | 100 | 100 | 2.0 s | 10 ms | 0 |

The earlier V2 report recorded 100 and LCP 1.1 s for home. The difference is not explained: the tool, machine and run count differ, and the other session added a `MotionProvider` in the same window. Treat as unattributed lab variance; no field (CrUX) data exists for a site this size.

## 4. Scores

### Baseline SEO score: 78 / 100 (working tree)

| Category | Max | Score | Basis |
|---|---|---|---|
| Crawl and indexability | 20 | 17 | Sitemap, robots, canonicals clean; stubs had noindex plus canonical |
| On-page metadata | 15 | 12 | One 63-char title, short home description, stack missing from home title |
| Structured data | 15 | 13 | Valid and visible-content aligned; language mismatch |
| Architecture and internal linking | 10 | 7 | Footer reaches every hub; blog index has no in-body links; some hubs have 1 in-body inbound link |
| Performance (lab) | 15 | 13 | Lighthouse 96 to 98, CLS 0; no field data |
| Content depth and E-E-A-T | 15 | 10 | Specific case studies, no outcomes or screenshots, thin entity page, batch-dated blog |
| Security and HTTP | 5 | 3 | HTTPS and HSTS only (platform limit) |
| Measurement | 5 | 3 | Verification and IndexNow files exist; no analytics, no baseline |
| **Total** | 100 | **78** | |

Production as deployed scores lower on identity and content (stale, V2 absent) but was not scored separately.

### Baseline GEO readiness: 62 / 100

| Category | Max | Score | Basis |
|---|---|---|---|
| On-site answerability of the 11 questions in the brief | 45 | 38 | 10 of 11 answered clearly and verifiably on the site; "what makes his experience different" is implied, not stated in one passage |
| Machine access | 20 | 18 | `llms.txt`, `llms-full.txt`, Markdown twin of every page, JSON-LD, crawlers allowed |
| Off-site corroboration | 25 | 6 | GitHub README and bio contradict the site; LinkedIn not verifiable here (301 to a login wall); no third-party mentions found |
| Measured citations | 10 | 0 | No evidence either way. Not measurable from here |
| **Total** | 100 | **62** | |

Both scores measure readiness and hygiene. They are not rankings and do not predict traffic.
