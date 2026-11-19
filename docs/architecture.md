# Architecture

## Repository shape

```text
AGENTS.md
README.md
package.json
bun.lock
apps/
  web/
  api/
docs/
  product-context.md
  scope.md
  architecture.md
  plans/device-inventory.md
.github/workflows/ci.yml
```

The API and web app are separate apps in one repository. There is no shared contracts package. Keep additional packages or documents out unless the team approves them.

## Approved stack

- **Web:** Vike with `vike-react`, React, strict TypeScript, Tailwind CSS, and TanStack Query using native `fetch`.
- **API:** Bun with Hono; validate incoming requests with Zod.
- **Data:** Drizzle ORM with Bun's built-in `bun:sqlite` driver and a local SQLite database.
- **Tests:** Vitest for unit/API tests; Playwright for one browser-level loan-and-return flow.
- **Tooling:** Bun workspaces, `bun lint`, `bun fmt --check`, and `bun check`.
- **CI:** GitHub Actions on pull requests, running lint, formatting, type-check, tests, and build. Add the workflow when the package scripts and runnable app scaffold are ready.

No Vercel AI SDK, authentication, Zustand, or shared contracts package is planned for this MVP.

## Data model baseline

- **Employee:** synthetic ID, display name, department, role.
- **Device:** internal database ID, generated immutable asset tag, category, brand/model, status, optional unavailable note.
- **Loan:** device, borrower employee, issuing IT/Admin employee, checkout timestamp, optional return timestamp, return-processing IT/Admin employee, and returned/unreturned state.

The generated asset tag is a display identifier; loan history should reference the stable internal device ID.

## State rules

```text
available --loan flow--> loaned
loaned --return flow, available--> available
loaned --return flow, unavailable--> unavailable
available <---- manual status change ----> unavailable
```

Manual status changes cannot set or clear `loaned`. A device has at most one active loan. A borrower may hold multiple devices. Returned loans remain stored; there are no due dates.

## Local data and future hosting

The initial deployment target is local. Store the SQLite file with the API app and keep it out of Git. If hosting is introduced later, review durable storage, multi-instance behavior, and whether authentication is needed before changing architecture. Until then, use synthetic data only.
