# V4 final review: authority and identity

Date: 2026-12-24. Working tree only. **Nothing committed, pushed or deployed. No external account was touched.** Stopping here for your approval.

## Decisions applied

| # | Decision | Result |
|---|---|---|
| 1 | `/experience/` page | Built. Roles, dates, responsibilities and skills come from `content/experience.ts`, which mirrors the resume. Added ISO `start` and `end` to each role and a `skills` list per role (each item named in that role's resume entry). Linked from the header and mobile menu, the footer, the home Experience section, the sitemap, `llms.txt`, the Markdown twin (`/md/experience.md`) and `sitemap.md`. OG image generated. Schema: `WebPage`, `ItemList` of `Role` items with start and end dates, `BreadcrumbList` |
| 2 | Reciprocal contextual links | 18 pairs declared once in `content/crosslinks.ts`, rendered as "Related reading" on topic, post, case-study and experience pages and in the Markdown twins. A test fails if a pair points at a non-indexable page, lacks a label or is not linked both ways. Verified in built HTML: 18 of 18 pairs link both directions, and 6 click-throughs in a browser landed correctly |
| 3 | Hire guide vs hiring post | **Both kept**, now distinct. Hub `/how-to-hire-an-app-developer/` = the process: brief, ownership, milestones, ways to work, cost, company vs independent. Post = the interview questions. I removed the hub's overlapping "how they handle payments, security and releases" bullet and pointed it at the post. Remaining overlap is deliberate and small (both say "check shipped work"). Re-check in Search Console after 60 days for two URLs competing on one query |
| 4 | Analytics deferred | Nothing installed. Search Console and Bing steps are in `SEARCH_CONSOLE_SETUP.md` (unchanged; still accurate) |
| 5 | One identity | Checked and enforced. Site copy already used Senior Software Engineer (Module Lead), Flutter strongest, native Kotlin and Swift, React Native as working knowledge. Found two spots that did not: the resume summary and skills line said "Flutter and React Native work" and "React Native" unqualified. Changed the resume source to "working knowledge of React Native" and rebuilt the PDF (2 pages, same layout). New test: no "Tech Lead" and no "React Native developer, specialist or expert" in site copy |
| 6 | Case studies vs `CLAIMS_TO_VERIFY.md` | Reviewed, see below |
| 7 | Anonymisation | No client names added anywhere. The experience page names only the two employers, which the policy allows in Experience. A test blocks the previously removed names on that page |
| 8 | External accounts | Not modified. Copy-ready text is in `EXTERNAL_PROFILE_COPY.md` |
| 9 | Preserve SEO work | Verified: canonicals, 7 redirect pages, schema, sitemap (32 URLs, all 200) |
| 10 | No new location pages or filler | None added. One new page, which you asked for |

## Case-study claims review

Source: `CLAIMS_TO_VERIFY.md`, written by the other session. I did not redo its per-case classification and I did not mark anything as confirmed.

- **14 of 16 case studies are not in your resume** and remain **unresolved**. None has an `outcome` field, so no outcome is published.
- I scanned all case text for ownership and outcome words (designed, architected, owned, led, percentages, user counts, "reduced", "faster"). No metrics or user counts exist.
- **One wording change.** The real-time social app said "I designed its Firebase backend" in three places, although the claims table says that wording was softened to "built" and the case is "Not in resume". It now says "built". The meta description stays at 150 characters.
- **Left as is, still flagged to you:**
  - Payments wallet: NFC, QR, encryption and "PCI DSS-aligned design" are not in the resume. The role line is supported; the feature list is not.
  - KYC case: "Designed the flow so a customer can leave and resume onboarding" is a design claim not in the resume.
  - Healthcare monitoring: offline sync and the Flutter bridge are not in the resume.
  - Ten freelance cases: stack, scope and role are unverified.
- **Experience-page links are conservative.** It links only to the OMS case (supported by the resume) and DevLens (public repository). It does not link employers to the wallet or healthcare cases, because those claims are only partly supported and a link would imply the mapping.

## QA

| Check | Result |
|---|---|
| Lint, typecheck, vitest | pass, 60 tests (59 before the other session added one) |
| Production build | pass |
| Page scan | 32 indexable pages: unique title and description, one H1, canonical, OG image, JSON-LD. Experience page title 57 characters, description 147. Only duplicates: the two noindex 404 pages |
| JSON-LD | 73 blocks, all parse. **Rich Results Test and Schema Markup Validator not run**: the site is not public. The `Role` items inside `ItemList` are valid schema.org types but unvalidated by a tool |
| Sitemap | 32 URLs, all HTTP 200; the 7 redirect pages not listed; `/experience/` present |
| Redirects | 7 of 7 land on the correct page in Chromium |
| Browser sweep | 32 pages at 360, 768 and 1280 px, 96 visits, axe: 0 violations, 0 horizontal overflow, 0 console errors |
| Keyboard | Tab order on `/experience/`: skip link, logo, header navigation, Contact, breadcrumb, resume button, email, then content. Every stop shows a focus ring |
| Mobile menu | Opens and navigates to `/experience/` at 390 px |
| Screenshots | Desktop and mobile reviewed visually: no clipping, wrapping or overlap |
| Related links | 18 of 18 pairs present both ways in built HTML; 6 click-throughs verified |

Not tested: Firefox and WebKit (no Firefox here; WebKit not run this round), screen readers, real devices, Lighthouse on `/experience/` (earlier V3 numbers stand for unchanged pages), search indexing.

## Open items for you

1. **Deploy.** Production is still pre-V2.
2. **Claims:** keep, edit or remove each of the 14 unverified case studies, and decide on the wallet's NFC, QR and PCI wording.
3. **Resume wording:** I changed the public PDF's React Native line. Your original on the Desktop is untouched. Say if you want it reverted.
4. **Phone number: approved by you, kept.** +91 90044 98999 stays in the WhatsApp links, the FAQ, `llms.txt`, the Markdown twins and the Person structured data. It has one source (`content/profile.ts`), and a new test pins it and fails on any other phone number. Verified in the built output: every occurrence is the same number (display, `wa.me/919004498999` and `+919004498999` in schema). I added a WhatsApp button to `/experience/`. **The downloadable resume PDF still omits the number**, per your earlier V3 decision; say if you now want it restored there.
5. **External profiles:** apply `EXTERNAL_PROFILE_COPY.md` yourself, or tell me which parts to adjust.
6. **After deploy:** Search Console, Bing, Rich Results Test, Schema Validator.

## Notes on concurrent work

The other Claude session in this folder was active throughout: it added a forbidden-names test (private fixture, CI secret `FORBIDDEN_NAMES_JSON`), pinned GitHub Actions versions and regenerated every OG image while I worked. My changes and its changes touched `content/topics.ts`, `content/work.ts`, `tests/site.test.ts`, `scripts/resume/resume.html` and the audit documents. After it went quiet I re-verified that my edits survived (resume wording in source and PDF, crosslinks, experience page) and that all tests and the build pass. Note that CI will fail without the `FORBIDDEN_NAMES_JSON` secret by design.
