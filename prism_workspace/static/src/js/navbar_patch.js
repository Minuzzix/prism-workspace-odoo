/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { NavBar } from "@web/webclient/navbar/navbar";

patch(NavBar.prototype, {
    openPrismWorkspace() {
        this._closeAppMenuSidebar();
        this.env.bus.trigger("PRISM_WORKSPACE:OPEN");
    },
});
