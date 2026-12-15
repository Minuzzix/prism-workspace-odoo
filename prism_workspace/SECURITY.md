# Security Policy

## Supported version

Security fixes are provided for the latest `18.0.x` release of Prism Workspace.

## Security scope

Prism Workspace is a backend frontend-only module:

- It defines no Odoo models or database tables.
- It adds no controllers, RPC endpoints, public routes, or cron jobs.
- It does not call `sudo()`, execute SQL, or bypass Odoo access controls.
- It does not load executable code or assets from external services.
- It does not collect analytics or transmit customer data.
- It uses Odoo's existing menu, company, user, and user-menu services under the permissions of the signed-in user.

Because no new model is introduced, an `ir.model.access.csv` file and record rules are intentionally not required. Existing Odoo permissions remain authoritative.

## Browser storage

The module stores only the selected theme mode and recent Odoo application IDs in browser `localStorage`. Keys are scoped by the current Odoo user ID. Logging out does not transmit this data.

## Reporting a vulnerability

Do not disclose a suspected vulnerability in a public issue. Contact the maintainer privately through the support channel shown on the Odoo Apps purchase/download page and include:

- the affected module version;
- the Odoo 18 edition and build;
- reproduction steps;
- impact and any proof of concept;
- suggested remediation, if available.

Reports will be acknowledged and assessed before coordinated disclosure.

