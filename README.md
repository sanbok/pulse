# Pulse

AI-generated release notes and changelogs for software teams.

## Run locally

```bash
npm install && npm run dev
```

Opens at http://localhost:3000.

## Run tests

```bash
npm test
```

## Lint

```bash
npm run lint
```

## CI

GitHub Actions runs lint + test on every push. See `.github/workflows/ci.yml`.

## Deploy

Production is hosted on Vercel and auto-deploys from `main`.

**First-time setup (one-time, requires Vercel account):**

1. Push this repo to GitHub (already done if you're reading this there).
2. Go to [vercel.com/new](https://vercel.com/new).
3. Import the `pulse` repository. Leave all settings at defaults.
4. Click **Deploy**.

After that, every push to `main` deploys automatically and every PR gets a preview URL.

> **Blocked?** If you haven't connected Vercel yet, see [github.com/sanbok/pulse](https://github.com/sanbok/pulse) for the repo and connect at vercel.com/new.

## Architecture decisions

See [`docs/adr/`](docs/adr/) for stack and hosting choices.

## Stack

- [Next.js 14](https://nextjs.org/) (App Router, TypeScript)
- [Vitest](https://vitest.dev/) for tests
- [ESLint](https://eslint.org/) via `eslint-config-next`
- [GitHub Actions](https://docs.github.com/en/actions) for CI
- [Vercel](https://vercel.com/) for hosting
