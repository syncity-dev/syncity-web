# 013 · Show drafts on the develop deploy, behind Cloudflare Access

**Status.** Accepted

**Date.** 2026-12-09

**Decision.** This replaces [007](007-drafts-on-develop.md). The develop deploy (develop.syncity.dev) builds with `VITE_SHOW_DRAFTS=true`, which includes draft posts (`src/utils/env.ts`) and adds `<meta name="robots" content="noindex">` to every page. Production never sets it. Develop runs on Cloudflare ([012](012-deploy-with-github-actions-and-wrangler.md)) behind Cloudflare Access, so only these people can open it:

- **The team.** A shared "Syncity team" policy allows anyone in the `syncity-dev` GitHub org, signed in with GitHub. The same policy is meant for the Ink showcase (INK-13), so a new member gets access to both in one place.
- **Guests.** A separate guest policy, attached to develop only, lists individually allowed email addresses, for example a guest author reviewing their own post. Guests sign in with a one-time PIN that Access emails them, so they don't need a GitHub account. The list always starts with the shared `team@syncity.dev` inbox, which the whole team reads. Cloudflare won't save a policy with an empty list, and the inbox is a way in if GitHub login ever breaks.

The GitHub OAuth app Access uses for GitHub login belongs to the `syncity-dev` org, not to a member's personal account.

**Why.** Under 007, a draft was public to anyone with the link. Moving develop off Netlify (SW-44) was the moment to close that. `noindex` stays as a second safeguard in case Access is ever turned off. Keeping guests in their own policy means adding a guest to develop never gives them access to Ink. An org-owned OAuth app keeps working if any one member leaves or loses their account.

**Alternatives rejected.** One policy per site holding both the org rule and the guest emails: INK-13 would copy the team rule, and the copies could drift apart. GitHub login only, without the PIN: a guest would need a GitHub account whose email matches the allow list, which most outside authors won't have. Letting `/blog/*` (or only the share cards at `/blog/*/og.png`) past Access so link previews work on develop: preview tools read the post page first to find its image, so the page would have to be public, which makes drafts public again.

**Consequences.** Slack, LinkedIn and X can't fetch develop pages, so link previews can only be tested in production. That undoes part of [010](010-vite-site-url.md)'s reason ("link previews couldn't be checked anywhere before a post went live"). A signed-in member can still open `/blog/<slug>/og.png` on develop to check a card. The free Zero Trust plan allows 50 Access users across every site behind Access. Adding a guest means editing the guest policy in Zero Trust, and removing them when the post is live.

**Revisit if.** Per-pull-request preview deploys are added, the team outgrows the free plan's 50 users, or checking link previews before publishing becomes worth a public preview path.

**Tickets.** SW-44
