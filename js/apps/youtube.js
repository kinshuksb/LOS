/* ==========================================================================
   YouTube: direct videos and playlists use YouTube's official no-cookie
   embed. Search, channels and the home feed use a public Invidious instance,
   because youtube.com itself cannot be framed.
   ========================================================================== */

import { el } from "../core/dom.js";
import { t } from "../core/i18n.js";
import { store } from "../core/store.js";
import { TabbedView } from "../core/tabbed.js";

const SERVERS = [
    "https://yewtu.be",
    "https://inv.nadeko.net",
    "https://invidious.nerdvpn.de"
];

const EMBED = "https://www.youtube-nocookie.com/embed/";

function serverIndex() {
    const saved = parseInt(store.get("yt-server", "0"), 10);
    return Number.isFinite(saved) ? Math.min(SERVERS.length - 1, Math.max(0, saved)) : 0;
}

function server() {
    return SERVERS[serverIndex()];
}

function nextServer() {
    const next = (serverIndex() + 1) % SERVERS.length;
    store.set("yt-server", String(next));
    return SERVERS[next];
}

function parse(text) {
    const input = String(text || "").trim();
    if (!input) return { kind: "empty" };

    if (/^[\w-]{11}$/.test(input)) return { kind: "video", id: input };

    if (input.startsWith("@")) {
        return { kind: "channel", path: "/" + input.replace(/^\/+/, "") };
    }

    let url;

    try {
        url = new URL(/^https?:\/\//i.test(input) ? input : "https://" + input);
    } catch (error) {
        return { kind: "search", query: input };
    }

    const host = url.hostname.replace(/^www\.|^m\./, "");

    if (!/(^|\.)youtube(-nocookie)?\.com$|^youtu\.be$/.test(host)) {
        /* A real address (our Invidious server, a pasted link) is loaded
           directly; a bare word is a search. */
        if (host.includes(".")) return { kind: "direct", url: url.href };
        return { kind: "search", query: input };
    }

    if (host === "youtu.be") {
        const id = url.pathname.slice(1).split("/")[0];
        if (id) return { kind: "video", id, list: url.searchParams.get("list") || "" };
    }

    const v = url.searchParams.get("v");
    if (v) return { kind: "video", id: v, list: url.searchParams.get("list") || "" };

    const list = url.searchParams.get("list");
    if (url.pathname === "/playlist" && list) return { kind: "playlist", list };

    const match = url.pathname.match(/^\/(shorts|embed|live|v)\/([\w-]{6,})/);
    if (match) return { kind: "video", id: match[2], list: list || "" };

    if (/^\/(@|channel\/|c\/|user\/)/.test(url.pathname)) {
        return { kind: "channel", path: url.pathname };
    }

    if (url.pathname === "/" || url.pathname === "") {
        return { kind: "home" };
    }

    return { kind: "search", query: input };
}

function resolve(text) {
    const parsed = parse(text);

    if (parsed.kind === "empty") {
        return { error: t("invalidAddress") };
    }

    if (parsed.kind === "video") {
        const query = parsed.list
            ? `?rel=0&modestbranding=1&playsinline=1&list=${encodeURIComponent(parsed.list)}`
            : "?rel=0&modestbranding=1&playsinline=1";
        const shownQuery = parsed.list
            ? `?v=${encodeURIComponent(parsed.id)}&list=${encodeURIComponent(parsed.list)}`
            : `?v=${encodeURIComponent(parsed.id)}`;

        return {
            url: EMBED + encodeURIComponent(parsed.id) + query,
            shown: "https://www.youtube.com/watch" + shownQuery,
            title: "YouTube · " + parsed.id
        };
    }

    if (parsed.kind === "playlist") {
        return {
            url: EMBED + "videoseries?list=" + encodeURIComponent(parsed.list),
            shown: "https://www.youtube.com/playlist?list=" + encodeURIComponent(parsed.list),
            title: t("playlist")
        };
    }

    if (parsed.kind === "channel") {
        return {
            url: server() + parsed.path,
            shown: "https://www.youtube.com" + parsed.path,
            title: decodeURIComponent(parsed.path.split("/").filter(Boolean).pop() || "Channel")
        };
    }

    if (parsed.kind === "home") {
        return {
            url: server() + "/",
            shown: "https://www.youtube.com",
            title: "YouTube"
        };
    }

    if (parsed.kind === "direct") {
        let title = "YouTube";

        try {
            title = new URL(parsed.url).hostname.replace(/^www\./, "");
        } catch (error) {
            /* keep the default */
        }

        return { url: parsed.url, shown: parsed.url, title };
    }

    return {
        url: server() + "/search?q=" + encodeURIComponent(parsed.query),
        shown: "https://www.youtube.com/results?search_query=" + encodeURIComponent(parsed.query),
        title: parsed.query.length > 20 ? parsed.query.slice(0, 20) + "…" : parsed.query
    };
}

function createHome({ navigate }) {
    const home = el("div", { class: "tab-home" });

    const input = el("input", {
        type: "text",
        placeholder: t("ytPlaceholder"),
        spellcheck: "false",
        autocomplete: "off",
        "data-ime": "off",
        "aria-label": t("ytPlaceholder")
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

    home.append(
        el("img", {
            class: "home-logo",
            src: "assets/img/youtube.png",
            alt: "",
            draggable: false
        }),
        el("div", { class: "home-title", text: t("watchYoutube") }),
        form,
        el(
            "div",
            { class: "home-links" },
            el("button", {
                type: "button",
                text: t("vatsVerseChannel"),
                onclick: () => navigate("https://www.youtube.com/@VatsVerse")
            }),
            el("button", {
                type: "button",
                text: t("trending"),
                onclick: () => navigate(server() + "/feed/trending")
            }),
            el("button", {
                type: "button",
                text: t("openYouTube"),
                onclick: () => window.open("https://www.youtube.com", "_blank", "noopener")
            })
        ),
        el("p", { class: "home-note", text: t("youtubeNote") }),
        el("p", { class: "home-msg", role: "status", "aria-live": "polite" })
    );

    return home;
}

export function createYouTubeApp() {
    return {
        id: "youtube",
        nameKey: "youtube",
        icon: '<img src="assets/img/youtube.png" alt="" draggable="false">',
        desktop: true,
        size: { width: 1100, height: 720 },
        minSize: { width: 640, height: 420 },
        mount({ body }) {
            const tabbed = new TabbedView({
                body,
                cfg: {
                    placeholder: t("ytPlaceholder"),
                    showSwitch: true,
                    resolve,
                    createHome,
                    switchServer: () => {
                        const next = nextServer();
                        return next;
                    }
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
