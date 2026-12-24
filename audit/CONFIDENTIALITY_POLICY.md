# Client confidentiality and anonymisation policy

Applies to every public surface: pages, titles, URLs, meta and Open Graph tags, JSON-LD, image alt text and filenames, FAQs, `llms.txt`, Markdown twins, and the downloadable resume.

## Rules

1. No client, customer, brand or organisation names unless you explicitly approve them. Employers appear only in the Experience section, the profile and the resume, never in case studies.
2. Describe the industry and the real work instead: for example healthcare mobile application, connected-device mobile application, enterprise commerce platform, financial technology application, enterprise order management platform, beauty services booking platform.
3. Keep the technical depth and your actual contribution. Technology vendors (Plaid, Onfido, Firebase, AWS) are technologies, not clients, and stay.
4. No invented client sizes, outcomes, ownership or metrics. Size and prestige words ("major", "leading", "national", "established") were removed.
5. No store links or client websites; they identify the client.

Enforced by tests in `tests/site.test.ts`: a name list across content, schema, llms, Markdown and the resume source; employer names kept out of case studies, topics, blog and launches; no size claims; no launch links.

## What was found and changed

| Surface | Finding | Change |
|---|---|---|
| Experience | "the two named healthcare and connected-device projects" named | Removed. "Healthcare mobile applications and connected-device (wearable) mobile applications". |
| Launches (7) | [commerce app], [employment app], [beauty booking app], [private project A] and [private project B] named, with Play Store and website links; "two major national" and "established" size claims | All renamed by sector (commerce platform, employment platform, beauty services booking platform, business web applications), links removed, size claims removed, status "Client name withheld" or "Private repository". |
| JSON-LD | "Published client apps" list with names and Play Store URLs | Removed. |
| Resume PDF | Named three apps with store links, "[listing detail]", "leading national", "major" | Rebuilt: sector descriptions only, no links, no size or listing claims. Only your GitHub and LinkedIn links remain. |
| Case study: accounting | Organisation type made the client identifiable | Neutral "membership organisation" wording; slug, title and id renamed; old URL redirects. |
| Case study: beauty services | "Salon chain", "franchise" | "Beauty services business", "branch"; title "Beauty services booking and POS platform". |
| Case study: B2B ordering | Sector-specific product wording | Neutral "manufacturer" and "products". |
| Case study: order management | Vendor product name | Generalised in V3. |
| Case study: kiosk | Setting, geography, document and payment-scheme specifics | Generalised to travel retail; slug renamed. |
| Case studies (rest) | No client names; sector descriptions only | Audited, unchanged. See `CLAIMS_TO_VERIFY.md` for the per-case table. |
| Assets | OG images are generated from page titles only; headshot only; no screenshots exist | Regenerated from the new titles; no client imagery in the repository. A screenshot is accepted only with your written clearance (`ASSET_REQUIREMENTS.md`). |

## Final owner decisions (applied)

1. **Legacy case URLs kept as compatibility redirects.** Three retired case-study slugs are static files in `public/work/<old-slug>/index.html` (meta refresh plus a canonical to the new page), not app routes, which keeps the old words out of Next.js route manifests and generated pages. The old words survive only in those URLs (the one documented exception). Their content, titles and canonical target use the new neutral names. None is in the sitemap, `llms.txt`, Markdown twins or structured data.
2. **Kiosk case study generalised** to "Travel retail self-service kiosk" (slug `flutter-travel-retail-kiosk-app`). Setting, geography, document type and payment-scheme specifics were replaced with neutral wording, and the Flutter topic page was aligned. Kept: kiosk mode on Android tablets and Windows, auto-reset after each order, document scanning through a middleware API, server-side offers, POS terminal payment, thermal printing, serial devices and camera scanning.
3. **Employers stay public** in Experience, the profile and the downloadable resume: Buildnetic and Rite Technologies. They remain forbidden in case studies, launches, topic pages and blog posts (test).
4. **No names approved for restoration.** All anonymised descriptions stay, and no app-store link or client website appears anywhere (test).

## Verification of generated output

Scanned `out/` (HTML, RSC payloads, route manifests, sitemap, `llms.txt`, `llms-full.txt`, Markdown twins, JSON-LD), `public/` filenames, the OG image set, the resume source and the PDF text for client, product and vendor names, sector and geography terms, and store or client URLs: zero matches outside the three legacy directory names. Resume PDF links are LinkedIn and GitHub only; its metadata title is generic.

## Residual risk

- Legacy directory names (old URLs) still contain the retired words. By design, for inbound links.
- Industry plus technology can still identify a client to someone who already knows the market; this policy removes names, not every inference.
- The Flutter and kiosk case studies still describe real hardware and integration details, which is the engineering content you asked to keep.
