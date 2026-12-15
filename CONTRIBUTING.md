# Contributing

## Development target

Changes must remain compatible with Odoo 18.0 and must not introduce dependencies outside the manifest without documenting them.

## Quality checks

Before submitting a change:

1. Install the module on a fresh Odoo 18 database.
2. Upgrade it on an existing Odoo 18 database.
3. Test light, dark, and system modes.
4. Check desktop, tablet, and mobile layouts.
5. Test with a normal internal user as well as an administrator.
6. Confirm that no external requests, analytics, or hidden data collection were added.
7. Validate XML and ensure the asset bundle compiles without SCSS or JavaScript errors.

## Versioning

Use Odoo's five-part version format: `18.0.major.minor.patch`. Increase the module version for every published release.

