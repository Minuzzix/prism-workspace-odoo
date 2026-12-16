/** @odoo-module **/

import { registry } from "@web/core/registry";
import { browser } from "@web/core/browser/browser";
import { user } from "@web/core/user";
import { useBus, useService } from "@web/core/utils/hooks";
import { Component, onMounted, onWillUnmount, useRef, useState } from "@odoo/owl";

const INITIAL_BOOT_PATH = window.location.pathname.replace(/\/+$/, "");
const INITIAL_BOOT_HASH = (window.location.hash || "").replace(/^#/, "");
const IS_BARE_ODOO_HOME_BOOT =
    (INITIAL_BOOT_PATH === "/odoo" || INITIAL_BOOT_PATH === "/web") && !INITIAL_BOOT_HASH;

const ACCENTS = [
    ["#f28ca6", "#b75178"],
    ["#9b8cff", "#6654d9"],
    ["#54d5e8", "#198ca8"],
    ["#a783ff", "#7050c8"],
    ["#62d9cf", "#238f8a"],
    ["#ffad86", "#c86254"],
    ["#7ab8ff", "#4179c7"],
    ["#d997ff", "#8d57bd"],
];

export class PrismWorkspace extends Component {
    static template = "prism_workspace.PrismWorkspace";
    static props = {};

    setup() {
        this.menuService = useService("menu");
        this.companyService = useService("company");
        this.user = user;
        this.searchInput = useRef("searchInput");
        this.systemThemeQuery = browser.matchMedia("(prefers-color-scheme: dark)");
        this.state = useState({
            isOpen: false,
            isThemePanelOpen: false,
            isProfileMenuOpen: false,
            query: "",
            recentAppIds: this.loadRecentAppIds(),
            themeMode: this.loadThemeMode(),
        });
        this.isInitialLauncherBoot = false;
        this.boundKeydown = this.onGlobalKeydown.bind(this);
        this.boundSystemThemeChange = this.onSystemThemeChange.bind(this);
        this.systemThemeQuery.addEventListener("change", this.boundSystemThemeChange);
        this.applyTheme();
        onMounted(() => {
            if (IS_BARE_ODOO_HOME_BOOT) {
                // Keep the launcher open and URL on /odoo across Odoo's initial default-action boot.
                this.isInitialLauncherBoot = true;
                this.open();
                this.initialBootGuardTimer = browser.setTimeout(() => {
                    this.isInitialLauncherBoot = false;
                    if (this.state.isOpen) {
                        this.showLauncherRoute();
                    }
                }, 1500);
            }
        });
        useBus(this.env.bus, "PRISM_WORKSPACE:OPEN", this.open);
        useBus(this.env.bus, "ACTION_MANAGER:UPDATE", this.onActionManagerUpdate);
        useBus(this.env.bus, "MENUS:APP-CHANGED", this.recordCurrentApp);
        onWillUnmount(() => {
            browser.clearTimeout(this.initialBootGuardTimer);
            browser.clearTimeout(this.launcherRouteSyncTimer);
            document.removeEventListener("keydown", this.boundKeydown);
            this.systemThemeQuery.removeEventListener("change", this.boundSystemThemeChange);
        });
    }

    get apps() {
        return this.menuService.getApps();
    }

    get filteredApps() {
        const query = this.state.query.trim().toLocaleLowerCase();
        if (!query) {
            return this.apps;
        }
        return this.apps.filter((app) => app.name.toLocaleLowerCase().includes(query));
    }

    get recentApps() {
        const appsById = new Map(this.apps.map((app) => [String(app.id), app]));
        const recent = this.state.recentAppIds.map((id) => appsById.get(String(id))).filter(Boolean);
        const remaining = this.apps.filter((app) => !recent.some((item) => item.id === app.id));
        return [...recent, ...remaining].slice(0, 6);
    }

    get greeting() {
        const hour = new Date().getHours();
        if (hour < 12) {
            return "Good morning";
        }
        if (hour < 18) {
            return "Good afternoon";
        }
        return "Good evening";
    }

    get firstName() {
        return (this.user.name || "there").trim().split(/\s+/)[0];
    }

    get companyName() {
        return this.companyService.currentCompany?.name || "Workspace";
    }

    get formattedDate() {
        return new Intl.DateTimeFormat(undefined, {
            weekday: "long",
            month: "long",
            day: "numeric",
        }).format(new Date());
    }

    get formattedTime() {
        return new Intl.DateTimeFormat(undefined, {
            hour: "numeric",
            minute: "2-digit",
        }).format(new Date());
    }

    get avatarUrl() {
        return `/web/image?model=res.users&field=avatar_128&id=${this.user.userId}`;
    }

    get companyLogoUrl() {
        const companyId = this.companyService.currentCompany?.id;
        return companyId ? `/web/image/res.company/${companyId}/logo_128` : "/web/static/img/logo2.png";
    }

    get userMenuElements() {
        return registry
            .category("user_menuitems")
            .getAll()
            .map((itemFactory) => itemFactory(this.env))
            .filter((item) => (item.show ? item.show() : true))
            .sort((a, b) => (a.sequence || 100) - (b.sequence || 100));
    }

    get recentStorageKey() {
        return `prism_workspace.recent_apps.${this.user.userId}`;
    }

    get themeStorageKey() {
        return `prism_workspace.theme.${this.user.userId}`;
    }

    loadRecentAppIds() {
        try {
            const stored = JSON.parse(browser.localStorage.getItem(this.recentStorageKey) || "[]");
            return Array.isArray(stored) ? stored.slice(0, 6) : [];
        } catch {
            return [];
        }
    }

    loadThemeMode() {
        const mode = browser.localStorage.getItem(this.themeStorageKey);
        return ["light", "dark", "system"].includes(mode) ? mode : "system";
    }

    applyTheme(mode = this.state.themeMode) {
        const resolvedMode = mode === "system" ? (this.systemThemeQuery.matches ? "dark" : "light") : mode;
        document.documentElement.dataset.prismTheme = resolvedMode;
        document.documentElement.dataset.prismThemeMode = mode;
        document.documentElement.style.colorScheme = resolvedMode;
    }

    setThemeMode(mode) {
        if (!["light", "dark", "system"].includes(mode)) {
            return;
        }
        this.state.themeMode = mode;
        browser.localStorage.setItem(this.themeStorageKey, mode);
        this.applyTheme(mode);
    }

    onSystemThemeChange() {
        if (this.state.themeMode === "system") {
            this.applyTheme("system");
        }
    }

    rememberApp(app) {
        if (!app?.id) {
            return;
        }
        const appId = String(app.id);
        const recentAppIds = [appId, ...this.state.recentAppIds.filter((id) => String(id) !== appId)].slice(0, 6);
        this.state.recentAppIds = recentAppIds;
        browser.localStorage.setItem(this.recentStorageKey, JSON.stringify(recentAppIds));
    }

    recordCurrentApp() {
        this.rememberApp(this.menuService.getCurrentApp());
    }

    onActionManagerUpdate() {
        if (this.isInitialLauncherBoot) {
            if (this.state.isOpen) {
                // Keep the URL on /odoo instead of Odoo's default home action (/odoo/discuss).
                this.showLauncherRoute();
                browser.clearTimeout(this.launcherRouteSyncTimer);
                this.launcherRouteSyncTimer = browser.setTimeout(() => {
                    if (this.state.isOpen) {
                        this.showLauncherRoute();
                    }
                }, 150);
            }
            return;
        }
        this.close(false);
    }

    open() {
        this.recordCurrentApp();
        this.state.isThemePanelOpen = false;
        this.state.isProfileMenuOpen = false;
        this.state.query = "";
        this.state.isOpen = true;
        this.showLauncherRoute();
        document.documentElement.classList.add("o_prism_workspace_open");
        document.addEventListener("keydown", this.boundKeydown);
    }

    close(restoreRoute = true) {
        if (!this.state.isOpen) {
            return;
        }
        this.isInitialLauncherBoot = false;
        browser.clearTimeout(this.initialBootGuardTimer);
        browser.clearTimeout(this.launcherRouteSyncTimer);
        this.state.isOpen = false;
        this.state.isThemePanelOpen = false;
        this.state.isProfileMenuOpen = false;
        document.documentElement.classList.remove("o_prism_workspace_open");
        document.removeEventListener("keydown", this.boundKeydown);
        if (restoreRoute && this.launcherReturnUrl) {
            browser.history.replaceState(browser.history.state, "", this.launcherReturnUrl);
        }
        this.launcherReturnUrl = null;
    }

    showLauncherRoute() {
        const currentPath = browser.location.pathname.replace(/\/+$/, "");
        if (currentPath !== "/odoo" && currentPath !== "/web") {
            this.launcherReturnUrl = browser.location.href;
        }
        const launcherUrl = new URL(browser.location.href);
        launcherUrl.pathname = "/odoo";
        launcherUrl.hash = "";
        browser.history.replaceState(browser.history.state, "", launcherUrl.href);
    }

    onGlobalKeydown(event) {
        if (event.key === "Escape") {
            if (this.state.isThemePanelOpen) {
                this.closeThemeSettings();
            } else {
                this.close();
            }
        } else if ((event.metaKey || event.ctrlKey) && event.key.toLocaleLowerCase() === "k") {
            event.preventDefault();
            this.focusSearch();
        }
    }

    focusSearch() {
        this.state.isThemePanelOpen = false;
        this.state.isProfileMenuOpen = false;
        this.searchInput.el?.focus();
    }

    toggleThemeSettings() {
        this.state.isProfileMenuOpen = false;
        this.state.isThemePanelOpen = !this.state.isThemePanelOpen;
    }

    closeThemeSettings() {
        this.state.isThemePanelOpen = false;
    }

    logout() {
        browser.sessionStorage.removeItem("prism_workspace.launcher_seen");
        browser.location.href = "/web/session/logout";
    }

    toggleProfileMenu() {
        this.state.isThemePanelOpen = false;
        this.state.isProfileMenuOpen = !this.state.isProfileMenuOpen;
    }

    selectUserMenuItem(element) {
        this.state.isProfileMenuOpen = false;
        element.callback?.();
    }

    onBackdropClick(event) {
        if (!event.target.closest(".o_prism_profile")) {
            this.state.isProfileMenuOpen = false;
        }
        if (event.target === event.currentTarget) {
            this.close();
        }
    }

    onSearchKeydown(event) {
        if (event.key === "Enter" && this.filteredApps.length) {
            this.openApp(this.filteredApps[0]);
        }
    }

    clearSearch() {
        this.state.query = "";
    }

    goHome() {
        this.clearSearch();
        this.focusSearch();
    }

    async openApp(app) {
        this.rememberApp(app);
        this.close(false);
        await this.menuService.selectMenu(app);
    }

    getAppStyle(index) {
        const [start, end] = ACCENTS[index % ACCENTS.length];
        return `--prism-accent: ${start}; --prism-accent-deep: ${end};`;
    }

    getAppInitial(app) {
        return (app.name || "A").trim().charAt(0).toLocaleUpperCase();
    }
}

registry.category("main_components").add("PrismWorkspace", {
    Component: PrismWorkspace,
});
