# 015 · Send security headers and a CSP that allows inline scripts

**Status.** Accepted

**Date.** 2026-12-10

**Decision.** `public/_headers`, which Cloudflare reads from the built site folder, sets the same headers on production and develop:

- **On every page:** `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, a `Permissions-Policy` that turns off camera, microphone, location, payment and USB, and an enforced `Content-Security-Policy`.
- **The CSP** allows scripts from our own files, inline scripts and Turnstile (`challenges.cloudflare.com`, also as a frame), requests to Formspree (`formspree.io`), inline styles, and images, fonts and everything else only from our own domain. It blocks framing (`frame-ancestors 'none'`), plugins and `<base>` tags.
- **Caching:** `/assets/*` gets `Cache-Control: public, max-age=31536000, immutable`. Everything else keeps Workers' default, an ETag with `max-age=0, must-revalidate`.

**Why.** The pages have inline scripts: the color mode script that has to run before the page paints, and the data TanStack Start writes into every page to resume the app in the browser, which differs from page to page. A CSP without `'unsafe-inline'` would need a hash of every inline script on every page, worked out at build time, so the CSP is the one place the site accepts inline scripts on purpose. The CSP still limits where scripts load from, where data is sent and who can frame the site. File names in `/assets` include a hash of their content, so they can be kept for a year. Other files (HTML, the share cards, logos, member photos, `sitemap.xml`) keep their names when they change, so browsers check them on every visit and only download them again when they changed.

**Alternatives rejected.** A CSP without `'unsafe-inline'`, using hashes or nonces: hashes would have to be worked out per page at build time, and nonces need a server on every request. A report-only CSP: it only logs to the browser console, so nobody would see it, and it might never be enforced. No CSP until a later ticket: the remaining policy is still worth having. Caching images for a day: a replaced logo or photo could look stale for up to a day, for a small gain.

**Consequences.** Any new outside service (analytics, a font host, an embedded video, a new form provider) is blocked until its domain is added to the CSP. Check it on develop first, where the same headers apply. Turnstile's domains come from Cloudflare's Turnstile docs, and Formspree's from `@formspree/core`. If Formspree payments (Stripe) are ever used, Stripe's domains are needed too. The CSP doesn't protect against an injected inline script. Zod runs `jitless` (`src/router.tsx`), since the CSP blocks its `Function('')` check.

**Revisit if.** TanStack Start supports a CSP nonce or hash for its inline scripts in a static build, or the site gets a server on every request (012).

**Tickets.** SW-43
