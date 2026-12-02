/* ==========================================================================
   Toasts: short, non-blocking messages shown above the taskbar.
   ========================================================================== */

import { el } from "./dom.js";

let host = null;
const MAX_VISIBLE = 3;

export function initToasts(node = document.getElementById("toasts")) {
    host = node;
}

/**
 * Show a toast.
 * @param {string} message
 * @param {"info"|"ok"|"error"} type
 * @param {number} duration ms, 0 keeps it until clicked
 */
export function toast(message, type = "info", duration = 3000) {
    if (!host) host = document.getElementById("toasts");
    if (!host || !message) return null;

    const node = el("div", {
        class: "toast" + (type === "error" ? " toast--error" : type === "ok" ? " toast--ok" : ""),
        role: "status"
    }, String(message));

    host.append(node);

    while (host.children.length > MAX_VISIBLE) host.firstElementChild.remove();

    let timer = 0;

    const dismiss = () => {
        if (!node.isConnected) return;
        clearTimeout(timer);
        node.classList.add("is-out");
        setTimeout(() => node.remove(), 210);
    };

    node.addEventListener("click", dismiss);

    if (duration > 0) timer = setTimeout(dismiss, duration);

    return { dismiss };
}
