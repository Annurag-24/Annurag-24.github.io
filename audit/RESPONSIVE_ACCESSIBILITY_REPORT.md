# Responsive and accessibility report

## Method

A Playwright script visited every one of the 35 sitemap URLs at each width, scrolled the whole page to trigger lazy content, and checked: horizontal overflow, broken images, console errors, interactive targets under 24 px, and (Chromium at 360 and 1280 px) an axe-core run with WCAG 2.0/2.1/2.2 A and AA rules plus best practices.

| Engine | Widths | Page visits | Issues |
|---|---|---|---|
| Chromium | 320, 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920 | 350 | 0 after fixes |
| WebKit | 360, 768, 1280 | 105 | 0 |
| Firefox | 360, 768, 1280 | not run | Firefox failed to launch in this sandbox ("Operation not permitted" from the macOS sandbox, twice). Untested; please open the home page and the hire form once in Firefox |

Before the fixes, axe found colour-contrast failures on 5 pages (11 elements, inside case-study illustrations and the form select) and heading-order failures on `/work` and `/blog`. All fixed. The original dark theme also reported 24 pages with contrast "violations" in a first scan; those were a measurement artefact of scroll-reveal elements caught mid-fade, not real failures.

## Accessibility findings and fixes

| Finding | Fix |
|---|---|
| No navigation on phones | Menu button, `aria-expanded`, `aria-controls`, Escape to close with focus returned, links close the menu |
| No skip link | "Skip to content" link, first tab stop, target `#main` on every page (enforced by a test) |
| Header hid on scroll-down | Always visible |
| Heading levels skipped on list pages | Screen-reader H2 added |
| Placeholder text under 4.5:1 | Placeholder and select placeholder use the secondary text colour (6.7:1) |
| Case-study illustration text under 4.5:1 | Illustrations are `aria-hidden` and now have their own palette with passing pill colours |
| Motion | The old 1.1 s loader and parallax-style effects are gone; remaining animation (reveal, crab idle) stops under `prefers-reduced-motion`, verified by the smoke test (0 running animations) |

Colour system (light): body text 16.7:1, secondary text 6.7:1, accent 5.1:1 on the page ground and 5.4:1 on white, success green 6.0:1. Focus ring is a 3 px accent outline with 3 px offset on every interactive element.

Touch targets: header and form controls are at least 44 px tall and buttons 48 px. The sweep found no button or block link under 24 px; inline text links are exempt from the WCAG 2.2 target-size rule.

## Not tested

- A real screen reader (VoiceOver, NVDA, TalkBack). Axe cannot judge reading order or announcement quality.
- Real devices; the widths above are emulated viewports.
- Windows high-contrast and forced-colours mode.

## Visual review notes

Light theme, hero and card system inspected at 360 px and 1440 px in screenshots. Case-study illustration panels remain dark by design (they depict dark phone UIs). They read as intentional device showcases, but if you want a fully light page they would need redrawing.

## V2 update (2026-12-24)

- Fixed: label-in-name mismatch on the resume link (visible text now equals the accessible name), contrast of the size text on the solid button, and 44 px tap targets on two text links in the contact section.
- Added visible focus rings to case cards (ring on the card when its link is focused), form fields and the custom select.
- Keyboard-only traversal of home, work-with-me and work: skip link first, no traps, mobile menu opens, closes on Escape and returns focus.
- Sweeps: Chromium 360 and 1280 px over 35 pages with axe: 0 issues; earlier wider Chromium and WebKit sweeps surfaced only the three items above.
- Firefox could not be launched on this machine (launch timeout, also with the content sandbox disabled by environment variable). Not tested. No screen-reader testing was done.

## V3 update (2026-12-24)

Chromium 360, 768 and 1280 px across 31 pages with axe: 93 page visits, 0 issues. Firefox still cannot launch here; no screen-reader testing.
