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

Production is live at **https://sanbok.github.io/pulse/**

Hosted on GitHub Pages. Every push to `main` auto-deploys via `.github/workflows/deploy.yml` (static export → `actions/deploy-pages`).

## Architecture decisions

See [`docs/adr/`](docs/adr/) for stack and hosting choices.

## Stack

- [Next.js 14](https://nextjs.org/) (App Router, TypeScript)
- [Vitest](https://vitest.dev/) for tests
- [ESLint](https://eslint.org/) via `eslint-config-next`
- [GitHub Actions](https://docs.github.com/en/actions) for CI
- [GitHub Pages](https://pages.github.com/) for hosting
