/* ==========================================================================
   Shared tabbed browser shell used by Browser and YouTube.

   Each tab keeps its own history, iframe and home page. The config object
   supplies `resolve(text)`, which turns whatever the user typed into a URL.
   ========================================================================== */

import { el, clear } from "./dom.js";
import { t } from "./i18n.js";
import { toast } from "./toast.js";

export class TabbedView {
    constructor({ body, cfg }) {
        this.body = body;
        this.cfg = cfg;
        this.tabs = [];
        this.current = null;
        this.seq = 0;

        this.build();
        this.newTab(cfg.startUrl || "");
    }

    build() {
        this.tabsList = el("div", { class: "tabs-list" });

        this.newTabBtn = el("button", {
            class: "tabs-new",
            type: "button",
            title: t("newTab"),
            "aria-label": t("newTab"),
            text: "+",
            onclick: () => this.newTab()
        });

        this.url = el("input", {
            class: "tabs-url",
            type: "text",
            spellcheck: "false",
            autocomplete: "off",
            placeholder: this.cfg.placeholder || t("searchOrUrl"),
            "aria-label": t("searchOrUrl"),
            "data-ime": "off"
        });

        const tool = (act, icon, key) =>
            el("button", {
                class: "tabs-tool",
                type: "button",
                "data-act": act,
                title: t(key),
                "aria-label": t(key),
                text: icon
            });

        this.backBtn = tool("back", "‹", "back");
        this.forwardBtn = tool("forward", "›", "forward");
        this.reloadBtn = tool("reload", "⟳", "reload");
        this.homeBtn = tool("home", "⌂", "home");
        this.goBtn = tool("go", "→", "go");
        this.outBtn = tool("out", "↗", "openExternal");
        this.switchBtn = this.cfg.showSwitch ? tool("switch", "⇄", "serverSwitch") : null;

        this.progress = el("div", { class: "tabs-progress", "aria-hidden": "true" });

        this.tabBody = el("div", { class: "tabs-body" }, this.progress);

        const toolbar = el(
            "div",
            { class: "tabs-toolbar" },
            this.backBtn,
            this.forwardBtn,
            this.reloadBtn,
            this.homeBtn,
            this.url,
            this.goBtn,
            this.switchBtn,
            this.outBtn
        );

        this.root = el(
            "div",
            { class: "tabs-app" },
            el(
                "div",
                { class: "tabs-bar" },
                this.tabsList,
                this.newTabBtn
            ),
            toolbar,
            this.tabBody
        );

        this.body.append(this.root);

        this.backBtn.addEventListener("click", () => this.back());
        this.forwardBtn.addEventListener("click", () => this.forward());
        this.reloadBtn.addEventListener("click", () => this.reload());
        this.homeBtn.addEventListener("click", () => this.goHome());
        this.goBtn.addEventListener("click", () => this.navigateCurrent());
        this.outBtn.addEventListener("click", () => this.openExternal());
        if (this.switchBtn) {
            this.switchBtn.addEventListener("click", () => this.switchServer());
        }

        this.url.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                this.navigateCurrent();
            }
        });

        this.url.addEventListener("focus", () => this.url.select());
    }

    makeHome(tab) {
        if (tab.home) tab.home.remove();

        const home = this.cfg.createHome({
            navigate: (text) => this.navigate(tab, text),
            tab
        });

        home.classList.add("tab-home");
        home.hidden = true;

        tab.home = home;
        tab.msg = home.querySelector(".home-msg") || null;

        this.tabBody.append(home);
        return home;
    }

    newTab(startUrl = "") {
        const tab = {
            id: ++this.seq,
            src: "",
            shown: "",
            title: "",
            frame: null,
            home: null,
            msg: null,
            history: [],
            index: -1,
            timer: 0
        };

        tab.el = el("div", { class: "tab-item", role: "tab", tabindex: "0" });
        tab.label = el("span", { class: "tab-label", text: t("newTab") });
        tab.close = el("button", {
            class: "tab-x",
            type: "button",
            title: t("closeTab"),
            "aria-label": t("closeTab"),
            text: "✕"
        });

        tab.el.append(tab.label, tab.close);

        tab.el.addEventListener("click", () => this.select(tab));
        tab.el.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                this.select(tab);
            }
        });
        tab.close.addEventListener("click", (event) => {
            event.stopPropagation();
            this.closeTab(tab);
        });

        this.tabsList.append(tab.el);
        this.makeHome(tab);
        this.tabs.push(tab);
        this.select(tab);

        if (startUrl) this.navigate(tab, startUrl);
        else requestAnimationFrame(() => {
            const input = tab.home && tab.home.querySelector("input");
            if (input) input.focus();
        });

        return tab;
    }

    select(tab) {
        if (!tab) return;

        this.current = tab;

        for (const item of this.tabs) {
            const on = item === tab;
            item.el.classList.toggle("is-active", on);
            item.el.setAttribute("aria-selected", on ? "true" : "false");

            if (item.home) item.home.hidden = !(on && !item.src);
            if (item.frame) item.frame.hidden = !(on && item.src);
        }

        this.url.value = tab.shown || "";
        this.syncNav();
    }

    closeTab(tab) {
        const index = this.tabs.indexOf(tab);
        if (index === -1) return;

        clearTimeout(tab.timer);
        tab.el.remove();
        if (tab.home) tab.home.remove();
        if (tab.frame) tab.frame.remove();

        this.tabs.splice(index, 1);

        if (!this.tabs.length) {
            this.newTab();
            return;
        }

        if (this.current === tab) {
            this.select(this.tabs[Math.max(0, index - 1)]);
        }
    }

    navigateCurrent() {
        if (!this.current) return;
        const text = this.url.value.trim();
        if (text) this.navigate(this.current, text);
    }

    navigate(tab, text, { push = true, replace = false } = {}) {
        if (!tab || !text || !String(text).trim()) return;

        const result = this.cfg.resolve(String(text).trim());

        if (!result || result.error) {
            const message = (result && result.error) || t("invalidAddress");
            if (tab.msg) tab.msg.textContent = message;
            toast(message, "error");
            return;
        }

        const entry = {
            url: result.url,
            shown: result.shown || result.url,
            title: result.title || result.shown || text
        };

        if (push) {
            tab.history = tab.history.slice(0, tab.index + 1);
            tab.history.push(entry);
            tab.index = tab.history.length - 1;
        } else if (replace && tab.index >= 0) {
            tab.history[tab.index] = entry;
        }

        this.loadEntry(tab, entry);
    }

    loadEntry(tab, entry) {
        tab.src = entry.url;
        tab.shown = entry.shown;
        tab.title = entry.title;

        if (!tab.frame) {
            tab.frame = el("iframe", {
                class: "tab-frame",
                title: entry.title,
                loading: "lazy",
                allow:
                    "autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write",
                allowfullscreen: "",
                referrerpolicy: "no-referrer",
                sandbox:
                    "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads"
            });

            tab.frame.addEventListener("load", () => this.stopProgress(tab));
            this.tabBody.append(tab.frame);
        }

        tab.frame.title = entry.title;
        tab.frame.hidden = false;
        tab.frame.src = entry.url;

        tab.label.textContent = entry.title || t("newTab");
        tab.label.title = entry.shown;

        this.startProgress(tab);
        this.select(tab);
    }

    back() {
        const tab = this.current;
        if (!tab || tab.index <= 0) return;
        tab.index -= 1;
        this.loadEntry(tab, tab.history[tab.index]);
    }

    forward() {
        const tab = this.current;
        if (!tab || tab.index >= tab.history.length - 1) return;
        tab.index += 1;
        this.loadEntry(tab, tab.history[tab.index]);
    }

    reload() {
        const tab = this.current;
        if (!tab) return;

        if (!tab.src) {
            this.makeHome(tab);
            this.select(tab);
            return;
        }

        if (tab.frame) {
            tab.frame.src = "about:blank";
            this.startProgress(tab);
            setTimeout(() => {
                if (tab.frame) tab.frame.src = tab.src;
            }, 40);
        }
    }

    goHome() {
        const tab = this.current;
        if (!tab) return;

        clearTimeout(tab.timer);
        tab.src = "";
        tab.shown = "";
        tab.title = "";
        tab.history = [];
        tab.index = -1;

        if (tab.frame) {
            tab.frame.src = "about:blank";
            tab.frame.hidden = true;
        }

        this.makeHome(tab);
        tab.label.textContent = t("newTab");
        tab.label.title = "";
        this.url.value = "";
        this.stopProgress(tab);
        this.select(tab);

        const input = tab.home.querySelector("input");
        if (input) requestAnimationFrame(() => input.focus());
    }

    openExternal() {
        const tab = this.current;
        if (!tab || !tab.shown) return;
        window.open(tab.shown, "_blank", "noopener");
    }

    switchServer() {
        const tab = this.current;
        if (!this.cfg.switchServer) return;

        this.cfg.switchServer();

        if (tab && tab.shown) {
            this.navigate(tab, tab.shown, { push: false, replace: true });
        } else {
            toast(t("serverSwitch"), "info");
        }
    }

    startProgress(tab) {
        clearTimeout(tab.timer);
        this.progress.classList.add("is-on");
        tab.timer = setTimeout(() => this.stopProgress(tab), 12000);
    }

    stopProgress(tab) {
        if (tab) clearTimeout(tab.timer);
        this.progress.classList.remove("is-on");
    }

    syncNav() {
        const tab = this.current;
        this.backBtn.disabled = !tab || tab.index <= 0;
        this.forwardBtn.disabled = !tab || tab.index >= tab.history.length - 1;
        this.outBtn.disabled = !tab || !tab.shown;
    }

    updateLabels() {
        this.newTabBtn.title = t("newTab");
        this.newTabBtn.setAttribute("aria-label", t("newTab"));
        this.url.placeholder = this.cfg.placeholder || t("searchOrUrl");
        this.url.setAttribute("aria-label", t("searchOrUrl"));

        const labels = {
            back: this.backBtn,
            forward: this.forwardBtn,
            reload: this.reloadBtn,
            home: this.homeBtn,
            go: this.goBtn,
            out: this.outBtn
        };

        for (const [key, button] of Object.entries(labels)) {
            button.title = t(key === "out" ? "openExternal" : key);
            button.setAttribute("aria-label", button.title);
        }

        if (this.switchBtn) {
            this.switchBtn.title = t("serverSwitch");
            this.switchBtn.setAttribute("aria-label", t("serverSwitch"));
        }

        for (const tab of this.tabs) {
            tab.close.title = t("closeTab");
            tab.close.setAttribute("aria-label", t("closeTab"));

            if (!tab.src) {
                this.makeHome(tab);
                tab.label.textContent = t("newTab");
                this.select(this.current);
            }
        }

        this.syncNav();
    }
}
