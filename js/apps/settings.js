/* ==========================================================================
   Settings: appearance, language, typing, system and about.
   ========================================================================== */

import { el, clear, formatBytes } from "../core/dom.js";
import { t, currentLang, setLanguage } from "../core/i18n.js";
import { LANGS } from "../i18n/index.js";
import { store } from "../core/store.js";
import {
    APP_NAME,
    VERSION,
    BUILD,
    REPO_URL,
    SITE_URL,
    AUTHOR,
    AUTHOR_HANDLE,
    BRAND
} from "../core/config.js";
import {
    ACCENTS,
    currentAccent,
    applyAccent
} from "../core/theme.js";
import {
    WALLPAPERS,
    currentWallpaper,
    applyWallpaper,
    setWallpaperFromFile
} from "../core/wallpaper.js";
import { isImeEnabled, setImeEnabled } from "../core/ime.js";
import { toast } from "../core/toast.js";
import { confirmDialog } from "../core/dialogs.js";
import { countFiles, countFolders, approximateSize } from "../core/fs.js";
import { canInstall, promptInstall, serviceWorkerRegistered } from "../core/pwa.js";

export function createSettingsApp() {
    return {
        id: "settings",
        nameKey: "settings",
        icon: "⚙️",
        desktop: true,
        size: { width: 680, height: 680 },
        minSize: { width: 460, height: 420 },
        mount({ win, body }) {
            const scroll = el("div", { class: "settings-scroll" });
            const shell = el("div", { class: "settings-app" }, scroll);
            body.append(shell);

            function section(titleKey, ...children) {
                return el(
                    "section",
                    { class: "settings-section" },
                    el("h3", { text: t(titleKey) }),
                    ...children
                );
            }

            function wallpaperSection() {
                const grid = el("div", { class: "wallpaper-grid" });
                const current = currentWallpaper();

                for (const wallpaper of WALLPAPERS) {
                    const tile = el(
                        "button",
                        {
                            class:
                                "wallpaper-tile" +
                                (current === wallpaper.id ? " is-active" : ""),
                            type: "button",
                            title: t(wallpaper.labelKey),
                            onclick: () => {
                                applyWallpaper(wallpaper.id);
                                render();
                                toast(t("wallpaperSet"), "ok");
                            }
                        },
                        el("img", {
                            src: wallpaper.path,
                            alt: "",
                            loading: "lazy",
                            draggable: false
                        }),
                        el("span", { text: t(wallpaper.labelKey) })
                    );
                    grid.append(tile);
                }

                const input = el("input", {
                    type: "file",
                    accept: "image/*",
                    hidden: true
                });

                const upload = el(
                    "button",
                    {
                        class: "wallpaper-tile wallpaper-upload",
                        type: "button",
                        title: t("uploadWallpaper"),
                        onclick: () => input.click()
                    },
                    el("span", { class: "wallpaper-plus", text: "+" }),
                    el("span", { text: t("uploadWallpaper") })
                );

                input.addEventListener("change", async () => {
                    const file = input.files && input.files[0];
                    input.value = "";
                    if (!file) return;

                    try {
                        await setWallpaperFromFile(file);
                        render();
                        toast(t("wallpaperSet"), "ok");
                    } catch (error) {
                        toast(t("wallpaperFailed"), "error");
                    }
                });

                grid.append(upload, input);

                const accents = el("div", { class: "accent-row", style: { marginTop: "16px" } });

                for (const accent of ACCENTS) {
                    const dot = el("button", {
                        class:
                            "accent-dot" +
                            (currentAccent() === accent.id ? " is-active" : ""),
                        type: "button",
                        title: accent.id,
                        "aria-label": accent.id,
                        onclick: () => {
                            applyAccent(accent.id);
                            render();
                        }
                    });
                    dot.style.setProperty("--dot", accent.color);
                    accents.append(dot);
                }

                return section(
                    "appearance",
                    grid,
                    el("p", { class: "panel-title", text: t("accent"), style: { marginTop: "16px" } }),
                    accents
                );
            }

            function languageSection() {
                const list = el("div", { class: "lang-list" });

                for (const [code, info] of Object.entries(LANGS)) {
                    list.append(
                        el(
                            "button",
                            {
                                class:
                                    "lang-btn" +
                                    (code === currentLang ? " is-active" : ""),
                                type: "button",
                                onclick: () => {
                                    setLanguage(code);
                                    toast(t("languageChanged"), "ok");
                                }
                            },
                            el("span", { text: info.name }),
                            code === currentLang
                                ? el("span", { class: "tick", text: "✓" })
                                : null
                        )
                    );
                }

                return section("language", list);
            }

            function typingSection() {
                const toggle = el("button", {
                    class: "switch",
                    type: "button",
                    role: "switch",
                    "aria-checked": isImeEnabled() ? "true" : "false",
                    "aria-label": t("ime")
                });

                toggle.addEventListener("click", () => {
                    const next = !isImeEnabled();
                    setImeEnabled(next);
                    toggle.setAttribute("aria-checked", next ? "true" : "false");
                    toast(next ? t("imeOn") : t("imeOff"), next ? "ok" : "info");
                });

                return section(
                    "typing",
                    el(
                        "div",
                        { class: "settings-row" },
                        el(
                            "div",
                            {},
                            el("b", { text: t("ime") }),
                            el("p", { text: t("imeHint") })
                        ),
                        toggle
                    )
                );
            }

            function systemSection() {
                const files = countFiles();
                const folders = countFolders();
                const bytes = approximateSize();

                const rows = el(
                    "div",
                    { class: "settings-stack" },
                    el(
                        "div",
                        { class: "settings-row" },
                        el("div", {}, el("b", { text: APP_NAME + " " + VERSION }), el("p", { text: t("build") + ": " + BUILD })),
                        el("span", { class: "about-meta", text: navigator.platform || "" })
                    ),
                    el(
                        "div",
                        { class: "settings-row" },
                        el("div", {}, el("b", { text: t("storage") }), el("p", { text: t("storageNote") })),
                        el("span", { class: "about-meta", text: formatBytes(bytes) })
                    ),
                    el(
                        "div",
                        { class: "settings-row" },
                        el("div", {}, el("b", { text: t("filesSaved") }), el("p", { text: t("foldersSaved", { count: folders }) })),
                        el("span", { class: "about-meta", text: String(files) })
                    )
                );

                if (canInstall()) {
                    rows.append(
                        el(
                            "div",
                            { class: "settings-row" },
                            el("div", {}, el("b", { text: t("installApp") }), el("p", { text: t("installHint") })),
                            el("button", {
                                class: "btn btn-primary",
                                type: "button",
                                text: "⬇ " + t("install"),
                                onclick: async () => {
                                    const installed = await promptInstall();
                                    if (installed) toast(t("installed"), "ok");
                                    render();
                                }
                            })
                        )
                    );
                } else if (serviceWorkerRegistered()) {
                    rows.append(
                        el(
                            "div",
                            { class: "settings-row" },
                            el("div", {}, el("b", { text: t("offlineReady") }), el("p", { text: t("offlineHint") })),
                            el("span", { class: "about-meta", text: "✓" })
                        )
                    );
                }

                const reset = el("button", {
                    class: "btn btn-danger",
                    type: "button",
                    text: "🗑 " + t("reset"),
                    onclick: async () => {
                        const yes = await confirmDialog({
                            title: t("reset"),
                            message: t("resetConfirm"),
                            confirmText: t("reset"),
                            danger: true
                        });

                        if (!yes) return;

                        store.clearAll();
                        location.reload();
                    }
                });

                rows.append(
                    el(
                        "div",
                        { class: "settings-row", style: { marginTop: "8px" } },
                        el("div", {}, el("b", { text: t("reset") }), el("p", { text: t("resetHint") })),
                        reset
                    )
                );

                return section("system", rows);
            }

            function aboutSection() {
                const card = el(
                    "div",
                    { class: "about-card" },
                    el("img", {
                        class: "about-logo",
                        src: "assets/img/logo.png",
                        alt: "",
                        draggable: false
                    }),
                    el("h4", { text: APP_NAME }),
                    el("p", { class: "about-meta", text: t("version") + " " + VERSION + " · " + t("build") + " " + BUILD }),
                    el("p", {
                        class: "about-credits",
                        text: t("createdBy") + ": " + AUTHOR + " (" + AUTHOR_HANDLE + ") " + t("with") + " " + BRAND + "."
                    }),
                    el("p", {
                        class: "about-credits",
                        text: t("thanks") + ": @Aarav (" + t("game") + "), @Aryansh (" + t("game") + ")."
                    }),
                    el("p", { class: "about-credits", text: t("madeWith") + " · " + t("license") }),
                    el(
                        "div",
                        { class: "about-links" },
                        el("a", { href: REPO_URL, target: "_blank", rel: "noopener", text: "GitHub" }),
                        el("a", { href: SITE_URL, target: "_blank", rel: "noopener", text: t("liveSite") }),
                        el("a", {
                            href: REPO_URL + "/issues",
                            target: "_blank",
                            rel: "noopener",
                            text: t("reportIssue")
                        })
                    )
                );

                return section("about", card);
            }

            function render() {
                const y = scroll.scrollTop;
                clear(scroll);

                scroll.append(
                    wallpaperSection(),
                    languageSection(),
                    typingSection(),
                    systemSection(),
                    aboutSection()
                );

                scroll.scrollTop = y;
            }

            const onInstall = () => {
                if (!win.hidden) render();
            };

            document.addEventListener("linguaos:install-available", onInstall);
            document.addEventListener("linguaos:wallpaper", onInstall);
            document.addEventListener("linguaos:accent", onInstall);

            render();

            return {
                render,
                refreshLabels: render
            };
        },
        onOpen(api) {
            if (api) api.render();
        },
        onLanguageChange(api) {
            if (api) api.render();
        }
    };
}
