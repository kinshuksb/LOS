/* ==========================================================================
   In-OS dialogs. Replaces window.prompt / window.confirm so the browser
   chrome never breaks the illusion, and so keyboard + screen-reader users
   get a proper modal.
   ========================================================================== */

import { el, uid } from "./dom.js";
import { t } from "./i18n.js";

let active = null;

function focusables(root) {
    return Array.from(
        root.querySelectorAll(
            'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        )
    ).filter((node) => node.offsetParent !== null || node === document.activeElement);
}

/**
 * Shared dialog shell.
 * @returns {Promise<any>} resolves with the value passed to finish()
 */
function openDialog({ title, message, input, confirmText, cancelText, danger, onValidate }) {
    if (active) active.finish(null);

    return new Promise((resolve) => {
        const root = document.getElementById("modalRoot");
        if (!root) {
            resolve(null);
            return;
        }

        const titleId = uid("dialog-title");
        const textId = uid("dialog-text");

        const modal = el("div", {
            class: "modal",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": titleId
        });

        const backdrop = el("div", { class: "modal-backdrop" }, modal);

        modal.append(
            el("h2", { class: "modal-title", id: titleId, text: title }),
            message ? el("p", { class: "modal-text", id: textId, text: message }) : null
        );

        let field = null;

        if (input) {
            field = el("input", {
                class: "field modal-input",
                type: "text",
                value: input.value || "",
                placeholder: input.placeholder || "",
                autocomplete: "off",
                spellcheck: "false",
                "aria-labelledby": titleId
            });
            modal.append(field);
        }

        const error = el("p", {
            class: "modal-text",
            style: { color: "var(--danger)", minHeight: "1.1em", marginTop: "6px" }
        });

        const confirm = el("button", {
            class: "btn " + (danger ? "btn-danger" : "btn-primary"),
            type: "button",
            text: confirmText || t("ok")
        });

        const cancel =
            cancelText === null
                ? null
                : el("button", {
                      class: "btn btn-ghost",
                      type: "button",
                      text: cancelText || t("cancel")
                  });

        modal.append(
            error,
            el("div", { class: "modal-actions" }, cancel, confirm)
        );
        root.append(backdrop);

        const previous = document.activeElement;

        const finish = (value) => {
            if (!backdrop.isConnected) return;
            document.removeEventListener("keydown", onKeydown, true);
            backdrop.remove();
            active = null;
            if (previous && typeof previous.focus === "function") {
                try {
                    previous.focus();
                } catch (error) {
                    /* element may be gone */
                }
            }
            resolve(value);
        };

        const submit = () => {
            const value = field ? field.value.trim() : true;

            if (field && !value) {
                error.textContent = t("required");
                field.focus();
                return;
            }

            if (onValidate) {
                const problem = onValidate(value);
                if (problem) {
                    error.textContent = problem;
                    if (field) field.focus();
                    return;
                }
            }

            finish(value);
        };

        const onKeydown = (event) => {
            if (event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                finish(null);
                return;
            }

            if (event.key === "Enter" && (event.target === field || event.target === confirm)) {
                event.preventDefault();
                submit();
                return;
            }

            if (event.key !== "Tab") return;

            const nodes = focusables(modal);
            if (!nodes.length) return;

            const first = nodes[0];
            const last = nodes[nodes.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        confirm.addEventListener("click", submit);
        if (cancel) cancel.addEventListener("click", () => finish(null));

        backdrop.addEventListener("pointerdown", (event) => {
            if (event.target === backdrop) finish(null);
        });

        document.addEventListener("keydown", onKeydown, true);

        active = { finish };

        requestAnimationFrame(() => {
            if (field) {
                field.focus();
                field.select();
            } else {
                confirm.focus();
            }
        });
    });
}

export function promptDialog({
    title = t("rename"),
    message = "",
    value = "",
    placeholder = "",
    confirmText = t("ok"),
    cancelText = t("cancel"),
    onValidate
} = {}) {
    return openDialog({
        title,
        message,
        input: { value, placeholder },
        confirmText,
        cancelText,
        onValidate
    });
}

export function confirmDialog({
    title = t("confirm"),
    message = "",
    confirmText = t("ok"),
    cancelText = t("cancel"),
    danger = false
} = {}) {
    return openDialog({
        title,
        message,
        confirmText,
        cancelText,
        danger
    }).then((value) => value === true);
}

export function alertDialog({ title = t("notice"), message = "", confirmText = t("ok") } = {}) {
    return openDialog({ title, message, confirmText, cancelText: null }).then(() => undefined);
}

export function closeDialog() {
    if (active) active.finish(null);
}

export function isDialogOpen() {
    return Boolean(active);
}
