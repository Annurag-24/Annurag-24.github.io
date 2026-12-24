# QA test report

Run on 24 December 2026 against the final working tree (nothing committed, nothing pushed).

| Check | Command | Result |
|---|---|---|
| Lint | `npm run lint` | Pass, 0 problems |
| Type check | `npm run typecheck` | Pass |
| Unit and content tests | `npm test` | 45 passed (38 existing, 7 new) |
| Production build | `npm run build` | Pass, 82 static pages |
| Dependency audit | `npm audit` | 0 vulnerabilities |
| Browser smoke test | `python3 scripts/e2e_smoke.py` | 13 passed, 0 failed |
| Responsive sweep, Chromium | 10 widths x 35 pages | 0 issues |
| Responsive sweep, WebKit | 3 widths x 35 pages | 0 issues |
| Responsive sweep, Firefox | not run | Could not launch in this sandbox |
| Accessibility (axe) | 35 pages at 360 and 1280 px | 0 violations |
| Lighthouse | 6 page and device combinations | 5 at 100 across all categories; redirect stub at 90 performance |
| External links | `curl` on all 9 | 7 return 200; LinkedIn returns 999 (blocks scripts); `[client domain]` has an expired certificate and its link was removed |

## New automated tests

`tests/site.test.ts` (Vitest):

1. The home positioning leads with the senior role and Module Lead.
2. React Native is described as working knowledge in the home copy, with no "expert/advanced/senior/specialist" wording.
3. The facts card contains no metrics or percentages.
4. Every navigation link points at an element that exists.
5. Every page has a `main` landmark with the id the skip link targets.
6. Every `target="_blank"` carries `rel="noreferrer"`.
7. Raw HTML is only ever rendered through the escaped JSON-LD serializer.

`scripts/e2e_smoke.py` (Playwright for Python, same pattern as the existing `generate-og.py`; not in CI because CI has no browsers installed): logo returns home; all six desktop nav links scroll to their section; mobile menu opens, closes on Escape with focus restored, and navigates; both hero CTAs; copy-to-clipboard; contact link attributes; a case card opens its page; skip link; FAQ toggle; form validation plus the failure fallback (network blocked, so no real message is sent); custom select by keyboard; 404 page; zero running animations under reduced motion.

## Not covered

- The form's success path (needs the live FormSubmit service and its one-time activation email).
- Clicking through to external sites (Play Store, LinkedIn, GitHub, WhatsApp): only the attributes and URLs were verified, plus HTTP status where the host allows it.
- Playwright is not a devDependency, so the browser tests are manual until you approve adding it and a CI step.
- Nothing was run on real iOS or Android hardware.

## Known issues

1. Redirect stub LCP regression (see the SEO report).
2. Firefox untested.
3. No resume download (no file exists).

## V2 update (2026-12-24)

Lint, typecheck and 48 tests pass; build produces 84 static pages; smoke 13 of 13; `npm audit` clean. Resume download verified in Chromium desktop, Chromium mobile viewport and WebKit mobile viewport: filename `Anurag_Singh_Resume.pdf`, SHA-256 equal to the source file. New tests cover the PDF header and filename, the resume CTA in hero, experience and contact, and the relocation wording.

## V3 update (2026-12-24)

50 tests pass, build produces 80 pages, smoke 13 of 13, audit clean. Resume downloads verified in three browser configurations with hash equality; seven redirects verified in a browser; sitemap URLs all HTTP 200.
