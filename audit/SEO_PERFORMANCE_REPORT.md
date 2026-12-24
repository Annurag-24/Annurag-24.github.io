# SEO, GEO and performance report

Measured with Lighthouse (Chrome for Testing, simulated throttling) against the production build served locally, plus source and built-HTML inspection.

## Lighthouse

| Page | Form factor | Before (P / A / BP / SEO) | After (P / A / BP / SEO) | After: LCP, TBT, CLS |
|---|---|---|---|---|
| `/` | Mobile | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 1.1 s, 40 ms, 0 |
| `/` | Desktop | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 0.3 s, 0 ms, 0 |
| `/work/` | Mobile | 100 / **98** / 100 / 100 | 100 / **100** / 100 / 100 | 1.1 s, 20 ms, 0 |
| `/work/` | Desktop | 100 / **98** / 100 / 100 | 100 / **100** / 100 / 100 | 0.3 s, 0 ms, 0 |
| `/hire-flutter-react-native-developer/` | Mobile | not measured | 100 / 100 / 100 / 100 | 1.1 s, 20 ms, 0 |
| `/hire-freelance-developer/` (noindex redirect stub) | Mobile | 99 / 100 / 100 / 100 | **90** / 100 / 100 / 100 | 3.6 s |

The one regression is the redirect stub: LCP moved from 1.2 s to 3.6 s and it reproduced on a re-run. The page is `noindex`, only reached from old links, and immediately forwards to the hire page (which scores 100), so I did not chase it further. A proper fix is a real 301, which GitHub Pages cannot do.

Field Core Web Vitals (CrUX) are not available for a site this small; the numbers above are lab data only, and INP cannot be measured in lab runs (TBT is the proxy).

## Weight

| | Before | After |
|---|---|---|
| Client JS, gzip | 260 KB | 251 KB |
| CSS, gzip | 12 KB | 10 KB |
| Home HTML, gzip | 40.7 KB | 35.5 KB |
| Images | 1.7 MB in `public/` (hero photo is a 480 px WebP; 34 social images are only fetched by crawlers) | unchanged |

Critical view: 251 KB of JavaScript is heavy for a static portfolio. It is mostly the Next.js runtime plus the `motion` library, which exists only for scroll reveals and two timeline fills. Replacing those with CSS and a 30-line IntersectionObserver would save roughly a fifth of it. Not done: Lighthouse is already 100 and the change touches every section. Say if you want it.

## SEO checklist

| Item | Result |
|---|---|
| Titles | Unique per page, at most 60 characters, enforced by tests. Home is now "Anurag Singh \| Senior Mobile Software Engineer, Mumbai" (53) |
| Meta descriptions | 120 to 160 characters, enforced by tests. Home rewritten (third person, role first) |
| Canonical URLs | Present on every page (`alternates.canonical`) |
| Open Graph and Twitter | `summary_large_image`; 35 generated 1200x630 previews (34 page images plus the home image) regenerated in the new light style, home image with the new headline and alt text |
| Sitemap and robots | `sitemap.xml` lists 35 URLs with `lastModified` from `site.lastUpdated` (bumped to 2026-12-24); `robots.txt` names the AI crawlers deliberately |
| Structured data | `Person`, `WebSite`, `ProfilePage`, `FAQPage` on home; `Article` plus `BreadcrumbList` per case study and post; `SoftwareSourceCode` for the open-source case; JSON-LD escaped and tested |
| Semantic HTML | One H1 per page; list headings added to `/work` and `/blog` so the outline is H1, H2, H3 |
| Images | Hero photo has alt text, explicit size and `fetchpriority="high"`; no layout shift (CLS 0) |
| GEO (AI answers) | `llms.txt`, `llms-full.txt`, Markdown twin of every page, answer-first FAQ on home. Intro and FAQ now state React Native as working knowledge so AI summaries do not overstate it |
| Internal linking | Breadcrumbs on inner pages; footer links to every topic hub; skills section links to service pages |

## Discoverability for the searches you listed

- "Senior Mobile Software Engineer" and "Senior Software Engineer India/Mumbai": now in the home title, H1 line and description. Previously absent.
- "Senior Flutter Developer", "Flutter and Android Developer", "React.js Developer": covered by the topic pages and the stack line in the headshot card. These pages are written in a freelance voice ("Hire a Flutter developer in Mumbai"). They rank for hiring intent, not for "Senior ... Engineer" role searches.
- "Mobile Engineering Lead", "Mobile Application Architect": the phrase "Module Lead" and the architecture-led case studies support these, but no page uses the exact wording. I did not stuff it.
- "Remote Mobile Developer": the facts card says "Remote or on-site", and the hire page says "Remote worldwide".

Not verifiable from here: whether Google has re-crawled or what position the site holds for any query. No ranking claim is made.

## V2 update (2026-12-24)

- Hire page moved to `/work-with-me/` (title "Work With Me: Mobile and Web Projects"); `react-native-developer` moved to `react-developer` (React and TypeScript web). Old addresses are noindex stubs with canonicals to the new pages; the sitemap lists only the new URLs.
- All 35 indexable pages: unique title and description, one H1, canonical, OG image, JSON-LD. Ten topic pages retitled to the senior-engineer identity; descriptions 150 to 160 characters.
- Removed an unverified `knowsAbout` entry ([vendor product]) and React Native from the Person's expertise list.
- Performance not re-measured or optimised in V2: `motion` still ships (about 251 KB gzip JS total); redirect-stub Lighthouse (90) not investigated.

## V3 update (2026-12-24)

Topic pages consolidated from 10 to 6; four retired URLs and the renamed OMS case study redirect (noindex, canonical to target). 31 indexable pages, all in the sitemap and HTTP 200. Home page scripts 228.8 to 212.5 KB gzip after moving `motion` to LazyMotion; 38.5 KB of the earlier total is a legacy-browser-only polyfill. The redirect-page Lighthouse regression was an artifact of Lighthouse scoring the redirect destination.
