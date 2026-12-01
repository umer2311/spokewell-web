# Spokewell website

Demonstration site for a fictional bicycle repair and fleet service company. English and Spanish.

Next.js (App Router), React, TypeScript, Tailwind CSS, next-intl. No CMS: content is typed files in the repository.

## Run it
Node 26 and pnpm.

    pnpm install --frozen-lockfile
    pnpm dev

## Check it
    pnpm check        # types, lint, unit tests, build
    pnpm e2e          # browser checks (first: pnpm exec playwright install chromium)

## Learn more
- `docs/ARCHITECTURE.md`: how the site is put together
- `docs/WORKFLOW.md`: how a request becomes a live change, and the safeguards
- `AGENTS.md`: rules any coding agent follows
