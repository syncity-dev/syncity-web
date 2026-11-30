# Decisions

Why syncity-web is built the way it is. Each decision has its own file: what we decided, the reasoning, what was rejected, what it costs or requires, and what would make us look at it again.

## When to add one

Add a decision when it is expensive to reverse, constrains future work, or would otherwise be argued again by the next person who reads the code:

- committing to a framework, renderer or library, especially an unstable one
- a rendering, data-flow or build-pipeline architecture
- a risk the team accepted on purpose, and why it was judged acceptable
- rejecting a plausible alternative, and what made it lose

Don't log routine implementation choices (file layout, naming, which atom a component composes from, a token pick); those are readable from the code.

## How

1. Create `NNN-short-name.md` with the next free number, in the format below.
2. If two pull requests pick the same number, the one merged second renames its file before merging.

This folder is the list of decisions, in number order. There is no separate index, so two pull requests that each add a decision don't conflict.

Decisions are never deleted. When one is replaced, set its status to `Superseded by NNN` and link the new one.

```
# NNN · The decision in one line

**Status.** Accepted

**Date.** YYYY-MM-DD

**Decision.** What we do.

**Why.** The reasoning.

**Alternatives rejected.** What else was considered, and why it lost.

**Consequences.** What the decision costs, or what has to stay true because of it.

**Revisit if.** What would make this worth reopening.

**Tickets.** SW-…
```

Fill in every field. When one has nothing to say, write `Not applicable.` and a short reason, so the next reader knows it was considered.
