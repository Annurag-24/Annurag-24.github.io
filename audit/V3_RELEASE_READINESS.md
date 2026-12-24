# V3 release readiness

Date: 2026-12-24. Scope: confidentiality boundary, resume wording, OG assets, redirects, quality gates. Nothing was committed, pushed, deployed, or changed in any external account. All results below are from the local working tree and a local static server (`serve` on port 4173). **No production check was performed.**

## Recommendation: CONDITIONAL GO

The working tree is ready to commit and deploy once the two owner actions below are done. It is NO-GO to treat the client names as removed from the public internet until the git-history item is decided.

Owner actions before release:
1. **Add the CI secret `FORBIDDEN_NAMES_JSON`** (see "Fixture"). Until it exists, the CI test step fails by design and the deploy job will not run.
2. **Decide on git history.** `origin/main` already contains the retired client names in 22 commits (`git log -S` finds, for example, 3 commits for one client name, 4 for another, 2 each for three app names, 5 for the vendor product). Removing them from the working tree does not remove them from history or from any clone, fork or cache. Only a history rewrite and force-push would, which is destructive and was not done. It also would not recall anything already crawled or cloned.

## 1. Forbidden-name fixture

- The list is in `tests/fixtures/forbidden-names.local.json`, gitignored (`/tests/fixtures/*.local.json`, verified with `git check-ignore`). It exists only on this machine: back it up privately.
- `tests/helpers/forbidden.ts` loads it, from `FORBIDDEN_NAMES_JSON` if set, else from the file. It throws a clear error if neither exists, if either array is empty, or if the placeholders are still present. Both test files call it at import, so a missing fixture fails the whole file; it never skips.
- Proven locally: with the file moved away, `npm test` failed with "Forbidden-name fixture is missing" in both files; with the placeholder file, it failed with "still holds the example placeholders"; with only the env var set, 59 of 59 passed (before the resume test was added); restored, all passed.
- Tracked `tests/fixtures/forbidden-names.example.json` holds placeholders only.
- Private CI: store the same JSON as the encrypted repository secret `FORBIDDEN_NAMES_JSON`. `.github/workflows/ci.yml` now passes it to `npm test`. Secrets are not exposed to pull requests from forks, so fork PRs fail the confidentiality tests; that is the intended fail-closed behaviour.
- Tracked tests, fixtures, docs, scripts and generated output were scanned with the fixture list: no forbidden name outside the two documented exceptions below. The scan is regex-based, so it catches the names listed and nothing else.

## 2. Resume

Summary now reads "...with Flutter as my primary cross-platform specialisation and working knowledge of React Native...". The skills line already said "React Native (working knowledge)". Source `scripts/resume/resume.html` rebuilt with `python3 scripts/resume/build.py`; a new test pins the sentence. PDF text verified with `pdftotext` (2 pages, title "Anurag Singh - Senior Software Engineer (Module Lead) - Resume"), no phone number, no client or app names, links are LinkedIn and GitHub only, employers Buildnetic and Rite Technologies present (by decision). Download verified in desktop Chromium, mobile Chromium and mobile WebKit: filename `Anurag_Singh_Resume.pdf`, bytes equal to the repo file, no console errors.

## 3. OG and social images

32 images (31 in `public/og/`, plus `app/opengraph-image.png`) were regenerated and checked two ways: OCR with macOS Vision (not Tesseract) over every image, matched against the fixture list (zero hits), and a visual check of four contact sheets of all 32. Each shows only a page title, an eyebrow label, the owner's headshot and the name line. No client branding, geography beyond "Mumbai" (the owner's city), or metrics. One fix: the name line said "Mobile and web engineering lead", which is not the approved title; it now says "Senior Software Engineer (Module Lead)" on all 32. The old images for renamed pages were deleted, so no orphan filenames remain. Limit: the contact sheets were viewed at reduced size; OCR was the text check.

## 4. Confidentiality boundary

Scanned: every tracked and untracked file (163, excluding `package-lock.json` hashes and the gitignored fixture), all 314 files in `out/` (HTML, RSC payloads, route manifests, JSON-LD, Markdown twins, `sitemap.xml`, `sitemap.md`, `robots.txt`, `llms.txt`, `llms-full.txt`), all file and directory names, the PDF text and metadata, the resume source, and the OG images (OCR). Client names, app names, vendor names, store links, sector and geography terms: zero hits in content. `\bPNG\b` was excluded from the main pass because it matches `.png` extensions; a separate case-sensitive pass for the standalone word found nothing. Travel-retail wording and the kiosk engineering detail are preserved.

### Exceptions to the confidentiality rules (all deliberate or for your decision)

1. **Legacy URLs.** Three retired case-study slugs (OMS, accounting, kiosk) exist as redirect directories under `public/work/`. The retired words survive only in those paths, as you decided. Their HTML contains neutral text.
2. **Employer in structured data.** Employer names appear only in Experience, the home profile text, the resume, and the site-wide `Person` JSON-LD (`worksFor`), which `app/layout.tsx` emits on every page, including case-study pages. I treated the Person node as the profile and left it. If you want employer names off case-study pages, `worksFor` has to move to a home/experience-only node. Say if you want that.
3. **Sector words in neutral descriptions** (jewellery retail, healthcare, FinTech, beauty services, jobs) remain, as the approved policy allows. Industry plus technology can still identify a client to someone who already knows the market.
4. **Git history** (see the recommendation above).

## 5. Legacy redirects (9 of 9 passed)

Tested in Chromium against the local build. For each: HTTP status, meta-refresh target, canonical, final URL and heading, and sitemap membership.

| Legacy URL | Lands on |
|---|---|
| `/work/<retired OMS slug>/` | `/work/enterprise-order-management-oms/` |
| `/work/<retired accounting slug>/` | `/work/flutter-laravel-membership-accounting-app/` |
| `/work/<retired kiosk slug>/` | `/work/flutter-travel-retail-kiosk-app/` |
| `/hire-flutter-react-native-developer/`, `/hire-freelance-developer/` | `/work-with-me/` |
| `/react-native-developer/`, `/app-developer-for-startups/` | `/full-stack-developer/` |
| `/android-app-developer/`, `/ios-app-developer/` | `/mobile-app-developer-mumbai/` |

All nine return **HTTP 200**, not 301: GitHub Pages cannot send server redirects, so these are meta-refresh pages with a canonical pointing at the destination (never at the legacy URL). None is in the sitemap; every destination is. Search engines treat meta-refresh with a canonical as a redirect signal, but the ranking transfer is slower and less certain than a 301. That is a hosting limit, and only a real deployment shows how Google handles them.

## 6. Quality gates (exact commands, local)

| Command | Result |
|---|---|
| `npm run lint` | no output, passed |
| `npm run typecheck` | passed |
| `npm test` and `npm run check` (lint, typecheck, tests) | 2 files, 61 tests passed (60 at the first run; see the concurrent-edit note) |
| `npm audit --audit-level=high` | 0 vulnerabilities |
| `npm run build` (run twice around `python3 scripts/generate-og.py`) | 81 static pages, no errors |
| Sitemap check (fetch every `<loc>`) | 32 URLs, all HTTP 200, all on `https://annurag-24.github.io`; `robots.txt` points at `/sitemap.xml` |
| `python3 scripts/e2e_smoke.py http://localhost:4173` | 13 passed, 0 failed (after the fix below) |
| Resume download script (3 browser configs) | all matched the repo PDF |
| Responsive and axe sweep, Chromium and WebKit at 360 and 1280 px | 128 page visits, 0 issues |

Smoke-test fix: two steps failed (11 of 13) because they expected the nav "Experience" link to scroll to a `#experience` hash. `components/chrome/nav.ts` points it at the `/experience/` page, so the test was stale, not the site. I updated both steps in `scripts/e2e_smoke.py` to expect that page; it then passed 13 of 13. The sitemap is 32 URLs, up from 31 earlier, because `/experience/` is in it.

### Not verified
- **Anything on production.** No deploy, no live URL, no CI run, no Search Console or crawl, no live redirect behaviour, no Lighthouse run against the deployed site. The CI workflow change is untested until the secret exists and a run happens.
- **Firefox.** It does not launch in this environment, so it was not tested.
- Lighthouse was not rerun in this pass; earlier scores (V3 report) predate these edits.
- OCR used Apple Vision, not Tesseract.

## 7. Remaining risks and unresolved case-study claims

- **14 of 16 case studies are not in your resume** and their role lines remain unverified. `CLAIMS_TO_VERIFY.md` lists them. Payments, monitoring and order management are supported by the resume (partly). DevLens is verifiable through its public repository.
- No case-study screenshots or outcomes exist; none were invented. `ASSET_REQUIREMENTS.md` has the per-case checklist.
- "Available for new projects" appears on topic, hub and work-with-me OG images and pages; confirm it is still true.
- The personal phone number is still published through WhatsApp links, the FAQ and the schema (not in the resume).
- Bundle and Lighthouse numbers are from earlier passes.

## 8. Files changed in this pass

New: `tests/helpers/forbidden.ts`, `tests/fixtures/forbidden-names.example.json`, `tests/fixtures/forbidden-names.local.json` (gitignored), `public/work/*/index.html` (three legacy redirects, replacing the app-route versions of the OMS and accounting stubs), `audit/V3_RELEASE_READINESS.md`.

Modified: `tests/content.test.ts`, `tests/site.test.ts`, `.gitignore`, `.github/workflows/ci.yml`, `scripts/resume/resume.html`, `public/Anurag_Singh_Resume.pdf`, `scripts/generate-og.py` (name-line title), `scripts/e2e_smoke.py`, `content/work-freelance.ts`, `content/work.ts`, `content/topics.ts` (kiosk and topic wording), all 32 OG images, and audit documents (`CONFIDENTIALITY_POLICY.md`, `CLAIMS_TO_VERIFY.md`, `V3_FINAL_REVIEW.md`, `ASSET_REQUIREMENTS.md`, `SEO_GEO_BASELINE.md`, `SEO_GEO_FINAL_REPORT.md`, plus name scrubs in earlier reports). The wider working tree is uncommitted: 75 modified, 15 deleted, 3 renamed and 27 untracked paths in total, including earlier V1 to V4 work.

## 9. Concurrent edits

While this pass ran, files I did not edit changed (`audit/V4_FINAL_REVIEW.md`, `audit/CONTENT_GAP_ANALYSIS.md`, `audit/SEARCH_CONSOLE_SETUP.md`, `app/experience/page.tsx`, and one added test in `tests/site.test.ts`), so another session or editor is working in this tree. The final scan and `npm run check` ran after those edits and were clean, but anything changed after that was not checked. Re-run `npm run check`, the scan and the smoke test once edits stop, before committing.
