Prism Workspace
===============

Prism Workspace is a responsive application launcher and visual workspace for
the Odoo 18 backend. It modernizes the web-client shell while preserving Odoo's
business logic, records, permissions, and standard workflows.

Key capabilities
----------------

* Responsive application launcher for desktop, tablet, and mobile screens.
* Fast application search with ``Ctrl/Cmd + K``.
* Recent applications stored locally for each signed-in user.
* Light, Dark, and System appearance modes.
* Integrated profile and account actions using Odoo's existing user menu.
* Consistent styling for common backend views, controls, menus, and dialogs.
* No external analytics, tracking, or runtime services.

Installation
------------

1. Copy the ``prism_workspace`` directory into an Odoo addons path.
2. Restart the Odoo service.
3. Open **Apps** and update the Apps list.
4. Search for **Prism Workspace** and select **Install**.
5. Refresh the browser to load the updated asset bundle.

Usage
-----

Open the application workspace from the grid button in the Odoo navigation
bar. Search for an application, select an application card, or choose a recent
application from the right-hand panel. The launcher can be closed with the
Close action or the ``Esc`` key.

Use the Theme action to select Light, Dark, or System mode. The selected mode is
saved in the current browser and applied to the launcher and backend workspace.

Compatibility
-------------

* Odoo 18.0 Community
* Odoo 18.0 Enterprise
* Modern Chrome, Edge, Firefox, and Safari releases

The module depends only on Odoo's standard ``web`` module. Third-party backend
themes may target the same global CSS hooks; test theme combinations in a
staging database before production deployment.

Security and privacy
--------------------

Prism Workspace is frontend-only. It creates no business models, controllers,
public routes, scheduled jobs, elevated operations, access-control entries, or
record rules. It uses the permissions already assigned to the signed-in Odoo
user.

Theme preference and recent application identifiers are stored in browser
``localStorage``. No customer or usage data is sent outside the Odoo instance.

Troubleshooting
---------------

If the previous interface remains visible after installation or upgrade,
restart Odoo, update the module, and perform a hard browser refresh to clear
stale asset bundles.

For visual conflicts, temporarily disable other backend themes and verify the
behavior again in a staging database.

License
-------

Prism Workspace is licensed under LGPL-3.0-or-later.
