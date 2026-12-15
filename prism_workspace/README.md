# Prism Workspace

Prism Workspace is a responsive application launcher and visual workspace for the Odoo 18 backend. It provides fast application search, recent-app access, profile actions, and light, dark, or system-aware appearance modes.

## Features

- Responsive launcher for desktop, tablet, and mobile screens
- Application search with `Ctrl/Cmd + K`
- Per-user recent application list stored locally in the browser
- Light, dark, and system-aware themes
- Odoo user-menu integration for profile and account actions
- Accessible controls, keyboard navigation, and reduced-motion support
- No external services, analytics, tracking, or runtime downloads

## Compatibility

- Odoo 18.0 Community
- Odoo 18.0 Enterprise
- PostgreSQL databases supported by Odoo 18
- Modern versions of Chrome, Edge, Firefox, and Safari

The module depends only on Odoo's standard `web` module. It does not depend on optional business applications or database-specific XML IDs.

Third-party backend themes can override the same global Odoo styles. Test theme combinations in a staging database before production deployment.

## Installation

1. Copy the `prism_workspace` directory into an Odoo addons path.
2. Restart Odoo.
3. Update the Apps list.
4. Search for **Prism Workspace** and install it.
5. Refresh the browser after installation so the new asset bundle is loaded.

Command-line installation:

```bash
./odoo-bin -d YOUR_DATABASE -i prism_workspace --stop-after-init
```

## Upgrade

```bash
./odoo-bin -d YOUR_DATABASE -u prism_workspace --stop-after-init
```

Restart the Odoo service and clear stale browser assets after upgrading.

## Security and privacy

Prism Workspace is a frontend-only module. It creates no models, controllers, public routes, cron jobs, or elevated server operations, so it requires no `ir.model.access.csv` or record rules.

Theme preference and the IDs of recently opened applications are stored in browser `localStorage`, scoped by the current Odoo user ID. No customer or usage data is transmitted outside the Odoo instance.

See [SECURITY.md](SECURITY.md) for the vulnerability reporting policy.

## License

Licensed under LGPL-3.0-or-later. See [LICENSE](LICENSE).

