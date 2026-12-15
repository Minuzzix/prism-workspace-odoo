# Prism Workspace for Odoo 18

This repository contains the Odoo 18 edition of **Prism Workspace**.

The installable addon is located in [`prism_workspace/`](prism_workspace/). Installation, compatibility, privacy, and upgrade instructions are documented in the [module README](prism_workspace/README.md).

## Repository layout

```text
prism_workspace_appstore/
├── prism_workspace/          # Installable Odoo addon
│   ├── static/description/   # Odoo Apps Store page and artwork
│   ├── static/src/           # OWL, XML, and SCSS assets
│   ├── views/                # Odoo view extension
│   ├── doc/                  # Odoo Apps documentation
│   ├── __manifest__.py
│   ├── README.md
│   ├── SECURITY.md
│   └── LICENSE
├── CONTRIBUTING.md
└── README.md
```

## Odoo Apps Store

The module includes the required manifest, PNG icon, cover image, English HTML description, documentation, changelog, license, and security policy. The addon can be installed by copying the single `prism_workspace` directory into any Odoo 18 addons path.

## License

LGPL-3.0-or-later.

