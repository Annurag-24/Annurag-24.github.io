# Keyword research

## Data limits (read first)

No keyword-volume or difficulty source was available: the Ahrefs, Similarweb and Supermetrics connectors require sign-in, and Search Console data is not accessible. **No search volume, difficulty or ranking position appears in this file because none could be measured.** What is recorded instead is observed SERP character from WebSearch (US-only tool, so Indian SERPs may differ), and judgement about intent.

## Observed SERP character

| Query tested | What the results were | Implication |
|---|---|---|
| "Anurag Singh Flutter developer Mumbai Senior Software Engineer Module Lead" | Only job boards (Deloitte, Michael Page, Hirist, Workable, Careerjet, Foundit). No person pages | Role-title queries return vacancies. A portfolio cannot win these; it can only win name-led queries |
| "annurag-24.github.io Anurag Singh portfolio" | Other people named Anurag (devfolio, Vercel and GitHub portfolios, a design researcher). The target domain did not appear | Heavy name collision. The site does not surface in this tool for its own domain. Cannot conclude it is unindexed (tool is US-only, one query) |
| "senior Flutter developer India portfolio native Android iOS tech lead" | Toptal resume, freelancermap and Fiverr profiles, job ads | Profile aggregators and marketplaces own the "portfolio" intent for this stack |
| "DevLens open-source local-first debugger Flutter iOS Android Annurag-24" | pub.dev `flutter_devlens` and `debug_lens` packages by others; no hit tying DevLens to the owner's repo | DevLens has no external footprint yet. The owner's repo (`Annurag-24/devlens`, public) is not surfaced |

## Clusters

Intent codes: B branded, E employment, S service/hire, I informational.

### A. Identity
| Keyword | Intent | Target page | New page justified? |
|---|---|---|---|
| Anurag Singh software engineer / mobile developer | B | `/` | No. Name collision means disambiguation matters more than volume: "Mumbai", "Flutter", "Module Lead", "Buildnetic" in title, H1, schema |
| Senior Software Engineer Anurag Singh | B | `/` | No |
| Mobile Engineering Lead India | E | `/` (no page) | **No.** The owner's title is Module Lead; a page chasing "Engineering Lead" would overstate it and the SERP is vacancies |

### B. Flutter
| Keyword | Intent | Target | New page? |
|---|---|---|---|
| Senior Flutter Developer India / Mumbai | E and S mixed | `/flutter-developer/` | No |
| Flutter Mobile Architect, Flutter Technical Lead | E | `/flutter-developer/`, blog on architecture | No. Blog article instead (roadmap) |
| Flutter application development expert | S | `/flutter-developer/` | No |

### C. Native
| Keyword | Intent | Target | New page? |
|---|---|---|---|
| Android Kotlin developer, iOS Swift developer | E and S | `/mobile-app-developer-mumbai/` (consolidated Android and iOS hub) | No. Android and iOS stubs already redirect here |
| Native Android and iOS engineer, cross-platform mobile engineer | E | same, `/native-vs-cross-platform-app/` | No |

### D. Leadership
| Keyword | Intent | Target | New page? |
|---|---|---|---|
| Mobile technical lead, mobile application architecture | E and I | Home, `/blog/` | Article only (leadership in cross-functional mobile teams), once the owner supplies real episodes |

### E. Geography
| Keyword | Intent | Target | New page? |
|---|---|---|---|
| Mumbai | S, E | Existing hubs carry "Mumbai" | No more location pages |
| India | E, S | Existing hubs | No |
| Dubai, international remote | E | Relocation sentence in `profile.relocation` (Dubai stated as a preference only) | **No.** A Dubai page would be a pure location variant |

## Recommendation

1. Treat the site as a **name-led, proof-led** asset. Win "Anurag Singh" plus a qualifier, and let recruiters arrive through LinkedIn, GitHub and direct links.
2. Do not create new landing pages. The existing 6 hubs, 16 case studies and 5 posts already cover every cluster above.
3. Move volume work off-site (see `90_DAY_GROWTH_PLAN.md`) and measure with Search Console after deploy (`SEARCH_CONSOLE_SETUP.md`).
