# Anurag Singh: portfolio

A one-page portfolio with Dart, the crab mascot. It is a static site: plain HTML, CSS and JavaScript, with no framework and no build step.

## How deployment works

```
push to main ─▶ GitHub Actions "CI" runs scripts/check.mjs
             └▶ Vercel builds and deploys to production
open a pull request ─▶ CI checks + a Vercel preview URL on the PR
```

Vercel is linked to this repository, so every push to `main` goes live, and every pull request gets its own preview link. The CI workflow fails the commit if a page references a missing file, a script has a syntax error, or an NDA client name appears.

## Structure

```
index.html            page markup
404.html              not-found page
css/s1.css … s4.css   styles (split into four files)
js/crab.js            Dart's SVG builder, loaded in <head>
js/main1.js           loader, hero, and content data (launches, skills, steps, jobs)
js/main2.js           counters, scroll effects, cursor and other interactions
assets/               favicon, Apple touch icon, og.png link preview
scripts/check.mjs     pre-deploy checks run by CI
.github/workflows/    CI workflow
vercel.json           clean URLs, caching and security headers
```

## Local preview

```bash
npm run dev     # http://localhost:3000
npm run check   # same checks CI runs
```

## Editing content

| What | Where |
|---|---|
| Hero, case studies, "Why a crab", contact | `index.html` |
| Client launches | `launches` array in `js/main1.js` |
| Skills, "How I lead" steps | `sk` and `steps` arrays in `js/main1.js` |
| Experience timeline, "Alongside" | `jobs` and `extra` arrays in `js/main1.js` |
| Colours | `:root` variables at the top of `css/s1.css` |

## Notes

- The jewellery retail client is shown without its name or links because of an NDA. `scripts/check.mjs` blocks the name from coming back.
- Visitors whose system is set to reduce motion get a still version of the page.
