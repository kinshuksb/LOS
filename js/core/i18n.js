/* ==========================================================================
   i18n: current language, translation lookup and DOM application.
   ========================================================================== */

import { LANGS } from "../i18n/index.js";
import { store } from "./store.js";

export const LANG_CODES = Object.keys(LANGS);

export let currentLang = "en";

export function initI18n() {
    const saved = store.get("lang", "en");
    if (LANGS[saved]) currentLang = saved;
    document.documentElement.lang = currentLang;
    applyLanguage();
}

export function langInfo(code = currentLang) {
    return LANGS[code] || LANGS.en;
}

/** Translate a key. `{name}` placeholders are filled from `vars`. */
export function t(key, vars) {
    const dict = LANGS[currentLang] && LANGS[currentLang].t;
    let text = (dict && dict[key]) || LANGS.en.t[key] || key;
    if (vars) {
        for (const [name, value] of Object.entries(vars)) {
            text = text.split("{" + name + "}").join(String(value));
        }
    }
    return text;
}

export function setLanguage(code) {
    if (!LANGS[code] || code === currentLang) return;
    currentLang = code;
    store.set("lang", code);
    applyLanguage();
    document.dispatchEvent(
        new CustomEvent("linguaos:lang", { detail: { lang: code } })
    );
}

/** Fill every [data-i18n*] element inside `root`. */
export function applyLanguage(root = document) {
    document.documentElement.lang = currentLang;

    root.querySelectorAll("[data-i18n]").forEach((el) => {
        el.textContent = t(el.dataset.i18n) + (el.dataset.after || "");
    });
    root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    root.querySelectorAll("[data-i18n-title]").forEach((el) => {
        el.title = t(el.dataset.i18nTitle);
    });
    root.querySelectorAll("[data-i18n-aria]").forEach((el) => {
        el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
}

export function voiceLocale(code = currentLang) {
    return langInfo(code).voice;
}
