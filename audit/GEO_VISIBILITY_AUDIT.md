# GEO visibility audit

## What could and could not be tested

- **Not tested:** ChatGPT, Perplexity, Gemini, Google AI Overviews or AI Mode. This session has no access to run them for the owner's queries, and a US-only search tool is not an AI-citation test. **No citation, mention or AI referral is claimed or implied.**
- **Tested:** whether the site gives an AI system clear, consistent, verifiable answers, and whether it exposes them in machine-friendly forms.

## Question by question (on-site, working tree)

| Question | Answered? | Where | Gap |
|---|---|---|---|
| Who is Anurag Singh? | Yes | Home about text, `llms.txt`, Person JSON-LD | Name collision; first sentence already says role, city, employer |
| Specialisation | Yes | Flutter strongest, native Android and iOS, React/TypeScript | None |
| Is he a Flutter developer? | Yes | `/flutter-developer/`, home | None |
| Native Android and iOS experience | Yes | Experience bullets name Kotlin, Jetpack Compose, Swift, SwiftUI, UIKit | None |
| Engineering leadership | Yes | Buildnetic: 13 people (4 mobile, 4 web, 3 QA, 2 UI/UX), workshops, estimates, sprints, code review, QA and release coordination | None |
| Companies | Yes | Buildnetic (Jan 2026 to now), Rite Technologies (Nov 2023 to Jan 2026) | No dedicated experience URL; answer lives on the home page and in `llms.txt` |
| Applications | Yes | Launches section, case studies | Several under NDA or unlinked by design |
| Strongest projects | Partly | Featured case studies | No stated ranking or outcome |
| What is different | Partly | Implied | **No single quotable "differentiator" passage.** Recommended wording is in `CONTENT_PUBLICATION_ROADMAP.md`, for owner approval |
| Where based | Yes | Mumbai, India (IST) | None |
| Open to international roles | Yes | `profile.relocation`: open to international opportunities and relocation, subject to visa support; Dubai as a preference only | None |

Verdict: the site answers 9 of 11 fully and 2 partly. The gap is **corroboration**, not on-site content.

## Machine-readable surfaces

| Surface | State |
|---|---|
| `robots.txt` | Allows all; names GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, Bingbot, CCBot |
| `llms.txt` / `llms-full.txt` | Present, accurate against `content/profile.ts`. Treated as optional interoperability only; not a ranking factor |
| Markdown twin of each page (`/md/*.md`, `/sitemap.md`) | Present |
| JSON-LD | Person (`@id` `/#person`), WebSite, ProfilePage on home; Article or BlogPosting plus BreadcrumbList on content pages; all 72 blocks parse; content mirrors visible text |
| Server-rendered text | Yes, static export; no JavaScript needed to read content |

## Off-site consistency (the weak point)

Checked with `gh api` on 2026-12-24. These are third-party surfaces; **nothing was edited**.

| Surface | Says | Site says | Action (owner) |
|---|---|---|---|
| GitHub bio | "Senior Mobile Engineer & Tech Lead | Flutter · Kotlin · Swift ... Open to freelance & full-time roles" | Senior Software Engineer (Module Lead) | Align title. "Tech Lead" is not the title used on the resume or site |
| GitHub profile README (`Annurag-24/Annurag-24`) | "Flutter, React Native & Full-Stack Developer", "Mobile Tech Lead", "Available for new projects", links to `/hire-flutter-react-native-developer/` | Flutter strongest, React Native working knowledge; hire page moved to `/work-with-me/` | Rewrite; the old link will be a redirect stub after deploy |
| Portfolio repo description | "Flutter and React Native engineering lead" | Same mismatch | Edit repo description |
| Repo homepage and topics | `react-native` topic present | React Native is working knowledge | Remove or keep deliberately |
| LinkedIn | `curl` returns 301; contents not readable here | n/a | Owner to compare headline, About and dates with the resume |
| Contra, Twine | Reachable (Twine 200, Contra 302); not read | n/a | Owner to align headline wording |

AI systems weigh agreement across sources. A GitHub README that claims a different seniority and stack than the site is the most likely cause of a wrong AI summary, and it is cheap to fix.

## Findings

| ID | Sev | Finding |
|---|---|---|
| G-1 | High | Off-site profiles contradict the site (table above). V4 prepared replacement text in `EXTERNAL_PROFILE_COPY.md`; nothing applied |
| G-2 | Med | No dedicated experience URL. **Resolved in V4**: `/experience/` built from resume-backed content |
| G-3 | Med | No independent mentions of the owner or DevLens were found |
| G-4 | Low | No stated differentiator passage |
| G-5 | Info | AI visibility cannot be measured from here. Setup for referral tracking in `SEARCH_CONSOLE_SETUP.md` |
