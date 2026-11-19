# Device Inventory MVP plan

**Status:** Draft for team review. The scope and technology choices below were agreed during project planning; implementation tasks still need team approval.

## Goal

Deliver a local, verifiable four-week MVP for a four-person team. The MVP supports device browsing, loaning, returns, and basic device maintenance using synthetic records only.

## Approved baseline

- Bun workspace with separate `apps/web` and `apps/api`.
- Vike, React, strict TypeScript, Tailwind CSS, and TanStack Query in the web app.
- Bun, Hono, Zod, Drizzle, and `bun:sqlite` in the API.
- 50 synthetic employees and 50 synthetic devices with the approved departments, role distribution, categories, and starting statuses in `docs/scope.md`.
- No sign-in, real data, external integrations, AI features, or hosting in the first MVP.

## Suggested sequence

1. Finish the repository scaffold and validate the documentation and commands.
2. Create the SQLite schema, migrations, and deterministic synthetic seed data.
3. Implement and test device listing, device maintenance, loan creation, and return rules in the API.
4. Build the web flows and connect them to the API.
5. Add the Playwright loan-and-return test and GitHub pull-request checks.
6. Review acceptance evidence and demonstrate the local MVP.

## Human review gates

Review changes to scope, stack or dependencies, database schema or migrations, security/authentication, external integrations, and loan/device-status rules. Approve this implementation plan before feature work begins.

## Open implementation detail

The team has not yet approved whether loan history needs a dedicated UI screen. Keep the history records; do not add a history screen unless the team approves it.
