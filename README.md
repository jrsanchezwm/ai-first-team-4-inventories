# Device Inventory

A four-week, four-person learning-lab MVP for tracking a small pool of loanable devices. The application will use synthetic employees and device records only.

## Project status

The web app includes device inventory maintenance and dedicated loan and return screens. Its REST adapters call the expected API contract, but the API runtime, database schema, migrations, and synthetic seed data are still outstanding. The complete loan-and-return journey is not yet runnable end to end.

## Documentation

- [Product context](docs/product-context.md)
- [Scope](docs/scope.md)
- [Architecture](docs/architecture.md)
- [MVP plan](docs/plans/device-inventory.md)
- [Codex repository instructions](AGENTS.md)

## Local development

Install the Bun workspace dependencies from the repository root:

```sh
bun install
```

Start the web app from `apps/web`:

```sh
bun run dev
```

The web package also provides `bun run build`. A TypeScript check can be run from `apps/web` with `bun x tsc --noEmit -p tsconfig.json`. The API app, root-level checks, and browser journey scripts are not implemented yet.

## Data

All seed records must be synthetic. Do not add real employee, device, or contact information. When the local SQLite database is added, its files must remain untracked.
