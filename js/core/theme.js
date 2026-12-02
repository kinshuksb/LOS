/* ==========================================================================
   Accent themes. The colours themselves live in css/tokens.css.
   ========================================================================== */

import { store } from "./store.js";

export const ACCENTS = [
    { id: "cyan", color: "#20d9ff" },
    { id: "violet", color: "#a78bfa" },
    { id: "emerald", color: "#34d399" },
    { id: "amber", color: "#fbbf24" },
    { id: "rose", color: "#fb7185" }
];

export function initTheme() {
    applyAccent(store.get("accent", "cyan"), { persist: false });
}

export function applyAccent(id, { persist = true } = {}) {
    const known = ACCENTS.some((accent) => accent.id === id);
    const value = known ? id : "cyan";

    if (value === "cyan") {
        delete document.documentElement.dataset.accent;
    } else {
        document.documentElement.dataset.accent = value;
    }

    if (persist) store.set("accent", value);

    document.dispatchEvent(
        new CustomEvent("linguaos:accent", { detail: { accent: value } })
    );
}

export function currentAccent() {
    return document.documentElement.dataset.accent || "cyan";
}
