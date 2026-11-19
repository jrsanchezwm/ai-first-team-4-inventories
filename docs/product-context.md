# Product context

## Product

Device Inventory is a small internal tool for a synthetic technology company. It gives the IT team a simple way to see loanable equipment, record who borrowed a device, and process its return.

## Problem

Without a shared inventory view, IT staff can have difficulty knowing which devices are available, who currently has each loaned device, and whether returned equipment can be loaned again.

## Users

- **IT/Admin employees** operate the demo and can be recorded as the employee who issues or processes a return. They can also borrow devices.
- **All other employees**, including IT/Regular employees, can be recorded as borrowers.
- The app has no sign-in. Role and department values are synthetic data labels, not enforced access controls.

## MVP outcome

In four weeks, a team of four will build and demonstrate a verifiable MVP that can list available devices, record a loan to a synthetic employee, process a return, preserve loan history, and maintain basic device details.

The app will run locally at first. The team may revisit hosting later and must then review persistence and access assumptions.

## Data boundary

All employees, devices, loans, and operator records are synthetic. The MVP has no employee-directory or device-management integration and does not use AI inside the product. AI may be used as a development aid.
