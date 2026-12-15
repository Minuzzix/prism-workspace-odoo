{
    "name": "Prism Workspace",
    "summary": "A modern, responsive application launcher and visual workspace for Odoo",
    "description": """
Prism Workspace provides a responsive application launcher, recent-app access,
and light, dark, and system-aware appearance modes for the Odoo 18 backend.
""",
    "version": "18.0.1.0.2",
    "category": "Productivity",
    "author": "Minus",
    "maintainer": "Minus",
    "license": "LGPL-3",
    "depends": ["web"],
    "data": [
        "views/ir_module_views.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "prism_workspace/static/src/js/navbar_patch.js",
            "prism_workspace/static/src/js/prism_workspace.js",
            "prism_workspace/static/src/xml/navbar_patch.xml",
            "prism_workspace/static/src/xml/prism_workspace.xml",
            "prism_workspace/static/src/scss/prism_workspace.scss",
            "prism_workspace/static/src/scss/backend_theme.scss",
            "prism_workspace/static/src/scss/module_description.scss",
        ],
    },
    "images": [
        "static/description/launcher_light_screenshot.png",
        "static/description/launcher_dark.png",
        "static/description/launcher_mobile_iphone.png",
        "static/description/cover.png",
    ],
    "application": True,
    "installable": True,
    "auto_install": False,
}
