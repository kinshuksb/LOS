/* ==========================================================================
   Paint: ten tools, palette, resize-safe canvas, PNG export and undo/redo
   stored as compressed snapshots (PNG data URLs) so resizing never breaks
   the history.
   ========================================================================== */

import { el, clear, clamp, downloadBlob } from "../core/dom.js";
import { t } from "../core/i18n.js";
import { toast } from "../core/toast.js";

const TOOLS = [
    { id: "pen", icon: "✒️", key: "toolPen" },
    { id: "pencil", icon: "✏️", key: "toolPencil" },
    { id: "marker", icon: "🖊", key: "toolMarker" },
    { id: "highlighter", icon: "🖍", key: "toolHighlighter" },
    { id: "brush", icon: "🖌", key: "toolBrush" },
    { id: "spray", icon: "💨", key: "toolSpray" },
    { id: "dotted", icon: "⚫", key: "toolDotted" },
    { id: "rainbow", icon: "🌈", key: "toolRainbow" }
];

const ERASERS = [
    { id: "eraser", icon: "🧽", key: "toolEraser" },
    { id: "squareEraser", icon: "⬜", key: "toolSquareEraser" }
];

const PALETTE = [
    "#000000", "#ffffff", "#7f7f7f", "#c3c3c3", "#8b0000", "#ff3b30",
    "#ff9500", "#ffcc00", "#a2845e", "#34c759", "#006400", "#00c7be",
    "#20d9ff", "#007aff", "#00008b", "#5856d6", "#af52de", "#ff2d92"
];

const MAX_UNDO = 12;

function isEraser(tool) {
    return tool === "eraser" || tool === "squareEraser";
}

export function createPaintApp() {
    return {
        id: "paint",
        nameKey: "paint",
        icon: "🎨",
        desktop: true,
        size: { width: 1040, height: 690 },
        minSize: { width: 760, height: 500 },
        mount({ win, body }) {
            const toolsBox = el("div", { class: "tool-grid" });
            const erasersBox = el("div", { class: "tool-grid" });
            const swatchesBox = el("div", { class: "swatch-grid" });
            const stage = el("div", { class: "paint-stage" });
            const canvas = el("canvas", { id: "paintCanvas" });
            stage.append(canvas);

            const colorInput = el("input", {
                type: "color",
                value: "#000000",
                "aria-label": t("customColor")
            });

            const sizeInput = el("input", {
                type: "range",
                min: "1",
                max: "100",
                value: "2",
                "aria-label": t("size")
            });

            const sizeValue = el("b", { text: "2" });
            const sizePreview = el("div", { class: "size-preview" });

            const undoBtn = el("button", {
                class: "action-btn",
                type: "button",
                text: "↶ " + t("undo"),
                title: t("undo")
            });

            const redoBtn = el("button", {
                class: "action-btn",
                type: "button",
                text: "↷ " + t("redo"),
                title: t("redo")
            });

            const clearBtn = el("button", {
                class: "action-btn",
                type: "button",
                text: "🗑 " + t("clear"),
                title: t("clear")
            });

            const saveBtn = el("button", {
                class: "action-btn",
                type: "button",
                text: "💾 " + t("save"),
                title: t("save")
            });

            const panelTitles = {
                pens: el("p", { class: "panel-title", text: t("pens") }),
                erasers: el("p", { class: "panel-title", text: t("erasers") }),
                colors: el("p", { class: "panel-title", text: t("colors") }),
                size: el("p", { class: "panel-title", text: t("size") }),
                actions: el("p", { class: "panel-title", text: t("actions") })
            };

            const customLabel = el("span", { text: t("customColor") });

            const left = el(
                "aside",
                { class: "paint-side" },
                el("section", { class: "paint-panel" }, panelTitles.pens, toolsBox),
                el("section", { class: "paint-panel" }, panelTitles.erasers, erasersBox)
            );

            const right = el(
                "aside",
                { class: "paint-side paint-side--right" },
                el(
                    "section",
                    { class: "paint-panel" },
                    panelTitles.colors,
                    swatchesBox,
                    el("label", { class: "custom-color" }, customLabel, colorInput)
                ),
                el(
                    "section",
                    { class: "paint-panel" },
                    panelTitles.size,
                    el("div", { class: "size-box" }, sizePreview),
                    el(
                        "div",
                        { class: "size-row" },
                        sizeInput,
                        el("span", {}, sizeValue, " px")
                    )
                ),
                el(
                    "section",
                    { class: "paint-panel" },
                    panelTitles.actions,
                    el(
                        "div",
                        { class: "action-grid" },
                        undoBtn,
                        redoBtn,
                        clearBtn,
                        saveBtn
                    )
                )
            );

            body.append(el("div", { class: "paint-app" }, left, stage, right));

            const ctx = canvas.getContext("2d");

            let tool = "pen";
            const sizes = { pen: 2, eraser: 20 };
            let dpr = Math.min(window.devicePixelRatio || 1, 2);

            let drawing = false;
            let last = { x: 0, y: 0 };
            let rainbowHue = 0;
            let strokePoints = [];
            let strokeSnapshot = null;

            const undoStack = [];
            const redoStack = [];
            let restoreQueue = Promise.resolve();

            function toolButton(def) {
                const button = el(
                    "button",
                    {
                        class: "tool-btn",
                        type: "button",
                        dataset: { tool: def.id },
                        title: t(def.key),
                        "aria-label": t(def.key),
                        onclick: () => setTool(def.id)
                    },
                    el("span", { class: "tool-ico", text: def.icon }),
                    el("span", { class: "tool-name", text: t(def.key) })
                );
                return button;
            }

            for (const def of TOOLS) toolsBox.append(toolButton(def));
            for (const def of ERASERS) erasersBox.append(toolButton(def));

            for (const color of PALETTE) {
                swatchesBox.append(
                    el("button", {
                        class: "swatch",
                        type: "button",
                        dataset: { color: color },
                        style: { background: color },
                        title: color,
                        "aria-label": color,
                        onclick: () => setColor(color)
                    })
                );
            }

            function currentSize() {
                return parseInt(sizeInput.value, 10) || 1;
            }

            function sizeGroup() {
                return isEraser(tool) ? "eraser" : "pen";
            }

            function paintColor() {
                return colorInput.value;
            }

            function updateSizePreview() {
                const multiplier =
                    { marker: 1.5, highlighter: 3 }[tool] || 1;
                const diameter = clamp(currentSize() * multiplier, 2, 74);

                sizePreview.style.width = diameter + "px";
                sizePreview.style.height = diameter + "px";
                sizePreview.style.boxSizing = "border-box";

                if (isEraser(tool)) {
                    sizePreview.style.background = "transparent";
                    sizePreview.style.border = "2px dashed #888";
                    sizePreview.style.borderRadius =
                        tool === "squareEraser" ? "0" : "50%";
                    sizePreview.style.opacity = "1";
                } else {
                    sizePreview.style.border = "none";
                    sizePreview.style.borderRadius =
                        tool === "marker" ? "2px" : "50%";
                    sizePreview.style.background =
                        tool === "rainbow"
                            ? "conic-gradient(red, yellow, lime, cyan, blue, magenta, red)"
                            : paintColor();
                    sizePreview.style.opacity =
                        tool === "highlighter" ? "0.4" : "1";
                }
            }

            function setTool(next) {
                tool = next;
                sizeInput.value = String(sizes[sizeGroup()]);
                sizeValue.textContent = sizeInput.value;

                for (const button of body.querySelectorAll(".tool-btn")) {
                    const on = button.dataset.tool === tool;
                    button.classList.toggle("is-active", on);
                    button.setAttribute("aria-pressed", on ? "true" : "false");
                }

                updateSizePreview();
            }

            function setColor(hex) {
                colorInput.value = hex;

                for (const swatch of body.querySelectorAll(".swatch")) {
                    const on = swatch.dataset.color.toLowerCase() === hex.toLowerCase();
                    swatch.classList.toggle("is-active", on);
                    swatch.setAttribute("aria-pressed", on ? "true" : "false");
                }

                if (isEraser(tool)) setTool("pen");
                else updateSizePreview();
            }

            function resetCtx() {
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                ctx.globalCompositeOperation = "source-over";
                ctx.globalAlpha = 1;
                ctx.shadowBlur = 0;
                ctx.shadowColor = "transparent";
                ctx.lineCap = "round";
                ctx.lineJoin = "round";
                ctx.strokeStyle = paintColor();
                ctx.fillStyle = paintColor();
                ctx.lineWidth = currentSize();
            }

            function fitCanvas() {
                /* clientWidth/Height are layout pixels, unaffected by the
                   window's open animation transform. */
                const boxWidth = stage.clientWidth;
                const boxHeight = stage.clientHeight;
                if (boxWidth < 20 || boxHeight < 20) return;

                dpr = Math.min(window.devicePixelRatio || 1, 2);

                const width = Math.max(1, Math.round(boxWidth * dpr));
                const height = Math.max(1, Math.round(boxHeight * dpr));

                if (canvas.width === width && canvas.height === height) return;

                const copy = document.createElement("canvas");
                copy.width = canvas.width || 1;
                copy.height = canvas.height || 1;

                if (canvas.width && canvas.height) {
                    copy.getContext("2d").drawImage(canvas, 0, 0);
                }

                canvas.width = width;
                canvas.height = height;

                resetCtx();

                if (copy.width > 1 && copy.height > 1) {
                    ctx.drawImage(copy, 0, 0, boxWidth, boxHeight);
                }

                resetCtx();
            }

            function snapshotData() {
                return canvas.toDataURL("image/png");
            }

            function pushUndo(data = snapshotData()) {
                undoStack.push(data);
                if (undoStack.length > MAX_UNDO) undoStack.shift();
                redoStack.length = 0;
                updateHistoryButtons();
            }

            function updateHistoryButtons() {
                undoBtn.disabled = undoStack.length === 0;
                redoBtn.disabled = redoStack.length === 0;
            }

            function restore(data) {
                if (!data) return;

                restoreQueue = restoreQueue.then(
                    () =>
                        new Promise((resolve) => {
                            const image = new Image();
                            image.onload = () => {
                                ctx.save();
                                ctx.setTransform(1, 0, 0, 1, 0, 0);
                                ctx.clearRect(0, 0, canvas.width, canvas.height);
                                ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
                                ctx.restore();
                                resetCtx();
                                resolve();
                            };
                            image.onerror = () => resolve();
                            image.src = data;
                        })
                );
            }

            function undo() {
                if (!undoStack.length) return;
                redoStack.push(snapshotData());
                restore(undoStack.pop());
                updateHistoryButtons();
            }

            function redo() {
                if (!redoStack.length) return;
                undoStack.push(snapshotData());
                restore(redoStack.pop());
                updateHistoryButtons();
            }

            function clearCanvas() {
                pushUndo();
                ctx.save();
                ctx.setTransform(1, 0, 0, 1, 0, 0);
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.restore();
                resetCtx();
            }

            function savePng() {
                const output = document.createElement("canvas");
                output.width = canvas.width;
                output.height = canvas.height;

                const out = output.getContext("2d");
                out.fillStyle = "#ffffff";
                out.fillRect(0, 0, output.width, output.height);
                out.drawImage(canvas, 0, 0);

                output.toBlob((blob) => {
                    if (!blob) return;
                    downloadBlob(blob, "linguaos-painting.png");
                    toast(t("saved"), "ok");
                }, "image/png");
            }

            function strokeLine(x1, y1, x2, y2) {
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();

                if (x1 === x2 && y1 === y2) {
                    ctx.beginPath();
                    ctx.arc(x1, y1, Math.max(0.5, ctx.lineWidth / 2), 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            function drawSegment(x1, y1, x2, y2) {
                const size = currentSize();
                const distance = Math.hypot(x2 - x1, y2 - y1);

                resetCtx();

                switch (tool) {
                    case "pencil":
                        ctx.lineWidth = Math.max(1, size * 0.6);
                        ctx.globalAlpha = 0.85;
                        strokeLine(x1, y1, x2, y2);
                        break;

                    case "marker":
                        ctx.lineCap = "square";
                        ctx.lineWidth = size * 1.5;
                        strokeLine(x1, y1, x2, y2);
                        break;

                    case "brush":
                        ctx.shadowColor = paintColor();
                        ctx.shadowBlur = size * 0.8;
                        strokeLine(x1, y1, x2, y2);
                        break;

                    case "rainbow":
                        rainbowHue = (rainbowHue + 4) % 360;
                        ctx.strokeStyle = `hsl(${rainbowHue}, 90%, 50%)`;
                        strokeLine(x1, y1, x2, y2);
                        break;

                    case "spray": {
                        const step = Math.max(2, size / 3);
                        const count = Math.max(1, Math.ceil(distance / step));
                        const radius = size * 1.5;
                        const dots = Math.max(4, Math.round(size * 1.2));

                        for (let i = 0; i <= count; i++) {
                            const cx = x1 + (x2 - x1) * (i / count);
                            const cy = y1 + (y2 - y1) * (i / count);

                            for (let dot = 0; dot < dots; dot++) {
                                const angle = Math.random() * Math.PI * 2;
                                const r = Math.sqrt(Math.random()) * radius;
                                ctx.fillRect(
                                    cx + Math.cos(angle) * r,
                                    cy + Math.sin(angle) * r,
                                    1,
                                    1
                                );
                            }
                        }
                        break;
                    }

                    case "dotted": {
                        const gap = Math.max(4, size * 2);
                        const count = Math.max(1, Math.floor(distance / gap));

                        for (let i = 0; i <= count; i++) {
                            const cx = x1 + (x2 - x1) * (i / count);
                            const cy = y1 + (y2 - y1) * (i / count);
                            ctx.beginPath();
                            ctx.arc(cx, cy, size / 2, 0, Math.PI * 2);
                            ctx.fill();
                        }
                        break;
                    }

                    case "eraser":
                        ctx.globalCompositeOperation = "destination-out";
                        ctx.lineWidth = size;
                        strokeLine(x1, y1, x2, y2);
                        break;

                    case "squareEraser": {
                        const step = Math.max(1, size / 4);
                        const count = Math.max(1, Math.ceil(distance / step));

                        for (let i = 0; i <= count; i++) {
                            const cx = x1 + (x2 - x1) * (i / count);
                            const cy = y1 + (y2 - y1) * (i / count);
                            ctx.clearRect(cx - size / 2, cy - size / 2, size, size);
                        }
                        break;
                    }

                    default:
                        strokeLine(x1, y1, x2, y2);
                }
            }

            function drawHighlighter() {
                if (!strokeSnapshot) return;

                ctx.putImageData(strokeSnapshot, 0, 0);
                resetCtx();

                ctx.globalAlpha = 0.3;
                ctx.lineWidth = currentSize() * 3;
                ctx.lineCap = "butt";

                if (strokePoints.length < 2) return;

                ctx.beginPath();
                ctx.moveTo(strokePoints[0].x, strokePoints[0].y);

                for (let i = 1; i < strokePoints.length; i++) {
                    ctx.lineTo(strokePoints[i].x, strokePoints[i].y);
                }

                ctx.stroke();
            }

            function position(event) {
                const rect = canvas.getBoundingClientRect();
                return {
                    x: clamp(event.clientX - rect.left, 0, rect.width),
                    y: clamp(event.clientY - rect.top, 0, rect.height)
                };
            }

            canvas.addEventListener("pointerdown", (event) => {
                if (event.button !== 0) return;

                event.preventDefault();
                canvas.setPointerCapture(event.pointerId);

                drawing = true;
                last = position(event);
                pushUndo();

                if (tool === "highlighter") {
                    strokeSnapshot = ctx.getImageData(
                        0,
                        0,
                        canvas.width,
                        canvas.height
                    );
                    strokePoints = [last, { x: last.x + 0.1, y: last.y }];
                    drawHighlighter();
                } else {
                    drawSegment(last.x, last.y, last.x, last.y);
                }
            });

            canvas.addEventListener("pointermove", (event) => {
                if (!drawing) return;
                const point = position(event);

                if (tool === "highlighter") {
                    strokePoints.push(point);
                    drawHighlighter();
                } else {
                    drawSegment(last.x, last.y, point.x, point.y);
                }

                last = point;
            });

            function stopDrawing() {
                if (!drawing) return;
                drawing = false;
                strokeSnapshot = null;
                strokePoints = [];
                updateHistoryButtons();
            }

            canvas.addEventListener("pointerup", stopDrawing);
            canvas.addEventListener("pointercancel", stopDrawing);
            canvas.addEventListener("contextmenu", (event) => event.preventDefault());

            sizeInput.addEventListener("input", () => {
                sizes[sizeGroup()] = currentSize();
                sizeValue.textContent = sizeInput.value;
                updateSizePreview();
            });

            colorInput.addEventListener("input", () => setColor(colorInput.value));

            undoBtn.addEventListener("click", undo);
            redoBtn.addEventListener("click", redo);
            clearBtn.addEventListener("click", clearCanvas);
            saveBtn.addEventListener("click", savePng);

            document.addEventListener("keydown", (event) => {
                if (!win.classList.contains("is-active") || win.hidden) return;
                if (!(event.ctrlKey || event.metaKey)) return;
                if (event.target.closest("input, textarea, select")) return;

                const key = event.key.toLowerCase();

                if (key === "z" && !event.shiftKey) {
                    event.preventDefault();
                    undo();
                } else if (key === "y" || (key === "z" && event.shiftKey)) {
                    event.preventDefault();
                    redo();
                }
            });

            if (window.ResizeObserver) {
                new ResizeObserver(fitCanvas).observe(stage);
            }
            window.addEventListener("resize", fitCanvas);

            setTool("pen");
            setColor("#000000");
            updateHistoryButtons();
            requestAnimationFrame(fitCanvas);

            function refreshLabels() {
                for (const button of body.querySelectorAll(".tool-btn")) {
                    const def = [...TOOLS, ...ERASERS].find(
                        (item) => item.id === button.dataset.tool
                    );
                    if (!def) continue;
                    const label = button.querySelector(".tool-name");
                    if (label) label.textContent = t(def.key);
                    button.title = t(def.key);
                    button.setAttribute("aria-label", t(def.key));
                }

                panelTitles.pens.textContent = t("pens");
                panelTitles.erasers.textContent = t("erasers");
                panelTitles.colors.textContent = t("colors");
                panelTitles.size.textContent = t("size");
                panelTitles.actions.textContent = t("actions");
                customLabel.textContent = t("customColor");
                colorInput.setAttribute("aria-label", t("customColor"));
                sizeInput.setAttribute("aria-label", t("size"));

                undoBtn.textContent = "↶ " + t("undo");
                undoBtn.title = t("undo");
                redoBtn.textContent = "↷ " + t("redo");
                redoBtn.title = t("redo");
                clearBtn.textContent = "🗑 " + t("clear");
                clearBtn.title = t("clear");
                saveBtn.textContent = "💾 " + t("save");
                saveBtn.title = t("save");
            }

            return { refreshLabels };
        },
        onLanguageChange(api) {
            if (api && api.refreshLabels) api.refreshLabels();
        }
    };
}
