/* ==========================================================================
   Taskbar, start menu, profile popover, clock and the transliteration toggle.
   ========================================================================== */

import { el, clear, clamp } from "./dom.js";
import { t, langInfo, currentLang } from "./i18n.js";
import { APP_NAME, VERSION, REPO_URL } from "./config.js";
import { isImeEnabled, setImeEnabled } from "./ime.js";
import { toast } from "./toast.js";

function iconNode(icon, className) {
    if (typeof icon === "string" && /^\s*</.test(icon)) {
        return el("span", { class: className, html: icon });
    }
    return el("span", { class: className, text: icon || "▣" });
}

export function initTaskbar({ wm, onRestart }) {
    const startBtn = document.getElementById("startBtn");
    const startMenu = document.getElementById("startMenu");
    const startSearch = document.getElementById("startSearch");
    const startGrid = document.getElementById("startGrid");
    const startFoot = document.getElementById("startFoot");
    const profileBtn = document.getElementById("profileBtn");
    const profileCard = document.getElementById("profileCard");
    const imeBtn = document.getElementById("imeBtn");
    const clock = document.getElementById("clock");
    const chips = document.getElementById("taskChips");

    let searchTerm = "";

    /* ---------- Start menu ------------------------------------------------ */

    function renderStart() {
        clear(startGrid);

        const apps = wm
            .getApps()
            .filter((app) => app.hidden !== true)
            .filter((app) => {
                if (!searchTerm) return true;
                const haystack = (
                    t(app.nameKey) +
                    " " +
                    app.nameKey +
                    " " +
                    app.id
                ).toLowerCase();
                return haystack.includes(searchTerm);
            });

        if (!apps.length) {
            startGrid.append(
                el("p", { class: "start-empty", text: t("noResults") })
            );
            return;
        }

        for (const app of apps) {
            startGrid.append(
                el(
                    "button",
                    {
                        class: "start-app",
                        type: "button",
                        dataset: { app: app.id },
                        onclick: () => {
                            closeStart();
                            wm.open(app.id);
                        }
                    },
                    iconNode(app.icon, "start-ico"),
                    el("span", { text: t(app.nameKey) })
                )
            );
        }
    }

    function openStart() {
        closeProfile();
        searchTerm = "";
        if (startSearch) startSearch.value = "";
        renderStart();
        startMenu.hidden = false;
        startBtn.setAttribute("aria-expanded", "true");
        requestAnimationFrame(() => startSearch && startSearch.focus());
    }

    function closeStart() {
        startMenu.hidden = true;
        startBtn.setAttribute("aria-expanded", "false");
    }

    function toggleStart() {
        if (startMenu.hidden) openStart();
        else closeStart();
    }

    startBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleStart();
    });

    startMenu.addEventListener("pointerdown", (event) => event.stopPropagation());

    startSearch.addEventListener("input", () => {
        searchTerm = startSearch.value.trim().toLowerCase();
        renderStart();
    });

    startSearch.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            const first = startGrid.querySelector(".start-app");
            if (first) first.click();
        } else if (event.key === "ArrowDown") {
            event.preventDefault();
            const first = startGrid.querySelector(".start-app");
            if (first) first.focus();
        } else if (event.key === "Escape") {
            event.preventDefault();
            closeStart();
            startBtn.focus();
        }
    });

    startFoot.append(
        el(
            "span",
            {},
            APP_NAME + " " + VERSION,
            el(
                "a",
                {
                    href: REPO_URL,
                    target: "_blank",
                    rel: "noopener",
                    style: { marginLeft: "10px" },
                    text: "GitHub"
                }
            )
        ),
        el(
            "button",
            {
                class: "btn btn-ghost",
                type: "button",
                style: { minHeight: "30px", padding: "4px 10px", fontSize: "12px" },
                text: "⏻ " + t("restart"),
                onclick: () => {
                    closeStart();
                    onRestart();
                }
            }
        )
    );

    /* ---------- Profile popover ------------------------------------------- */

    function renderProfile() {
        clear(profileCard);

        profileCard.append(
            el("img", {
                class: "profile-avatar",
                src: "assets/img/avatar.png",
                alt: "",
                draggable: false
            }),
            el("h3", { text: t("user") }),
            el("p", { class: "profile-id", text: "#User-#$@2" }),
            el("span", { class: "profile-badge", text: t("guest") }),
            el("div", {
                class: "profile-meta",
                text: langInfo().name + " · " + APP_NAME + " " + VERSION
            }),
            el(
                "div",
                { class: "profile-actions" },
                el("button", {
                    class: "btn",
                    type: "button",
                    text: "📁 " + t("openFiles"),
                    onclick: () => {
                        closeProfile();
                        wm.open("files");
                    }
                }),
                el("button", {
                    class: "btn",
                    type: "button",
                    text: "⚙️ " + t("settings"),
                    onclick: () => {
                        closeProfile();
                        wm.open("settings");
                    }
                }),
                el("button", {
                    class: "btn btn-ghost",
                    type: "button",
                    style: { gridColumn: "1 / -1" },
                    text: "⏻ " + t("restart"),
                    onclick: () => {
                        closeProfile();
                        onRestart();
                    }
                })
            )
        );
    }

    function openProfile() {
        closeStart();
        renderProfile();
        profileCard.hidden = false;
        profileBtn.setAttribute("aria-expanded", "true");

        const first = profileCard.querySelector("button");
        if (first) requestAnimationFrame(() => first.focus());
    }

    function closeProfile() {
        profileCard.hidden = true;
        profileBtn.setAttribute("aria-expanded", "false");
    }

    function toggleProfile() {
        if (profileCard.hidden) openProfile();
        else closeProfile();
    }

    profileBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleProfile();
    });

    profileCard.addEventListener("pointerdown", (event) => event.stopPropagation());

    document.addEventListener("pointerdown", (event) => {
        if (!startMenu.hidden && !startMenu.contains(event.target) && !startBtn.contains(event.target)) {
            closeStart();
        }
        if (
            !profileCard.hidden &&
            !profileCard.contains(event.target) &&
            !profileBtn.contains(event.target)
        ) {
            closeProfile();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        if (!startMenu.hidden) {
            closeStart();
            startBtn.focus();
        }
        if (!profileCard.hidden) {
            closeProfile();
            profileBtn.focus();
        }
    });

    /* ---------- Transliteration toggle ------------------------------------ */

    function renderIme() {
        const on = isImeEnabled();
        imeBtn.classList.toggle("is-on", on);
        imeBtn.setAttribute("aria-pressed", on ? "true" : "false");
        imeBtn.title = t("ime") + (on ? " · " + t("on") : " · " + t("off"));
        imeBtn.setAttribute("aria-label", imeBtn.title);
    }

    imeBtn.addEventListener("click", () => {
        const next = !isImeEnabled();
        setImeEnabled(next);
        renderIme();
        toast(next ? t("imeOn") : t("imeOff"), next ? "ok" : "info");
    });

    document.addEventListener("linguaos:ime", renderIme);

    /* ---------- Clock ----------------------------------------------------- */

    function renderClock() {
        const now = new Date();
        const locale = langInfo().voice;

        let time = "";
        let date = "";

        try {
            time = new Intl.DateTimeFormat(locale, {
                hour: "2-digit",
                minute: "2-digit"
            }).format(now);
            date = new Intl.DateTimeFormat(locale, {
                day: "numeric",
                month: "short",
                year: "numeric"
            }).format(now);
        } catch (error) {
            time = now.toLocaleTimeString();
            date = now.toLocaleDateString();
        }

        clear(clock);
        clock.append(
            el("span", { class: "clock-time", text: time }),
            el("span", { class: "clock-date", text: date })
        );
        clock.title = now.toLocaleString();
    }

    renderClock();
    setInterval(renderClock, 1000);

    /* ---------- React to language changes -------------------------------- */

    document.addEventListener("linguaos:lang", () => {
        startSearch.placeholder = t("searchApps");
        startSearch.setAttribute("aria-label", t("searchApps"));
        startBtn.setAttribute("aria-label", t("start"));
        startBtn.title = t("start");
        profileBtn.setAttribute("aria-label", t("profile"));
        profileBtn.title = t("profile");
        chips.setAttribute("aria-label", t("openApps"));
        startMenu.setAttribute("aria-label", t("start"));
        renderStart();
        renderProfile();
        renderIme();
        renderClock();
        if (!startFoot.dataset.done) {
            /* footer was built once; rebuild its labels below */
        }
        const footerText = startFoot.querySelector("span");
        if (footerText) {
            footerText.textContent = APP_NAME + " " + VERSION;
            footerText.append(
                el("a", {
                    href: REPO_URL,
                    target: "_blank",
                    rel: "noopener",
                    style: { marginLeft: "10px" },
                    text: "GitHub"
                })
            );
        }
        const restart = startFoot.querySelector("button");
        if (restart) restart.textContent = "⏻ " + t("restart");
    });

    /* ---------- Initial state -------------------------------------------- */

    renderStart();
    renderProfile();
    renderIme();
    startSearch.placeholder = t("searchApps");
    startSearch.setAttribute("aria-label", t("searchApps"));
    startBtn.setAttribute("aria-label", t("start"));
    startBtn.title = t("start");
    profileBtn.setAttribute("aria-label", t("profile"));
    profileBtn.title = t("profile");
    chips.setAttribute("aria-label", t("openApps"));
    startMenu.setAttribute("aria-label", t("start"));

    return {
        closeStart,
        closeProfile,
        openStart,
        openProfile,
        renderClock
    };
}
