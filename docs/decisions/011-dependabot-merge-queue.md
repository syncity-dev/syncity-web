# 011 · Dependabot PRs merge from CI, one at a time, only when up to date with `develop`

**Status.** Accepted

**Date.** 2026-11-30

**Decision.** An `auto-merge` job in `ci.yml` merges a patch or minor Dependabot PR once the `ci` job passes, and only when the PR is 0 commits behind `develop`. When a PR is behind, a shared action in `.github/actions/dependabot-rebase-queue` asks Dependabot to rebase the oldest PR that is behind, one PR at a time. It comments `@dependabot rebase` with `DEPENDABOT_REBASE_TOKEN`. When a PR fails CI, a `hand-off` job passes the request on to the next PR. Major updates still get the "needs manual review" label and wait for a person. CI and deploy install the pnpm version pinned in `package.json` (`pnpm@11.9.0`, Syncity's default in Ink's decision 019). The repository's "Allow auto-merge" setting is off. This is the same setup as Estimum (estimum_frontend#518).

**Why.** Under [008](008-dependabot-to-develop.md), a Dependabot PR could merge on CI that ran before the previous update merged. Git merges two lockfile changes that don't touch the same lines without a conflict, and in Estimum that left duplicated keys in `pnpm-lock.yaml` that pnpm refused to install. Requiring branches to be up to date in the ruleset doesn't help: Dependabot only rebases a PR when it conflicts, so a PR that is only behind would wait forever. Rebasing only the oldest PR keeps each weekly batch from rebuilding every PR after each merge.

**Alternatives rejected.** Turning on "Require branches to be up to date": PRs that are only behind never get rebased. Splitting CI into Estimum's four jobs (`Lockfile`, `Lint`, `Test`, `Build`): the `develop` ruleset would need new required checks and every job would install dependencies again, so the queue reads the one `ci` check instead. Estimum's lockfile check script: the up-to-date check removes the cause, and `pnpm install --frozen-lockfile` already fails on a broken lockfile. A bot approval before merging: `develop` doesn't require a review, and an approval would make an unread PR look reviewed. Pinning pnpm 12, which was installed locally: it is ahead of Syncity's default, so that move belongs in Ink first.

**Consequences.** `DEPENDABOT_REBASE_TOKEN` is the same fine-grained token Estimum uses. It must list both repositories, its owner needs push access to both, and rotating it means updating the Dependabot secret in both. When it expires, both queues stop. The queue looks for a check named `ci` in the workflow named `CI`, so renaming either means updating the action and the `develop` ruleset. A major is labelled only after its first CI run passes. A PR a person has pushed to is never merged by the bot. "Allow auto-merge" has to stay off: clicking it on a PR that is behind would merge it without a rebase.

**Revisit if.** GitHub or Dependabot starts keeping PRs up to date by themselves, or Estimum changes its queue and the change should be copied here.

**Tickets.** SW-47, ES-142
