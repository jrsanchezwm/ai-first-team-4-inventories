# Codex instructions

## Purpose

Build a four-week, four-person MVP for a device inventory. The app tracks synthetic employees and loanable devices, records loans and returns, and preserves loan history. The current repository is at the documentation and structure stage; do not claim that application flows exist until they are implemented.

## Read before making changes

1. `docs/product-context.md` for users and the problem.
2. `docs/scope.md` for approved behavior and exclusions.
3. `docs/architecture.md` for the selected stack and boundaries.
4. `docs/plans/device-inventory.md` for the implementation plan. It is a draft until the team approves it; do not start feature implementation from an unapproved plan.

## Repository map

- `apps/web/`: Vike, React, and strict TypeScript user interface.
- `apps/api/`: Bun and Hono API, Drizzle ORM, and SQLite data access.
- `docs/`: product context, scope, architecture, and plans.
- `AGENTS.md`: Codex instructions for this repository.

There is no shared contracts package. The API owns request validation with Zod.

## Branch and pull request workflow

- Never create, amend, or push commits directly on `main` or `dev`.
- Make changes on a separate working branch, then propose them to `main` or `dev` through a pull request.
- Changes may enter `main` or `dev` only by merging an approved pull request. Do not bypass this process with direct pushes, merges, or cherry-picks to either branch.

## Development and validation commands

The repository is still a documentation and structure scaffold, so these commands are planned and are not available until package manifests, dependencies, and application entry points are added:

- Web: `bun run dev:web`
- API: `bun run dev:api`
- Lint: `bun run lint`
- Formatting check: `bun run format:check`
- Type check: `bun run typecheck`
- Vitest: `bun run test`
- Playwright end-to-end: `bun run test:e2e`
- Build: `bun run build`

When the runtime scaffold is added, keep this list synchronized with the root package scripts and GitHub Actions workflow. Do not report a command as passing unless it was run successfully.

## Conventions and data boundaries

- Use English for project documentation, UI copy, identifiers, and comments.
- Use strict TypeScript. Keep API validation in `apps/api`; do not add shared contracts unless the team approves a scope change.
- Use only synthetic employee and device data. Do not connect to employee directories or device-management systems.
- Keep the MVP local for now. Hosting may be reconsidered later; review persistence and access assumptions before changing it.
- No sign-in is planned. `Admin` and `Regular` are seed-data classifications and are not security controls.
- Device tags are generated as `DEV-0001`, `DEV-0002`, and so on; they are immutable after creation.

## Decisions requiring human review

Get team review before changing the approved project scope, runtime or dependencies, database schema or migrations, authentication/security, external integrations, or loan/device-status rules. Do not add AI behavior, real data, employee-management screens, or cloud deployment without approval.

## Status transitions

- Only `available` devices can be loaned. Loaning and returning must use their dedicated flows.
- A device can be manually moved between `available` and `unavailable`; manual changes cannot set or clear `loaned`.
- Returning a device sets it to `available` or `unavailable`; an optional note may explain the unavailable state.
- A device can have at most one active loan. An employee may have multiple active loans.
