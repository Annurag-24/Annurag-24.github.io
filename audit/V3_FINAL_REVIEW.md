# V3 Final Review: content accuracy and release readiness

Date: 2026-12-24. Working tree only. Nothing committed, pushed or deployed.

## Decisions applied

| # | Decision | Done |
|---|---|---|
| 1 | [removed entry A], [removed entry B], [removed entry C] stay removed | Yes. Only the resume's "Published mobile applications" entry remains under "Alongside". |
| 2 | Generalise [vendor product] | Yes, final: the legacy URL is a static compatibility redirect in `public/work/`, so the vendor name appears only in that URL and in no generated page, manifest, sitemap, schema or llms file. Title "Enterprise order management (OMS)", slug `enterprise-order-management-oms`, vendor name, "inventory search", "shipment lifecycle" and the React/TypeScript stack removed; stack is OMS, SCM, Flutter, Kotlin, Swift (from the resume). Old URL redirects. |
| 3 | Case-study responsibilities supported or flagged | Partly. Overstated "architecture" and "designed" wording softened; every case classified in `CLAIMS_TO_VERIFY.md`. **14 of 16 case studies are not in your resume and remain unverified**; I did not delete them. |
| 4 | Public email kept, phone out of the downloadable resume | Yes for the PDF. The site still publishes the same number through the WhatsApp link, the FAQ and structured data (an earlier owner decision); flagged for you. |
| 5 | Resume headline, original preserved | Public PDF headline: "Senior Software Engineer (Module Lead) — Mobile Engineering: iOS, Android & Flutter". Original is unchanged on your Desktop (SHA-256 prefix `2e9d1d30`), not in the repo. |
| 6 | the two named healthcare and connected-device projects as mobile experience only | Superseded: names removed per the confidentiality policy; the role says "healthcare mobile applications and connected-device (wearable) mobile applications". |
| 7 | Relocation wording | "Open to international opportunities and relocation, subject to appropriate visa support." plus "Dubai, UAE is a relocation preference." Applied in profile, hero card, FAQ, contact, resume. A test pins the sentence. |
| 8 | Flutter primary, React Native working knowledge | Unchanged and reinforced: the React Native topic page is gone (merged), blog/work/robots copy rebalanced. One case study (`rn-monorepo`) still carries React Native in its title; flagged. |

## Public resume: how it was produced and verified

`scripts/resume/resume.html` is rendered to `public/Anurag_Singh_Resume.pdf` by `scripts/resume/build.py`. I compared the extracted text of the new PDF with the original: the only differences are the three approved edits (headline, phone removed, relocation line) plus list-bullet glyphs that text extraction does not capture. Links (LinkedIn, GitHub, store and client links) are present. Layout is two Letter pages. Typeface falls back from the original's Gelasio to Georgia, so it is visually similar but not identical.

Integrity: `public/` and `out/` copies match (SHA-256 prefix `333ad6eb`). Downloads verified in Chromium desktop, Chromium mobile viewport and WebKit mobile viewport; the downloaded file's hash equals the repo file; filename `Anurag_Singh_Resume.pdf`; no console errors.

## B. Topic-page consolidation (10 to 6)

| Before | After |
|---|---|
| `mobile-app-developer-mumbai`, `android-app-developer`, `ios-app-developer` | `mobile-app-developer-mumbai` ("Android and iOS Developer, Mumbai"), absorbing the other two |
| `full-stack-developer`, `react-native-developer`/`react-developer`, `app-developer-for-startups` | `full-stack-developer` ("Full-Stack, React and MVP Developer"), absorbing the others |
| `flutter-developer`, `native-vs-cross-platform-app`, `flutter-vs-react-native`, `how-to-hire-an-app-developer` | unchanged (distinct intents) |

Retired URLs (`/android-app-developer/`, `/ios-app-developer/`, `/react-native-developer/`, `/app-developer-for-startups/`) serve meta-refresh redirect pages with a canonical to the merged page (the pages were later edited by you to carry no `noindex`, to avoid a noindex-plus-canonical conflict); all redirects were followed in a real browser and land correctly. The merged pages keep every distinct section and FAQ answer from the originals (4 to 5 FAQs each), so legitimate query coverage is retained. Limitation: GitHub Pages cannot send HTTP 301s, so these are meta-refresh redirects; search engines treat them as redirects but consolidation is slower than with a server 301. Whether search visibility is preserved cannot be measured here; check Search Console after deploy.

## C. Performance

- **What the 251 KB was:** the largest single chunk of the home page's scripts is a 38.5 KB gzip `noModule` polyfill that only legacy browsers download. Modern browsers loaded about 190 KB gzip of scripts on the home page (React DOM and the Next.js runtime are about 118 KB of that and cannot be removed).
- **Change made:** `motion` components switched to `LazyMotion` with `m` components and the `domAnimation` feature bundle loaded asynchronously. Measured home page scripts: 228.8 KB to 212.5 KB gzip (modern: 190.2 to 174.0 KB). The animation features now arrive after first load rather than before it; total bytes transferred across a session are not reduced by the same amount. Scroll fill and process animations were checked in a browser (the scroll fill transform updates, reduced motion still disables animation, smoke test 13 of 13).
- **Not done:** removing `motion` entirely (needs a visual comparison of three animations; the saving beyond this change would be roughly the shared hook code).
- **Redirect-page Lighthouse regression:** not reproduced in this run. Lighthouse reported the stub was "redirected to /work-with-me/" and scored the destination (100, LCP 1.2 s). The earlier 90 and LCP 3.6 s coincided with the same redirect warning, so it is a measurement artifact of the meta refresh, not a page users see. It cannot be "fixed" without server redirects. I ran it once this time; treat as strong but not exhaustive evidence.

## A. Case-study architecture

`CaseStudy` now accepts `screenshots` (real files under `public/work/<slug>/`, each with alt text, caption and size) and `outcome`. The case page shows a screenshot strip instead of the labelled illustration when screenshots exist, and an "Outcome" section only when an outcome is supplied. Both are empty today because no genuine assets or verified outcomes exist. A test fails if a screenshot references a missing file or lacks alt text. `ASSET_REQUIREMENTS.md` is a per-case checklist with permission notes.

## D. Verification (this tree)

| Check | Result |
|---|---|
| Lint, typecheck, vitest | pass, 50 tests |
| Build | pass, 80 static pages |
| `npm audit` | 0 vulnerabilities |
| Browser smoke | 13 of 13 |
| Responsive sweep, Chromium 360, 768, 1280 px, 31 pages, with axe | 93 page visits, 0 issues |
| Sitemap | 31 URLs, all HTTP 200, none of the 7 redirect pages listed |
| Redirects | 7 of 7 land on the correct page; each is noindex with a canonical to its target |
| SEO scan | 31 indexable pages: unique title and description, one H1, canonical, OG image, JSON-LD. The only duplicate is the noindex 404 pages sharing the home title. |
| PDF | text diff against original, hash equality repo vs build, downloads in 3 browser configurations |

Not re-run in V3: the wide Chromium (7 widths) and WebKit sweeps, keyboard traversal and Lighthouse for every page (V2 results stand for code that did not change; the home page motion change was smoke-tested only). Firefox remains untestable here (launch timeout). No screen-reader testing.

## Scorecard (evidence-based)

| Area | V2 | V3 | Evidence for the change |
|---|---|---|---|
| UI/UX | 86 | 86 | No visual redesign; screenshot slots are empty. |
| Engineering | 86 | 87 | 50 tests (2 new groups), typed screenshot and outcome fields, OG generator skips redirect pages automatically. |
| Security / privacy | 88 | 89 | Phone number removed from the downloadable file. Still published via WhatsApp link, FAQ and schema. |
| SEO | 90 | 91 | Thin pages 10 to 6, redirects verified. No search data to prove the effect. |
| Performance | 94 | 95 | Home script weight measured down 16 KB gzip; Lighthouse 100 on tested pages. |
| Accessibility | 92 | 92 | Sweep clean; not re-tested beyond that. |
| Recruiter readiness | 86 | 87 | Accurate resume, aligned wording, privacy fix. Capped by 14 of 16 unverified case studies and no screenshots or outcomes. |
| Overall (20/15/10/15/10/15/15) | 89 | 89 | 89.2 computed. |

Recruiter readiness stays below 90. Reaching 90 depends on you: verify or trim the unverified case studies, supply screenshots and outcomes, and confirm the items below.

## Needs the owner

1. Approve, edit or remove each row in `CLAIMS_TO_VERIFY.md`.
2. Whether the site should keep publishing your phone number through WhatsApp, the FAQ and structured data now that the resume omits it.
3. Confirm the two named healthcare and connected-device projects may be named publicly.
4. Decide whether the resume summary line "alongside Flutter and React Native work" should carry a proficiency qualifier, and rebuild the PDF if so.
5. Supply screenshots and outcomes per `ASSET_REQUIREMENTS.md`.
6. After deploy, watch Search Console for the retired topic URLs.

## Addendum: confidentiality decisions (2026-12-24)

- Public resume rebuilt again: the named apps, store links, "[listing detail]" and size claims are gone; Buildnetic and Rite Technologies remain by decision. It now differs from your original in more than three places (headline, phone, relocation line, plus the anonymised "Published mobile applications" entries).
- Kiosk case generalised to travel retail; legacy OMS, accounting and kiosk URLs are static redirects; a sector mention on the Flutter topic page was generalised.
- The "Published client apps" structured-data list was removed because it required names and store URLs.
- Checks after these changes: 56 tests, lint, typecheck and build pass (79 static pages), `npm audit` 0, smoke 13 of 13, Chromium 360 and 1280 px sweep with axe 62 visits and 0 issues, 31 sitemap URLs all 200, 9 of 9 legacy redirects land on the right page with a canonical to the target, resume download verified in three browser configurations. Generated output contains none of the retired names or sector terms (see `CONFIDENTIALITY_POLICY.md`).
- The redirect pages no longer carry `noindex` (your edit), so a site-wide SEO scan will list them as thin pages; they are intentional.
