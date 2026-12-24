# Security audit

Method: source review, `npm audit`, secret pattern scan of the working tree and of every file ever added to git history, CI workflow review, built-output inspection.

## Summary

The site is a static export with no server, no database, no authentication and no environment secrets. The attack surface is small: the client bundle, one third-party form endpoint and the CI pipeline. No critical or high finding.

## Findings

| # | Severity | Finding | Status |
|---|---|---|---|
| 1 | Medium | Workflow actions referenced by floating tags (`@v4`), exposing the deploy job to tag hijacking | Fixed: pinned to commit SHAs with the tag in a trailing comment |
| 2 | Medium | Dependency vulnerabilities were only checked manually | Fixed: CI runs `npm audit --audit-level=high` before the build |
| 3 | Medium | A portfolio link pointed at a site with an expired TLS certificate | Link removed (client notification is yours to do) |
| 4 | Low | Contact form posts to FormSubmit.co (third party) and had no disclosure | Disclosure added next to the submit button |
| 5 | Low | The form has a honeypot but no CAPTCHA or rate limit, so it can be spammed | Not fixed: needs a paid or account-bound service; a fallback to WhatsApp and email already exists |
| 6 | Info | No Content-Security-Policy | GitHub Pages cannot set response headers. A `<meta>` CSP would need `unsafe-inline` for Next's hydration scripts, which adds little. Documented, not changed |
| 7 | Info | Public contact data (email, WhatsApp number, IndexNow key) | Intentional and owner-approved per code comments; the IndexNow key is public by design |

## Checks with clean results

- Secret scan (API keys, tokens, private keys, passwords, AWS, GitHub and OpenAI key shapes) across the tree: no matches. No `.env`, `.pem`, `.key` or credentials file was ever added to git history.
- `npm audit`: 0 vulnerabilities. `npm ci` shows one install-script notice for `fsevents` (macOS file watcher, dev only).
- Raw HTML: the only `dangerouslySetInnerHTML` uses render JSON-LD through `serializeJsonLd`, which escapes `</script>`. A new test enforces this for every file.
- External links: every `target="_blank"` carries `rel="noreferrer"` (implies `noopener`). A new test enforces this.
- No third-party scripts, analytics, trackers or CDN resources; fonts are self-hosted from the npm package.
- No source maps in the exported output (`find out -name '*.map'` returns nothing).
- Workflow permissions: `contents: read` by default; `pages: write` and `id-token: write` only on the deploy job.
- Only `NEXT_PUBLIC_*` variables are the two search-engine verification tokens, which are meant to be public.

## Remaining risks and recommendations

- Next.js is pinned at 16.5.1 and 16.5.3 exists; `@tailwindcss/turbopack`/`tailwindcss` 4.3.3 and `motion` 15.0.2 also have patch releases. No advisory affects them today, but I did not upgrade without your approval. TypeScript 5.9.3 is deliberately left below 7.
- The CI deploy step has `continue-on-error` IndexNow ping to a third party; harmless but outbound.
- LinkedIn returns HTTP 999 to scripts, so that link could only be checked by the browser smoke test for attributes, not for reachability.

## V2 update (2026-12-24)

- Added a static PDF (`public/Anurag_Singh_Resume.pdf`, byte-identical to the owner's file, no JavaScript or forms inside, PDF 1.7, 2 pages). It contains the owner's phone number and email, which become publicly downloadable; owner to confirm.
- `npm audit`: 0 vulnerabilities. No new dependencies. `ResumeLink` reads only `public/` at build time on the server.
- Old URLs now serve noindex meta-refresh stubs with fixed targets; no user input is reflected.

## V3 update (2026-12-24)

The downloadable resume no longer contains the personal phone number (a test checks its source). The same number is still published via the WhatsApp link, FAQ and structured data; owner to decide. `npm audit`: 0 vulnerabilities; no new dependencies.
