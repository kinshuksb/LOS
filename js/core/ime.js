/* ==========================================================================
   System-wide transliteration (IME).

   A single delegated beforeinput listener turns English letters into the
   selected Indian script in any text field. Notes opts in permanently with
   data-ime="force"; the URL bar opts out with data-ime="off".
   ========================================================================== */

import { store } from "./store.js";
import { currentLang } from "./i18n.js";
import { hasTranslit, transliterate } from "./translit.js";

const buffers = new WeakMap();
const activeFields = new Set();

let enabled = false;
let previewEl = null;
let previewTarget = null;

export function initIme() {
    enabled = store.get("ime", "0") === "1";
    previewEl = document.getElementById("imePreview");

    document.addEventListener("beforeinput", onBeforeInput, true);
    document.addEventListener("focusout", onFocusOut, true);
    document.addEventListener("linguaos:lang", resetAll);
}

export function isImeEnabled() {
    return enabled;
}

export function setImeEnabled(value) {
    enabled = Boolean(value);
    store.set("ime", enabled ? "1" : "0");
    if (!enabled) resetAll();
    document.dispatchEvent(
        new CustomEvent("linguaos:ime", { detail: { enabled } })
    );
}

function eligible(el) {
    if (!el || !(el instanceof HTMLElement)) return false;
    if (el.dataset.ime === "off") return false;
    if (el.dataset.ime !== "force") {
        const tag = el.tagName;
        if (tag === "TEXTAREA") {
            /* ok */
        } else if (tag === "INPUT") {
            const type = (el.getAttribute("type") || "text").toLowerCase();
            if (!["text", "search"].includes(type)) return false;
        } else {
            return false;
        }
        if (!enabled || !hasTranslit(currentLang)) return false;
    }
    return !el.readOnly && !el.disabled;
}

function langFor(el) {
    return el.dataset.imeLang || currentLang;
}

function onBeforeInput(event) {
    const el = event.target;
    if (!eligible(el)) return;

    const lang = langFor(el);
    if (!hasTranslit(lang)) return;

    const buffer = buffers.get(el) || "";

    if (
        event.inputType === "insertText" &&
        event.data &&
        /^[A-Za-z]$/.test(event.data)
    ) {
        event.preventDefault();
        const next = buffer + event.data;
        buffers.set(el, next);
        activeFields.add(el);
        showPreview(el, next, lang);
        return;
    }

    if (event.inputType === "deleteContentBackward" && buffer) {
        event.preventDefault();
        const next = buffer.slice(0, -1);
        if (next) {
            buffers.set(el, next);
            showPreview(el, next, lang);
        } else {
            buffers.delete(el);
            activeFields.delete(el);
            hidePreview();
        }
        return;
    }

    if (buffer) commit(el, lang);
}

function onFocusOut(event) {
    const el = event.target;
    if (buffers.has(el)) commit(el, langFor(el));
}

function commit(el, lang) {
    const buffer = buffers.get(el);
    if (!buffer) return;

    buffers.delete(el);
    activeFields.delete(el);

    const native = transliterate(buffer, lang);
    insertText(el, native);

    hidePreview();
}

function insertText(el, text) {
    if (!text) return;
    el.focus();

    let inserted = false;
    try {
        inserted = document.execCommand("insertText", false, text);
    } catch (error) {
        inserted = false;
    }

    if (!inserted) {
        const start = el.selectionStart ?? el.value.length;
        const end = el.selectionEnd ?? start;
        el.setRangeText(text, start, end, "end");
        el.dispatchEvent(new Event("input", { bubbles: true }));
    }
}

function showPreview(el, buffer, lang) {
    if (!previewEl) return;

    previewTarget = el;
    previewEl.hidden = false;
    previewEl.innerHTML = "";

    const en = document.createElement("span");
    en.className = "ime-en";
    en.textContent = buffer;

    const arrow = document.createElement("span");
    arrow.className = "ime-arrow";
    arrow.textContent = "→";

    const native = document.createElement("span");
    native.className = "ime-native";
    native.textContent = transliterate(buffer, lang);

    previewEl.append(en, arrow, native);
}

function hidePreview() {
    if (!previewEl) return;
    previewEl.hidden = true;
    previewEl.textContent = "";
    previewTarget = null;
}

function resetAll() {
    /* Drop any half-typed word so a language switch never commits text in
       the wrong script. */
    for (const field of activeFields) buffers.delete(field);
    activeFields.clear();
    hidePreview();
}

/* Re-exported so the taskbar and Notes share one implementation. */
export function flushIme(el) {
    if (el && buffers.has(el)) commit(el, langFor(el));
}
