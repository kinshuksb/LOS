/* ==========================================================================
   Deadstop: the reaction game lives in its own document, so it is embedded
   as a sandboxed same-origin iframe.
   ========================================================================== */

import { el } from "../core/dom.js";
import { t } from "../core/i18n.js";

const SRC = "games/deadstop/index.html";

export function createDeadstopApp() {
    return {
        id: "deadstop",
        nameKey: "deadstop",
        icon: "🎮",
        desktop: true,
        size: { width: 900, height: 660 },
        minSize: { width: 420, height: 400 },
        mount({ body }) {
            const frame = el("iframe", {
                class: "deadstop-frame",
                title: t("deadstop"),
                src: SRC,
                loading: "lazy",
                allow: "fullscreen",
                sandbox:
                    "allow-scripts allow-same-origin allow-popups allow-forms allow-downloads"
            });

            body.append(frame);

            return {
                restart() {
                    frame.src = "about:blank";
                    requestAnimationFrame(() => {
                        frame.src = SRC;
                    });
                }
            };
        },
        onOpen(api, opts) {
            if (api && opts && opts.restart) api.restart();
        }
    };
}
