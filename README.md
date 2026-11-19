# Device Inventory

A four-week, four-person learning-lab MVP for tracking a small pool of loanable devices. The application will use synthetic employees and device records only.

## Project status

The team has agreed on the MVP scope and architecture. This repository is at the documentation and structure stage; device-loan functionality has not been implemented.

## Documentation

- [Product context](docs/product-context.md)
- [Scope](docs/scope.md)
- [Architecture](docs/architecture.md)
- [MVP plan](docs/plans/device-inventory.md)
- [Codex repository instructions](AGENTS.md)

## Local development

The approved initial deployment target is local development. Runtime packages and working development commands have not been added yet. The planned commands are `bun run dev:web`, `bun run dev:api`, `bun run lint`, `bun run format:check`, `bun run typecheck`, `bun run test`, `bun run test:e2e`, and `bun run build`.

The repository will use Bun workspaces. Once Bun is available, install dependencies from the root and commit the generated `bun.lock`.

## Data

All seed records must be synthetic. Do not add real employee, device, or contact information. The local SQLite database must remain untracked.
