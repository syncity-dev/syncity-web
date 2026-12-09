# 012 · Deploy to Cloudflare from GitHub Actions with Wrangler, as static files only

**Status.** Accepted

**Date.** 2026-12-09

**Decision.** The site deploys to Cloudflare Workers from a GitHub Actions job. The job builds the site the same way CI does (Node 22, the pnpm version pinned in `package.json`, `NODE_ENV` unset as [006](006-build-without-node-env.md) requires) and then runs `wrangler deploy`. The Worker has no script: `wrangler.jsonc` only serves the prerendered files in `dist/client`. Unknown URLs get our own 404 page with status 404. The build writes it as `404.html` from a `/404` route that renders the same `NotFound` component the router uses, and Wrangler's `not_found_handling: "404-page"` serves it. The develop deploy (SW-44) is the first to use this, and production (SW-43) follows.

**Why.** The build variables (`VITE_CONTACT_FORM_ID`, `VITE_TURNSTILE_SITE_KEY`) are already GitHub secrets, and the rest of the deploy setup lives in the repo where it is reviewed. SW-43 then only swaps the Pages upload in `deploy.yml` for the same step. The build is fully static today, so serving files is all the host has to do, and Cloudflare doesn't bill requests for static files. The 404 page came up because neither host served ours: opening an unknown URL directly showed Netlify's or GitHub Pages' page, since the router's `notFoundComponent` only runs once the app has loaded. TanStack's prerender step fails the build on any page that answers 404, so the not-found page can't be prerendered as it is, and a `/404` route that answers 200 is the way around it.

**Alternatives rejected.** Workers Builds (Cloudflare builds from GitHub): it needs the Cloudflare GitHub app on the `syncity-dev` org, and the build settings and variables would live in Cloudflare's dashboard, out of review, as they do on Netlify today. Its free preview build for every branch isn't needed yet. Running the TanStack Start server through Nitro's Cloudflare preset: it would let pages be drawn on request, but it changes the build that 006 and [009](009-post-share-cards.md) rely on and adds server code to maintain, which is too much for a host move. Leaving the 404 page to SW-43: develop would have shown Cloudflare's empty 404 until then, and the page also works on GitHub Pages, which serves a `404.html` when one exists.

**Consequences.** The repository needs two secrets: a Cloudflare API token that can only edit Workers, and the account ID. When the token expires or is rotated, deploys stop until the secret is updated. A URL that opens `404.html` loads the app at that URL, so the router shows `NotFound` on its own as well. `/404` itself is a page that answers 200. It is kept out of the sitemap and has `noindex`. Develop deploys from its own workflow, `deploy-develop.yml`, while production still uses the GitHub Pages steps in `deploy.yml`. When SW-43 moves production to Wrangler, the two become one `deploy.yml` that runs for `main` and `develop` and picks `--env`, `VITE_SHOW_DRAFTS` and `VITE_SITE_URL` by branch. Nothing runs on the server, so 009's reason to revisit (a host that can draw images on request) doesn't apply yet.

**Revisit if.** A page needs to be drawn on request (share cards, a form handler, anything the static build can't do), or per-pull-request preview deploys are wanted, which Workers Builds gives without extra work.

**Tickets.** SW-44, SW-43
