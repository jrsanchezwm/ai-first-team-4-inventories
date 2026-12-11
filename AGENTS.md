# Codex instructions

## Purpose

Build a four-week, four-person MVP for a device inventory. The web UI now includes inventory maintenance and loan/return flows. The API and persistence layers are not implemented yet; do not claim end-to-end journeys are complete until server routes, local persistence, and seed data are integrated and verified.

## Read before making changes

1. `docs/product-context.md` for users and the problem.
2. `docs/scope.md` for approved behavior and exclusions.
3. `docs/architecture.md` for the selected stack and boundaries.
4. `docs/plans/device-inventory.md` for the implementation plan. It is a draft until the team approves it; do not start feature implementation from an unapproved plan.

## Repository map

- `apps/web/`: Vike, React, and strict TypeScript user interface.
- `apps/api/`: placeholder package for the planned Bun/Hono API, Drizzle ORM, and SQLite data access.
- `docs/`: product context, scope, architecture, and plans.
- `AGENTS.md`: Codex instructions for this repository.

There is no shared contracts package. The API owns request validation with Zod.

## Branch and pull request workflow

- Never create, amend, or push commits directly on `main` or `dev`.
- Make changes on a separate working branch, then propose them to `main` or `dev` through a pull request.
- Changes may enter `main` or `dev` only by merging an approved pull request. Do not bypass this process with direct pushes, merges, or cherry-picks to either branch.

## Development and validation commands

Install workspace dependencies from the repository root with `bun install`. From `apps/web`, the available commands are:

- Start the web app: `bun run dev`
- Build the web app: `bun run build`
- Type check: `bun x tsc --noEmit -p tsconfig.json`

The API runtime and root-level lint, formatting, test, end-to-end, and CI scripts are not implemented yet. Keep this section synchronized when those commands are added. Do not report a command as passing unless it was run successfully.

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
