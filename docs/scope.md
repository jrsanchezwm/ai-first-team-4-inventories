# MVP scope

## In scope

- Local web app with a separate API app in one Bun workspace repository.
- Browse available devices.
- Create a loan of an available device to any seeded employee.
- Record the IT/Admin employee who issued the loan.
- Return an active loan and record the IT/Admin employee who processed the return.
- On return, set the device to `available` or `unavailable`; allow an optional note for an unavailable device.
- Preserve returned loan records and automatically record checkout and return timestamps. There are no due dates.
- Manually change a device between `available` and `unavailable`. Loaning and returning remain dedicated flows.
- Add devices and edit their category and brand/model. Generate the asset tag automatically and keep it read-only. Do not delete devices.
- Seed only synthetic data.
- Run lint, formatting, type-check, unit/API tests, build, and a Playwright loan-and-return flow in GitHub CI once the runnable app scaffold exists.

## Seed data

### Employees

Seed 50 employees with a synthetic ID, display name, department, and role; do not include email or login fields.

- Departments: IT & Security, Engineering, Quality Assurance, Product, Design/UX, Data & Analytics, Sales, Marketing, People Operations, and Finance & Operations.
- Four IT/Admin employees can be selected as loan operators and can also borrow.
- Two IT/Regular employees can borrow but are not listed as loan operators.
- The remaining 44 Regular employees are distributed as evenly as possible across the nine non-IT departments.
- Any seeded employee can be a borrower. The app has no sign-in, so this classification does not enforce authorization.

### Devices

Seed 50 devices with these categories:

| Category | Count |
|---|---:|
| Laptop | 20 |
| Monitor | 10 |
| Mobile phone | 8 |
| Tablet | 5 |
| Docking station | 4 |
| Headset | 3 |

Use 35 `available`, 10 `loaned`, and 5 `unavailable` devices at startup. Each loaned device has one active synthetic loan. Unavailable seed devices have notes. Generate immutable asset tags in the `DEV-0001` format.

Each device stores its asset tag, category, brand/model, status, and an optional unavailable note.

## Out of scope

- Sign-in, authorization, or restricting access to IT staff.
- Creating or editing employees.
- Real employee, device, or contact data.
- Directory, device-management, or other external integrations.
- Due dates, overdue workflows, or reminders.
- Deleting devices or changing a loaned device's status manually.
- AI features in the product.
- Hosting or production deployment in this MVP.
- Shared contracts package, Zustand, or a more complex multi-package architecture.

## Acceptance baseline

1. A loan can be created only for an `available` device and a seeded employee.
2. A device cannot have two active loans at once; one employee may have several active loans.
3. A return closes the active loan, records its timestamp and operator, and sets the device to `available` or `unavailable`.
4. A user may manually move a non-loaned device between `available` and `unavailable`.
5. Loan history remains available as stored records. A dedicated history screen is not yet approved as a requirement.
6. All demo data is synthetic and seeded locally.
