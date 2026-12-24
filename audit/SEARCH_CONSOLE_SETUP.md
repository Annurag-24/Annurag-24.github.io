# Search Console, Bing, IndexNow and analytics setup

## What is configured, from the repository and live checks

| Item | State |
|---|---|
| Google verification | `public/googlea1c5a29294184c1f.html` returns 200 on production. Whether the property exists and is verified cannot be seen from here |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Read from GitHub repository variables in `ci.yml`. Not checked whether they are set |
| Bing verification | No file in `public/`; meta tag only if the variable is set |
| IndexNow | Key file `/15af29d8a5333d06ece0834884ef0a3d.txt` returns 200 live; `ci.yml` has a post-deploy submission step that does not fail the deploy |
| Analytics | None |

No credentials were available. **No impressions, clicks, positions, indexed-page counts or AI citations are reported anywhere in this audit.**

## Steps (you do these)

### Google Search Console
1. Deploy first, so the verification file and sitemap exist.
2. search.google.com/search-console, Add property, choose **URL prefix**, enter `https://annurag-24.github.io/`.
3. Verify with the HTML file already at `/googlea1c5a29294184c1f.html`. If a property was verified earlier, confirm it still shows verified.
4. Sitemaps, submit `sitemap.xml`. Expect 32 URLs.
5. URL Inspection, Request indexing for `/`, `/work-with-me/`, `/flutter-developer/`, `/mobile-app-developer-mumbai/`. Also inspect the old URL `/hire-flutter-react-native-developer/` and confirm Google reports the canonical as `/work-with-me/`.
6. Enhancements: check Breadcrumbs and FAQ reports after crawling.

### Bing Webmaster Tools
1. bing.com/webmasters, Import from Google Search Console (fastest), or add the site and verify.
2. Submit the sitemap. ChatGPT search and Copilot draw on Bing's index, so this matters for AI discovery.
3. If using the meta-tag method, set repository variable `NEXT_PUBLIC_BING_SITE_VERIFICATION` (Settings, Secrets and variables, Variables) and redeploy.

### IndexNow
Already wired. After the first deploy, check the Actions log for `IndexNow HTTP 200` or `202`. Bing, Yandex and others use it; Google does not.

### Validators (post-deploy)
Run Google Rich Results Test and validator.schema.org on `/`, one case study, one post and `/work-with-me/`. Not run in V3 because V2 is not public.

### Analytics (privacy-conscious)
Recommended, not installed: Cloudflare Web Analytics or Plausible (no cookies, no consent banner). If used, add one script in `app/layout.tsx` and tell me; I will keep it out of `llms.txt` and tests. Skip analytics if Search Console is enough.

## Measurement framework

| Metric | Source | Cadence | Baseline |
|---|---|---|---|
| Branded impressions ("anurag singh ...") | GSC Performance, query regex | Weekly | Capture at day 14 post-deploy |
| Non-branded impressions | GSC, exclude branded regex | Weekly | Same |
| Clicks and CTR by page | GSC Pages | Weekly | Same |
| Indexed landing pages | GSC Pages report | Weekly | Target 32 |
| Redirect-stub consolidation | GSC URL Inspection (canonical) | Once | n/a |
| Recruiter or client enquiries | Inbox, WhatsApp, with "how did you find me" | Monthly | Zero tracked now |
| AI-referral traffic | Analytics referrers: chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com | Monthly | Not measurable until analytics exists |
| Off-site consistency | Manual profile review | Quarterly | See GEO audit |

Regex for branded queries: `anurag|annurag|singh`.

## V4 status

Analytics remains deferred by owner decision. Search Console and Bing steps above are unchanged. Add `/experience/` to the pages you inspect and request indexing for after deploy.
