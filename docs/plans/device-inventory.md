# Device Inventory MVP implementation plan

**Status:** Draft for team review. This plan proposes a four-week delivery sequence and work allocation for four developers. The product scope and technology baseline are documented in `docs/scope.md` and `docs/architecture.md`; this draft does not authorize feature work until the team approves it.

## Objective and outcome

Deliver a locally runnable MVP that lets the IT team browse synthetic inventory, record loans and returns, maintain basic device details, and retain loan records. At the end of week four, the team can demonstrate a complete loan-and-return flow against a local SQLite database and show automated validation evidence.

## Scope

Included behavior follows `docs/scope.md`: synthetic seed data, device browsing and maintenance, loan creation, return processing, manual available/unavailable changes, timestamped loan records, and local persistence. The MVP has no sign-in, authorization, external integrations, due dates, employee maintenance, device deletion, cloud hosting, AI product behavior, or dedicated loan-history screen unless separately approved.

## Repository findings

- This plan remains a draft for team review; the repository has no separate approved implementation-plan template.
- `apps/web/` now contains the Vike/React/Tailwind interface for inventory maintenance and loan/return flows, plus REST adapters using native `fetch` and TanStack Query. The adapter routes and payloads still need to match the API implementation.
- `apps/api/package.json` remains a placeholder. There is no Hono runtime, request validation, database schema, migrations, seed data, API test suite, or CI workflow.
- The root Bun workspace and lockfile exist. The web package has development and build scripts; there are no root scripts for lint, formatting, tests, or end-to-end checks yet.
- There is no shared contracts package. API validation belongs in `apps/api` with Zod.

## Suggested four-person allocation

These are suggested workstream owners, not fixed role requirements. Each person should review and integrate work from the others; the team should agree on API shapes and schema details before dependent work begins.

| Owner | Primary responsibility | Supporting responsibility |
|---|---|---|
| Developer 1 | Bun workspace, scripts, CI, local run and integration support | Coordinate cross-app integration and release checklist |
| Developer 2 | SQLite schema, Drizzle migrations, deterministic seed data | API data access and persistence review |
| Developer 3 | Web shell, device inventory and maintenance flows | Accessibility and responsive behavior |
| Developer 4 | Hono API, Zod validation, loan/return business rules | API tests and browser-flow support |

## Weekly sequence and deliverables

### Week 1 — Runnable foundation and interface/API agreements

- **Developer 1:** add the approved Bun workspace tooling and scripts for the agreed stack; establish local web/API start commands and shared formatting, lint, type-check, and build conventions.
- **Developer 2:** propose the Drizzle schema and migration approach for Employee, Device, and Loan; define deterministic synthetic seed generation that meets the approved counts and status distribution.
- **Developer 3:** scaffold Vike/React/Tailwind and create the navigation/page shell and initial device-list layout using clearly temporary presentation data only.
- **Developer 4:** scaffold Hono, establish the API error/validation conventions, and draft route and payload shapes for device listing/maintenance, active loans, loan creation, and return.
- **Team checkpoint:** agree the schema, migration ownership, API request/response shapes, and error semantics. Any schema or rule change goes through the required team review. Keep the history screen out of the commitment unless scope is approved.

**Week 1 exit evidence:** both apps start locally; scripts exist and are documented; schema and API proposals are reviewed; no feature is presented as complete based on temporary UI data.

### Week 2 — Persistence and core API behavior

- **Developer 1:** finish local configuration, ignore the SQLite database file, and wire CI to the scripts that now exist.
- **Developer 2:** implement reviewed schema/migrations and seed 50 synthetic employees plus 50 devices, including 35 available, 10 loaned with one active loan each, and 5 unavailable with notes.
- **Developer 4:** implement and test API read/write flows for device listing and maintenance, loan creation, active-loan retrieval, and returns. Enforce the approved status transitions and operator/borrower rules at the API boundary.
- **Developer 3:** connect the inventory list to the API and implement the add/edit-device and available/unavailable maintenance UI, including generated read-only tags.

**Week 2 exit evidence:** a fresh local database migrates and seeds repeatably; API tests cover valid and rejected state transitions; device browsing and maintenance use live API data.

### Week 3 — End-to-end loan and return flows

- **Developer 1:** integrate the documented local setup and CI workflow; help resolve cross-app and environment issues.
- **Developer 2:** verify seed integrity and persistence behavior, and support fixes to data constraints and query paths found during integration.
- **Developer 4:** complete loan/return API behavior and tests, including checkout/return timestamps, operator recording, optional unavailable note, and prevention of multiple active loans for one device.
- **Developer 3:** implement borrower/operator selection and the loan and return screens/forms; connect loading, validation, success, and error states to the API.
- **Team checkpoint:** run the full browser journey manually in local development and resolve API/UI contract mismatches.

**Week 3 exit evidence:** an available device can be loaned to any seeded employee by a seeded IT/Admin operator, then returned by an IT/Admin operator as available or unavailable; persisted records remain after app restart.

### Week 4 — Automated journey, hardening, and demonstration

- **Developer 1:** finish pull-request CI for lint, formatting, type-check, tests, and build; document clean local setup and demo steps.
- **Developer 2:** review migration/seed repeatability and verify the database starts in the specified state without real data.
- **Developer 3:** address usability and accessibility defects in agreed flows; verify the UI does not expose manual controls that can set or clear `loaned`.
- **Developer 4:** finalize API edge-case coverage and support the Playwright loan-and-return journey.
- **All developers:** fix release-blocking defects, review acceptance evidence, and deliver a local demo. Do not add hosting or a dedicated history screen as unreviewed scope.

**Week 4 exit evidence:** CI is green on the pull request; one Playwright test completes a loan and return; the team demonstrates device browse, maintenance, loan, and return against local SQLite; known limitations are recorded.

## Dependencies and integration points

1. The stack/tooling scaffold enables all runnable work; UI shell and schema/API design can proceed in parallel during week one.
2. Developer 2 and Developer 4 must agree on schema and API payloads before persistence-backed endpoints and UI integration. Publish the agreed shapes in the API implementation and keep validation in the API; do not add a shared contracts package.
3. The device list and maintenance UI depend on the device API. Loan/return UI depends on the reviewed loan and return payloads and seeded operator/borrower lists.
4. Playwright depends on a stable local startup path, deterministic seed data, and an integrated end-to-end flow. Add the workflow when its scripts and app scaffold are available.

## Proposed acceptance criteria

1. A clean local setup can start the web and API apps and create/use the local SQLite database.
2. Seeding produces exactly 50 synthetic employees and 50 synthetic devices with the departments, roles, categories, counts, statuses, notes, and tags specified in `docs/scope.md`; ten loaned devices each have exactly one active synthetic loan.
3. The device list displays inventory from the API. Devices can be added and their category and brand/model edited; asset tags are generated in `DEV-0001` sequence and cannot be edited. Devices cannot be deleted.
4. Only an `available` device can be loaned. A borrower can have multiple active loans, while a device cannot have more than one. Any seeded employee may be a borrower; only seeded IT/Admin employees are offered as loan operators.
5. Loan creation records the borrower, issuing operator, and checkout timestamp, then makes the device `loaned`.
6. Return records the return timestamp and processing operator and sets the device to `available` or `unavailable`; an optional note may explain an unavailable return.
7. Manual status changes allow only `available` ↔ `unavailable`; they cannot set or clear `loaned`. Loaning and returning use their dedicated flows.
8. Returned loan records persist and are not deleted. A history screen is not required by this acceptance baseline.
9. Unit/API tests cover validation, persistence, and state rules. A Playwright test completes one loan-and-return journey. CI runs lint, formatting, type-check, tests, and build.
10. All records are synthetic and local; the SQLite database file is excluded from version control.

## Contracts and data

The data entities and state baseline are defined in `docs/architecture.md`. The team still needs to agree API route names, request/response fields, and error representation during week one; these are implementation details, not established decisions. API request validation remains in `apps/api` using Zod. Device loan history must reference the stable internal device ID, not the display asset tag. Migrations and any schema changes require team review before implementation under `AGENTS.md`.

## Risks and mitigations

- **Scaffold consumes more than one week:** timebox setup to week one and keep one owner responsible for scripts and local startup; surface blocked dependencies at the week-one checkpoint.
- **API/UI contract drift:** have API and web owners review payloads together before persistence-backed UI work; integrate against the real API by week two.
- **Loan/status race or invalid transition:** enforce invariants in the API/data operation and cover rejected cases with API tests; UI disabling alone is insufficient.
- **Seed ambiguity or non-repeatability:** define seed IDs and ordering deterministically and verify both counts and relationships from a fresh database.
- **Scope overrun:** defer dedicated history UI, hosting, authentication, employee editing, and other exclusions unless the team explicitly reviews a scope change.
- **Local SQLite portability or persistence assumptions:** document the local database location and reset/seed procedure; revisit durable storage and access assumptions before any future hosting decision.

## Validation

Once the runnable scaffold and scripts exist, run the repository-planned checks: `bun run lint`, `bun run format:check`, `bun run typecheck`, `bun run test`, `bun run test:e2e`, and `bun run build`. Confirm the GitHub Actions pull-request workflow runs the corresponding checks. These commands are currently planned only; no validation is claimed as passing in this draft.

## Facts, assumptions, and open questions

### Facts

- Product goal, users, and data boundary are documented in `docs/product-context.md`.
- Approved feature scope, seed counts, and acceptance baseline are in `docs/scope.md`.
- The selected architecture and entity/state baseline are in `docs/architecture.md`.
- The web interface and API client adapters exist; server-side API, database persistence, and seed data are not implemented, so end-to-end behavior remains incomplete.

### Assumptions for this draft

- The four developers can work concurrently and review each other's integration points.
- One person can own the local tooling/CI work while the other three own data, API, and web workstreams.
- Week four includes stabilization and demonstration rather than new scope.

### Open questions for the team

- Who will fill the suggested developer roles, and how will work be reviewed/merged?
- Which route and payload conventions should the API use, and how will the web app discover borrower/operator options?
- Should unavailable notes be cleared when a device becomes available, and what should happen to an existing note when a device becomes unavailable manually? Confirm behavior against the product intent before encoding it.
- Does the team want a dedicated history screen? It is not included in the approved acceptance baseline and needs explicit scope approval.
- What local reset/demo workflow should the team standardize for the SQLite file and seed data?

## Review gates

Approve this plan before feature implementation begins. Obtain team review before changing product scope, runtime or dependencies, schema/migrations, authentication/security, integrations, or loan/device-status rules. Keep all seed data synthetic. Follow the repository branch and pull-request policy for implementation changes.
