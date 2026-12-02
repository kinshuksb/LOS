/* ==========================================================================
   Desktop icons: render the app grid and let icons be dragged between cells.
   Positions are stored by app id, so adding an app later never shuffles the
   icons the user has already arranged.
   ========================================================================== */

import { el, clear, clamp } from "./dom.js";
import { t } from "./i18n.js";
import { store } from "./store.js";

function iconNode(icon, className) {
    if (typeof icon === "string" && /^\s*</.test(icon)) {
        return el("span", { class: className, html: icon });
    }
    return el("span", { class: className, text: icon || "▣" });
}

export function initDesktop({ wm }) {
    const box = document.getElementById("desktopIcons");
    if (!box) return;

    const apps = wm.getApps().filter((app) => app.desktop !== false && app.hidden !== true);
    const saved = store.getJSON("icons", {}) || {};

    let icons = [];
    let cells = new Map();
    let cellW = 112;
    let cellH = 116;
    let maxCol = 0;
    let maxRow = 0;
    let justDragged = false;

    const slot = el("div", { class: "desk-slot", hidden: true });
    box.append(slot);

    function measure() {
        const first = icons[0];
        if (!first) return false;

        const width = first.offsetWidth || 96;
        const height = first.offsetHeight || 96;

        cellW = width + 16;
        cellH = height + 16;

        maxCol = Math.max(0, Math.floor((box.clientWidth - 16) / cellW) - 1);
        maxRow = Math.max(
            0,
            Math.floor((window.innerHeight - 76) / cellH) - 1
        );

        return true;
    }

    function clampCell(cell) {
        return {
            col: clamp(cell.col, 0, maxCol),
            row: clamp(cell.row, 0, maxRow)
        };
    }

    function taken(col, row, except) {
        for (const [id, cell] of cells) {
            if (id !== except && cell.col === col && cell.row === row) return true;
        }
        return false;
    }

    function nearestFree(want, except) {
        const target = clampCell(want);
        if (!taken(target.col, target.row, except)) return target;

        const limit = Math.max(maxCol, maxRow) + 1;

        for (let distance = 1; distance <= limit; distance++) {
            let best = null;
            let bestDistance = Infinity;

            for (let dc = -distance; dc <= distance; dc++) {
                for (let dr = -distance; dr <= distance; dr++) {
                    if (Math.max(Math.abs(dc), Math.abs(dr)) !== distance) continue;

                    const col = target.col + dc;
                    const row = target.row + dr;

                    if (col < 0 || row < 0 || col > maxCol || row > maxRow) continue;
                    if (taken(col, row, except)) continue;

                    const score = dc * dc + dr * dr;
                    if (score < bestDistance) {
                        bestDistance = score;
                        best = { col, row };
                    }
                }
            }

            if (best) return best;
        }

        return target;
    }

    function place(app, cell, animate) {
        const icon = icons.find((node) => node.dataset.app === app);
        if (!icon) return;

        if (animate) {
            icon.classList.add("is-snap");
            setTimeout(() => icon.classList.remove("is-snap"), 190);
        }

        icon.style.left = 8 + cell.col * cellW + "px";
        icon.style.top = 8 + cell.row * cellH + "px";
    }

    function layout() {
        if (!measure()) return;

        cells = new Map();

        icons.forEach((icon, index) => {
            const id = icon.dataset.app;
            const want = saved[id] || {
                col: Math.floor(index / Math.max(1, maxRow + 1)),
                row: index % Math.max(1, maxRow + 1)
            };

            cells.set(id, nearestFree(want, id));
        });

        for (const [id, cell] of cells) place(id, cell, false);
    }

    function saveCells() {
        const out = {};
        for (const [id, cell] of cells) out[id] = cell;
        for (const key of Object.keys(saved)) delete saved[key];
        Object.assign(saved, out);
        store.setJSON("icons", out);
    }

    function cellUnder(icon) {
        const left = parseFloat(icon.style.left || "0");
        const top = parseFloat(icon.style.top || "0");
        return {
            col: Math.round((left - 8) / cellW),
            row: Math.round((top - 8) / cellH)
        };
    }

    function showSlot(cell) {
        slot.hidden = false;
        slot.style.left = 8 + cell.col * cellW + "px";
        slot.style.top = 8 + cell.row * cellH + "px";
        slot.style.width = (icons[0] ? icons[0].offsetWidth : 96) + "px";
        slot.style.height = (icons[0] ? icons[0].offsetHeight : 96) + "px";
    }

    function hideSlot() {
        slot.hidden = true;
    }

    function render() {
        clear(box);
        box.append(slot);

        icons = apps.map((app) => {
            const icon = el(
                "button",
                {
                    class: "desk-icon",
                    type: "button",
                    dataset: { app: app.id },
                    "aria-label": t(app.nameKey),
                    title: t(app.nameKey),
                    onclick: () => {
                        if (justDragged) {
                            justDragged = false;
                            return;
                        }
                        wm.open(app.id);
                    }
                },
                iconNode(app.icon, "desk-ico"),
                el("span", { class: "desk-label", text: t(app.nameKey) })
            );

            attachDrag(icon, app.id);
            return icon;
        });

        box.append(...icons);
        layout();
    }

    function attachDrag(icon, id) {
        icon.addEventListener("pointerdown", (event) => {
            if (event.button !== 0) return;
            if (!measure()) return;

            const startX = event.clientX;
            const startY = event.clientY;
            const startLeft = parseFloat(icon.style.left || "0");
            const startTop = parseFloat(icon.style.top || "0");
            const rect = icon.getBoundingClientRect();

            let moved = false;
            let target = cells.get(id);

            icon.setPointerCapture(event.pointerId);

            const move = (moveEvent) => {
                let dx = moveEvent.clientX - startX;
                let dy = moveEvent.clientY - startY;

                if (!moved && Math.hypot(dx, dy) < 6) return;

                if (!moved) {
                    moved = true;
                    icon.classList.add("is-dragging");
                }

                dx = clamp(dx, -rect.left, window.innerWidth - rect.right);
                dy = clamp(dy, -rect.top, window.innerHeight - 58 - rect.bottom);

                icon.style.transform = `translate(${dx}px, ${dy}px)`;

                target = nearestFree(
                    {
                        col: Math.round((startLeft + dx - 8) / cellW),
                        row: Math.round((startTop + dy - 8) / cellH)
                    },
                    id
                );

                showSlot(target);
            };

            const stop = () => {
                icon.removeEventListener("pointermove", move);
                icon.removeEventListener("pointerup", stop);
                icon.removeEventListener("pointercancel", stop);

                hideSlot();

                if (!moved) return;

                icon.classList.remove("is-dragging");
                icon.style.transform = "";
                justDragged = true;
                setTimeout(() => {
                    justDragged = false;
                }, 0);

                cells.set(id, target);
                place(id, target, true);
                saveCells();
            };

            icon.addEventListener("pointermove", move);
            icon.addEventListener("pointerup", stop);
            icon.addEventListener("pointercancel", stop);
        });
    }

    function refreshLabels() {
        for (const icon of icons) {
            const app = apps.find((item) => item.id === icon.dataset.app);
            if (!app) continue;
            const label = icon.querySelector(".desk-label");
            if (label) label.textContent = t(app.nameKey);
            icon.title = t(app.nameKey);
            icon.setAttribute("aria-label", t(app.nameKey));
        }
    }

    document.addEventListener("linguaos:lang", refreshLabels);

    if (window.ResizeObserver) {
        new ResizeObserver(() => layout()).observe(box);
    }
    window.addEventListener("resize", layout);

    render();

    return { layout, render };
}
