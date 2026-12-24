# V2 Final Review: recruiter readiness pass

> Superseded in part by `V3_FINAL_REVIEW.md`: the public resume is no longer a byte copy of the original, and the relocation wording and removed-entries decisions changed.

Date: 2026-12-24. State: working tree only. Nothing committed, pushed or deployed.

## Scores

| Area | V1 | V2 | Why it moved |
|---|---|---|---|
| Recruiter readiness | 78 | 86 | Real resume PDF on the home page, experience and contact; employment facts reconciled to the resume; stated openness to senior and leadership roles and to relocation with visa support; contact section leads with the hiring journey. |
| UI/UX | 84 | 86 | Hero, experience and contact each carry a resume CTA; project pages carry a bridge back to the hiring journey. |
| Engineering | 86 | 86 | Resume component, slot props for server-only content, 3 new tests (48 total). Unchanged otherwise. |
| Security | 88 | 88 | `npm audit`: 0 vulnerabilities. PDF is static, no script, no form, no JavaScript inside it. |
| SEO | 90 | 90 | 35 indexable pages checked, no duplicate titles or descriptions, one H1 each, canonicals and OG images present. Redirect stubs are noindex. |
| Performance | 94 | 94 | Not re-optimised in V2 (see "Not done"). |
| Accessibility | 90 | 92 | Keyboard traversal, focus rings on cards and form controls, label-in-name fix on the resume link. Not screen-reader tested. |
| Overall | 87 | 89 | |

**Recruiter readiness is 86, not 90.** The remaining gap is content only the owner can supply: real project screenshots, verified outcomes, and confirmation of the items under "Needs the owner". I have not scored it higher to reach the target.

## What changed in V2

1. **Resume.** `public/Anurag_Singh_Resume.pdf` is a byte-for-byte copy of `Anurag_Singh_Mobile_Developer_Resume.pdf` (SHA-256 `2e9d1d30...c0d51`, verified with `cmp` against the source and against `out/` after build). The original is untouched. Download works in Chromium desktop, Chromium mobile viewport and WebKit mobile viewport, with the filename `Anurag_Singh_Resume.pdf`. The link shows the file size, is a normal anchor (no modal, no form), and the component renders nothing if the file is ever removed, so the site cannot link to a missing file.
2. **Facts reconciled to the resume** (authoritative source). Roles are now exactly four: Senior Software Engineer (Module Lead), Buildnetic, Jan 2026 to now; Senior Software Developer, Web and Mobile, Rite Technologies, May 2025 to Jan 2026; Software Development Engineer, May 2024 to May 2025; Software Engineering Intern, Mobile, Nov 2023 to May 2024. The earlier "Mobile Lead, Singapore, React Native (Expo)" entry is gone. Team is 13 (4 mobile, 4 web, 3 QA, 2 UI/UX). Skills regrouped from the resume (Kotlin, Jetpack Compose, Swift, SwiftUI, UIKit, Flutter, platform channels, MVVM, Clean Architecture, API Gateway, Lambda, CloudWatch, SFCC OCAPI/SCAPI, Firebase, Fastlane, GitHub Actions).
3. **Proportion.** Flutter is stated as the strongest cross-platform stack; native Android and iOS as hands-on; React Native as working knowledge only. The `react-native-developer` page became `react-developer` (React and TypeScript web), with a noindex redirect stub on the old address. Case-study copy that said "architected" or "owned" the payments wallet now says "proposed the architecture, reviewed by a manager and the CTO", which is what the resume says.
4. **Primary journey is hiring.** Hero status, facts card, FAQ, contact section and llms.txt say "Open to senior engineering and technical leadership roles". Relocation is stated as the owner gave it: open to relocation worldwide including Dubai, visa support needed. (The PDF says only Dubai; see below.)
5. **Secondary journey is projects.** The old hire page is now `/work-with-me/` ("Work With Me: Mobile and Web Projects"), opens with a "Hiring for a full-time role?" bridge, and the contact section demotes projects to one quiet row. Old URLs redirect (noindex, canonical to the new page). Topic pages were retitled to the senior-engineer identity; they remain.
6. **Unverified items removed from public copy:** the three "Alongside" contract and intern entries ([removed entry A], [removed entry B], [removed entry C]) were not in the resume, so the section now shows only the resume's "Published mobile applications" entry; the "[vendor product]" schema keyword; "React Native" as a Person knowsAbout term.

## Verification

| Check | Result |
|---|---|
| Lint, typecheck, vitest | pass, 48 tests |
| Build | pass, 84 static pages |
| `npm audit` | 0 vulnerabilities |
| Browser smoke (`scripts/e2e_smoke.py`) | 13 of 13 |
| Resume download, 3 browser/viewport combinations | pass, hash equals source |
| Responsive sweep, Chromium 360 and 1280 px, 35 pages, with axe | 0 issues after fixes |
| Responsive sweep, Chromium 7 widths and WebKit 3 widths (run before the last small fixes) | only findings were three that were then fixed: label-in-name on the resume link, contrast on the solid resume button, tap target size on two text links |
| SEO scan, all built pages | titles, descriptions, canonicals, H1, OG image, JSON-LD present; no duplicates among indexable pages |
| Keyboard-only traversal, 3 pages | skip link first, 63 to 64 stops on home, no traps, mobile menu opens, closes on Escape and returns focus |

## Browser coverage and limits

- **Chromium and WebKit:** tested as above.
- **Firefox: not tested.** `BrowserType.launch` times out at 60 s on this machine, also with `MOZ_DISABLE_CONTENT_SANDBOX=1`. Playwright's Firefox starts `-juggler-pipe -headless` and never connects; the earlier run showed a macOS `sandbox_extension_issue_file_to_process ... Operation not permitted` error. I did not bypass the sandbox. Test Firefox manually or in CI.
- **Screen readers:** not tested. I reviewed the accessibility tree (headings, link names, landmarks) with Playwright snapshots and ran axe; that is not screen-reader certification.
- **Mobile:** emulated viewports only, no physical device.

## Not done (be aware)

- **`motion` library not replaced.** I did not remove it or lazy-load it in V2; the 251 KB gzip figure from V1 stands. Honest estimate: replacing `Reveal`, the experience scroll fill and the process animation with IntersectionObserver and CSS is a contained change, but it needs a visual comparison and I chose to finish the resume and content reconciliation first.
- **Redirect-stub Lighthouse score (90, LCP 3.6 s) not investigated.** It is a noindex stub; no user lands there from the site.
- **Case-study screenshots and outcome fields not implemented in the schema.** None exist that I can use; see `ASSET_REQUIREMENTS.md`.
- **Case-study pages not restructured** into context, problem, decisions, outcome beyond what the existing copy already has.
- **Topic pages:** ten near-duplicate "in Mumbai" pages is still a thin-content and doorway risk; I retitled them but did not consolidate or noindex them. Owner decision.
- Next.js 16.5.1 (16.5.3 available) not upgraded.

## Needs the owner

1. **Relocation wording.** You told me: open to relocation anywhere, visa support needed. The PDF says only "Open to relocation — Dubai, UAE". The site follows your statement; the PDF does not match it. Update the resume and re-copy it to `public/Anurag_Singh_Resume.pdf` if you want them to agree.
2. **Resume title.** The PDF headline is "Mobile Application Developer — iOS and Android", while the site positions you as Senior Software Engineer (Module Lead). Recruiters will see both.
3. **Resume contains a phone number and email**, which are now downloadable by anyone. Confirm that is intended.
4. **[vendor product] case study** (`/work/`, FAQ) is not in the resume, which says only "OMS and SCM workflows". Confirm the product name and your role, or I should generalise it.
5. **Case-study roles** for client work (carpooling, attendance, kiosk, salon, social listening, and similar) are more specific than the resume. Confirm each, or mark the ones to trim.
6. **Removed entries:** [removed entry A] (contract, Jan 2025 to Jan 2026), [removed entry B] (contract, Oct 2024 to Mar 2025), [removed entry C] (cyber security intern, Aug 2023 to Jul 2024). If real, add them to the resume and I will restore them.
7. **the two named healthcare and connected-device projects:** not in the resume or the site; I added nothing. The resume's own wording ("healthcare and wearable/connected-device applications, individual mobile developer") is what the site uses.
8. **[client domain] TLS certificate is expired.** The link is removed from the site; the Play Store link stays.
9. **Resume PDF metadata** shows author "Un-named"; set a proper author/title in the source document.
10. **GitHub "Hiring" or profile README, LinkedIn headline and recommendations:** outside this repo, but recruiters check them next.

## Deployment readiness

Build is green and the tree is ready for your review. Before deploying: re-run `python3 scripts/generate-og.py` only if titles change again, and expect the old hire URLs to be served as noindex redirect pages. No commit has been made.
