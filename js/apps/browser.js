/* ==========================================================================
   Browser: a tabbed web view with address bar, search fallback, history and
   an "open in a real tab" escape hatch for sites that refuse to be framed.
   ========================================================================== */

import { el } from "../core/dom.js";
import { t } from "../core/i18n.js";
import { TabbedView } from "../core/tabbed.js";

const QUICK_LINKS = [
    { label: "Wikipedia", url: "https://en.wikipedia.org" },
    { label: "Bing", url: "https://www.bing.com" },
    { label: "DuckDuckGo", url: "https://duckduckgo.com" },
    { label: "GitHub", url: "https://github.com" }
];

function resolve(text) {
    let url;

    if (/^https?:\/\//i.test(text)) url = text;
    else if (/^[^\s]+\.[a-z]{2,}([/?#].*)?$/i.test(text)) url = "https://" + text;
    else url = "https://www.bing.com/search?q=" + encodeURIComponent(text);

    let title = text;

    try {
        title = new URL(url).hostname.replace(/^www\./, "");
    } catch (error) {
        /* keep the typed text */
    }

    return { url, shown: url, title };
}

function createHome({ navigate }) {
    const home = el("div", { class: "tab-home" });

    const input = el("input", {
        type: "text",
        placeholder: t("searchOrUrl"),
        spellcheck: "false",
        autocomplete: "off",
        "data-ime": "off",
        "aria-label": t("searchOrUrl")
    });

    const form = el(
        "form",
        { class: "home-search" },
        input,
        el("button", { class: "home-go", type: "submit", text: t("go") })
    );

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (input.value.trim()) navigate(input.value.trim());
    });

    const links = el("div", { class: "home-links" });

    for (const link of QUICK_LINKS) {
        links.append(
            el("button", {
                type: "button",
                text: link.label,
                onclick: () => navigate(link.url)
            })
        );
    }

    home.append(
        el("div", { class: "home-glyph", text: "🌐" }),
        el("div", { class: "home-title", text: t("welcome") }),
        form,
        links,
        el("p", { class: "home-note", text: t("browserNote") }),
        el("p", { class: "home-msg", role: "status", "aria-live": "polite" })
    );

    return home;
}

export function createBrowserApp() {
    return {
        id: "browser",
        nameKey: "browser",
        icon: "🌐",
        desktop: true,
        size: { width: 1120, height: 720 },
        minSize: { width: 640, height: 420 },
        mount({ body }) {
            const tabbed = new TabbedView({
                body,
                cfg: {
                    placeholder: t("searchOrUrl"),
                    showSwitch: false,
                    resolve,
                    createHome
                }
            });

            return {
                tabbed,
                refreshLabels: () => tabbed.updateLabels()
            };
        },
        onOpen(api, opts) {
            if (api && opts && opts.url) {
                api.tabbed.navigate(api.tabbed.current, opts.url);
            }
        },
        onLanguageChange(api) {
            if (api && api.tabbed) api.tabbed.updateLabels();
        }
    };
}
