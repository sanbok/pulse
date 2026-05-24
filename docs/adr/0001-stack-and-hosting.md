# ADR 0001 — Stack and Hosting Choices

**Date:** 2026-05-24  
**Status:** Accepted

## Context

Phase 0 needs a web app skeleton that:
- Runs locally with one command
- Is deployable to a public URL
- Has lint + test on push
- Can support server-side LLM calls (Phase 1) and a public changelog page (Phase 2)

The team is small (CEO + one engineer). Bias hard toward boring, fast-to-ship, easy-to-hire tech.

## Decisions

### Framework: Next.js 14 (App Router) + TypeScript

**Why:**
- Server components and API routes let us add the LLM generation endpoint in Phase 1 without introducing a separate backend.
- Statically renderable routes cover the public changelog page in Phase 2.
- TypeScript catches whole classes of bugs with zero runtime cost — safe default for a new codebase.
- Enormous hiring pool; universally understood.

**Alternatives considered:**
- *Remix* — good, but smaller hiring pool and less familiar to most contractors.
- *Plain Express + React SPA* — fine, but two repos/servers for what Next.js does in one.
- *Astro* — better for pure static sites; overkill complexity for adding API routes later.

### Test runner: Vitest

**Why:** Faster than Jest, native ESM, compatible with Next.js and Vite. Same API as Jest so there's no relearning.

### CI: GitHub Actions

**Why:** Free for public repos, zero-config, co-located with the repo, universally known.

### Hosting: Vercel

**Why:**
- Zero-config for Next.js — automatic preview URLs per PR, production on `main`.
- Free hobby tier is sufficient until we have real traffic.
- One GitHub integration click away from CI/CD.

**Blocker:** Requires a Vercel account connected to the `pulse` GitHub repo. See README for the exact step.

## Consequences

- Next.js upgrade path is well-documented and non-disruptive.
- We are tied to Vercel for zero-friction deploy, but the app runs on any Node.js host; migrating is a single `npm run build && npm start` change.
- Vitest does not have first-class Next.js component testing helpers yet — Phase 1/2 tests may need `@testing-library/react` and a custom setup.
