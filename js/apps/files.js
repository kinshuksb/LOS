/* ==========================================================================
   Files: a small explorer over the virtual file system.
   Text files, images, folders, uploads, downloads and "set as wallpaper".
   ========================================================================== */

import * as fs from "../core/fs.js";
import { el, clear } from "../core/dom.js";
import { t } from "../core/i18n.js";
import { store } from "../core/store.js";
import { toast } from "../core/toast.js";
import { alertDialog, promptDialog, confirmDialog } from "../core/dialogs.js";
import { setWallpaperFromSource } from "../core/wallpaper.js";

const ICONS = { folder: "📁", file: "📄", image: "🖼️" };

function isImage(node) {
    return node && node.type === "image";
}

function imageSource(node) {
    return node && node.src ? node.src : "";
}

export function createFilesApp() {
    return {
        id: "files",
        nameKey: "files",
        icon: "📁",
        desktop: true,
        size: { width: 940, height: 620 },
        minSize: { width: 600, height: 420 },
        mount({ win, body }) {
            const side = el("aside", { class: "files-side", "aria-label": t("places") });
            const pathBar = el("div", { class: "files-path" });
            const grid = el("div", { class: "files-grid" });
            const view = el("div", { class: "files-view", hidden: true });
            const upBtn = el("button", {
                class: "files-tool",
                type: "button",
                title: t("up"),
                "aria-label": t("up"),
                text: "↑"
            });
            const newFolderBtn = el("button", {
                class: "files-tool",
                type: "button",
                title: t("newFolder"),
                "aria-label": t("newFolder"),
                text: "📁+"
            });
            const newFileBtn = el("button", {
                class: "files-tool",
                type: "button",
                title: t("newFile"),
                "aria-label": t("newFile"),
                text: "📄+"
            });
            const uploadBtn = el("button", {
                class: "files-tool",
                type: "button",
                title: t("upload"),
                "aria-label": t("upload"),
                text: "⬆"
            });
            const renameBtn = el("button", {
                class: "files-tool",
                type: "button",
                title: t("rename"),
                "aria-label": t("rename"),
                text: "✏️"
            });
            const deleteBtn = el("button", {
                class: "files-tool",
                type: "button",
                title: t("delete"),
                "aria-label": t("delete"),
                text: "🗑"
            });

            const fileInput = el("input", {
                type: "file",
                multiple: true,
                accept: "image/*,text/*,.md,.json,.js,.mjs,.css,.html,.csv,.log,.yml,.yaml,.svg",
                hidden: true
            });

            const app = el(
                "div",
                { class: "files-app" },
                side,
                el(
                    "section",
                    { class: "files-main" },
                    el(
                        "div",
                        { class: "files-bar" },
                        upBtn,
                        pathBar,
                        newFolderBtn,
                        newFileBtn,
                        uploadBtn,
                        renameBtn,
                        deleteBtn
                    ),
                    grid,
                    view
                ),
                fileInput
            );

            body.append(app);

            let path = [];
            let selected = null;
            let viewing = null;
            let dirty = false;
            let dragDepth = 0;

            function parentNode() {
                return fs.getNode(path);
            }

            function nodeOf(name) {
                const parent = parentNode();
                return parent && parent.children ? parent.children[name] : null;
            }

            function setSelected(name) {
                selected = name;
                for (const item of grid.querySelectorAll(".file-item")) {
                    item.classList.toggle("is-selected", item.dataset.name === name);
                    item.setAttribute("aria-selected", item.dataset.name === name ? "true" : "false");
                }
                updateToolbarState();
            }

            function updateToolbarState() {
                const parent = parentNode();
                upBtn.disabled = !viewing && path.length === 0;
                renameBtn.disabled = !selected || Boolean(viewing);
                deleteBtn.disabled = !selected || Boolean(viewing);
                newFolderBtn.disabled = Boolean(viewing) || !parent;
                newFileBtn.disabled = Boolean(viewing) || !parent;
                uploadBtn.disabled = Boolean(viewing) || !parent;
            }

            function renderSidebar() {
                clear(side);

                const root = fs.getRoot();
                const places = Object.entries(root.children || {})
                    .filter(([, node]) => node.type === "folder")
                    .sort((a, b) => a[0].localeCompare(b[0]));

                side.append(
                    el("button", {
                        class: "files-place" + (path.length === 0 ? " is-active" : ""),
                        type: "button",
                        onclick: () => goTo([]),
                        title: t("thisPC")
                    }, el("span", { class: "ico", text: "🖥" }), el("span", { text: t("thisPC") }))
                );

                for (const [name] of places) {
                    side.append(
                        el("button", {
                            class:
                                "files-place" +
                                (path[0] === name ? " is-active" : ""),
                            type: "button",
                            title: name,
                            onclick: () => goTo([name])
                        },
                            el("span", { class: "ico", text: "📁" }),
                            el("span", { text: name })
                        )
                    );
                }
            }

            function renderPath() {
                clear(pathBar);

                pathBar.append(
                    el("button", {
                        class: "files-crumb",
                        type: "button",
                        text: t("thisPC"),
                        onclick: () => goTo([])
                    })
                );

                path.forEach((part, index) => {
                    pathBar.append(el("span", { class: "sep", text: "›" }));
                    pathBar.append(
                        el("button", {
                            class: "files-crumb",
                            type: "button",
                            text: part,
                            onclick: () => goTo(path.slice(0, index + 1))
                        })
                    );
                });

                if (viewing) {
                    pathBar.append(el("span", { class: "sep", text: "›" }));
                    pathBar.append(el("span", { class: "files-crumb", text: viewing }));
                }
            }

            function renderGrid() {
                clear(grid);
                view.hidden = true;
                grid.hidden = false;

                const parent = parentNode();
                if (!parent || parent.type !== "folder") {
                    path = [];
                    render();
                    return;
                }

                const items = fs.getChildren(path);

                if (!items.length) {
                    grid.append(
                        el("p", { class: "files-empty", text: t("emptyFolder") })
                    );
                    updateToolbarState();
                    return;
                }

                for (const { name, node } of items) {
                    const isImg = isImage(node);
                    const icon = isImg
                        ? el("img", {
                              src: imageSource(node),
                              alt: "",
                              loading: "lazy",
                              draggable: false
                          })
                        : el("span", { text: ICONS[node.type] || "📄" });

                    const item = el(
                        "button",
                        {
                            class:
                                "file-item" +
                                (selected === name ? " is-selected" : ""),
                            type: "button",
                            dataset: { name },
                            role: "option",
                            "aria-selected": selected === name ? "true" : "false",
                            title: name,
                            onclick: () => setSelected(name),
                            ondblclick: () => openItem(name)
                        },
                        el("span", { class: "file-ico" }, icon),
                        el("span", { class: "file-name", text: name })
                    );

                    item.addEventListener("keydown", (event) => {
                        if (event.key === "Enter") {
                            event.preventDefault();
                            openItem(name);
                        } else if (event.key === "F2") {
                            event.preventDefault();
                            renameSelected();
                        } else if (event.key === "Delete") {
                            event.preventDefault();
                            deleteSelected();
                        }
                    });

                    grid.append(item);
                }

                updateToolbarState();
            }

            function renderView() {
                clear(view);
                grid.hidden = true;
                view.hidden = false;

                const node = nodeOf(viewing);

                if (!node) {
                    viewing = null;
                    render();
                    return;
                }

                const bar = el(
                    "div",
                    { class: "files-view-bar" },
                    el("button", {
                        class: "btn btn-ghost",
                        type: "button",
                        text: "← " + t("back"),
                        onclick: () => closeView()
                    }),
                    el("b", { text: viewing })
                );

                const downloadBtn = el("button", {
                    class: "btn",
                    type: "button",
                    text: "⬇ " + t("download")
                });

                downloadBtn.addEventListener("click", async () => {
                    const ok = await fs.downloadNode(path, viewing);
                    if (!ok) toast(t("cannotDownload"), "error");
                });

                bar.append(downloadBtn);

                if (isImage(node)) {
                    const wallpaperBtn = el("button", {
                        class: "btn btn-primary",
                        type: "button",
                        text: "🖼 " + t("setWallpaper")
                    });

                    wallpaperBtn.addEventListener("click", async () => {
                        try {
                            await setWallpaperFromSource(node.src);
                            toast(t("wallpaperSet"), "ok");
                        } catch (error) {
                            toast(t("wallpaperFailed"), "error");
                        }
                    });

                    bar.append(wallpaperBtn);

                    view.append(
                        bar,
                        el(
                            "div",
                            { class: "files-image" },
                            el("img", {
                                src: node.src,
                                alt: viewing,
                                draggable: false
                            })
                        )
                    );

                    updateToolbarState();
                    return;
                }

                const saveBtn = el("button", {
                    class: "btn btn-primary",
                    type: "button",
                    text: "💾 " + t("save")
                });

                const saved = el("span", {
                    class: "files-saved",
                    role: "status",
                    "aria-live": "polite"
                });

                bar.append(saveBtn, saved);

                const editor = el("textarea", {
                    class: "files-editor",
                    spellcheck: "false",
                    "aria-label": viewing
                });

                editor.value = node.content || "";
                editor.addEventListener("input", () => {
                    dirty = true;
                    saved.textContent = "";
                });

                function save() {
                    const result = fs.writeFile(path, viewing, editor.value);

                    if (!result.ok) {
                        toast(t("quotaFull"), "error");
                        return false;
                    }

                    if (node.fromNotes) {
                        store.set("notes", editor.value);
                    }

                    dirty = false;
                    saved.textContent = t("saved");
                    setTimeout(() => {
                        if (saved.textContent === t("saved")) saved.textContent = "";
                    }, 1600);
                    toast(t("saved"), "ok");
                    return true;
                }

                saveBtn.addEventListener("click", save);
                editor.addEventListener("keydown", (event) => {
                    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
                        event.preventDefault();
                        save();
                    }
                });

                view.append(bar, editor);
                updateToolbarState();

                requestAnimationFrame(() => editor.focus());
            }

            function render() {
                renderSidebar();
                renderPath();

                if (viewing) renderView();
                else renderGrid();
            }

            function goTo(nextPath, file = null) {
                path = Array.isArray(nextPath) ? nextPath.slice() : [];
                selected = null;
                viewing = file || null;
                dirty = false;

                const parent = parentNode();
                if (!parent || parent.type !== "folder") {
                    path = [];
                }

                render();
            }

            function openItem(name) {
                const node = nodeOf(name);
                if (!node) return;

                if (node.type === "folder") {
                    path.push(name);
                    selected = null;
                    viewing = null;
                    dirty = false;
                    render();
                    return;
                }

                selected = name;
                viewing = name;
                dirty = false;
                render();
            }

            async function closeView() {
                if (dirty) {
                    const discard = await confirmDialog({
                        title: t("discardChanges"),
                        message: t("discardChangesText"),
                        confirmText: t("discard"),
                        danger: true
                    });
                    if (!discard) return;
                }

                viewing = null;
                dirty = false;
                render();
            }

            async function newFolder() {
                if (viewing) return;

                const name = await promptDialog({
                    title: t("newFolder"),
                    value: t("newFolder"),
                    confirmText: t("create"),
                    onValidate: (value) => {
                        const parent = parentNode();
                        if (!parent || parent.children[value]) return t("nameExists");
                        return "";
                    }
                });

                if (!name) return;

                const result = fs.createFolder(path, name);
                if (!result.ok) {
                    toast(result.error === "exists" ? t("nameExists") : t("createFailed"), "error");
                    return;
                }

                selected = result.name;
                render();
            }

            async function newFile() {
                if (viewing) return;

                const name = await promptDialog({
                    title: t("newFile"),
                    value: t("newFile") + ".txt",
                    confirmText: t("create"),
                    onValidate: (value) => {
                        const parent = parentNode();
                        if (!parent || parent.children[value]) return t("nameExists");
                        return "";
                    }
                });

                if (!name) return;

                const result = fs.createTextFile(path, name, "");
                if (!result.ok) {
                    toast(result.error === "exists" ? t("nameExists") : t("createFailed"), "error");
                    return;
                }

                selected = result.name;
                render();
            }

            async function renameSelected() {
                if (!selected || viewing) return;

                const oldName = selected;
                const name = await promptDialog({
                    title: t("rename"),
                    value: oldName,
                    confirmText: t("rename"),
                    onValidate: (value) => {
                        if (value === oldName) return "";
                        const parent = parentNode();
                        if (!parent || parent.children[value]) return t("nameExists");
                        return "";
                    }
                });

                if (!name || name === oldName) return;

                const result = fs.rename(path, oldName, name);
                if (!result.ok) {
                    toast(result.error === "exists" ? t("nameExists") : t("renameFailed"), "error");
                    return;
                }

                selected = result.name;
                render();
            }

            async function deleteSelected() {
                if (!selected || viewing) return;

                const name = selected;
                const node = nodeOf(name);
                if (!node) return;

                const yes = await confirmDialog({
                    title: t("delete"),
                    message:
                        node.type === "folder"
                            ? t("deleteFolderConfirm", { name })
                            : t("deleteConfirm", { name }),
                    confirmText: t("delete"),
                    danger: true
                });

                if (!yes) return;

                const result = fs.remove(path, name);
                if (!result.ok) {
                    toast(t("deleteFailed"), "error");
                    return;
                }

                selected = null;
                render();
                toast(t("deleted"), "ok");
            }

            async function uploadFiles(fileList) {
                const files = Array.from(fileList || []);
                if (!files.length) return;

                let ok = 0;
                const reasons = new Set();

                for (const file of files) {
                    try {
                        const result = await fs.importFile(path, file);
                        if (result.ok) {
                            ok++;
                        } else if (result.error === "unsupported") {
                            reasons.add(t("unsupportedFile"));
                        } else if (result.error === "too-large") {
                            reasons.add(t("fileTooLarge"));
                        } else if (result.error === "quota") {
                            reasons.add(t("quotaFull"));
                        } else {
                            reasons.add(t("uploadFailed"));
                        }
                    } catch (error) {
                        reasons.add(t("uploadFailed"));
                    }
                }

                if (ok) toast(t("uploaded", { count: ok }), "ok");
                if (reasons.size) {
                    await alertDialog({
                        title: t("uploadFailed"),
                        message: [...reasons].join(" ")
                    });
                }

                render();
            }

            upBtn.addEventListener("click", () => {
                if (viewing) {
                    closeView();
                    return;
                }
                if (!path.length) return;
                path.pop();
                selected = null;
                render();
            });

            newFolderBtn.addEventListener("click", newFolder);
            newFileBtn.addEventListener("click", newFile);
            renameBtn.addEventListener("click", renameSelected);
            deleteBtn.addEventListener("click", deleteSelected);
            uploadBtn.addEventListener("click", () => fileInput.click());
            fileInput.addEventListener("change", () => {
                uploadFiles(fileInput.files);
                fileInput.value = "";
            });

            app.addEventListener("dragenter", (event) => {
                event.preventDefault();
                dragDepth++;
                app.classList.add("is-dragover");
            });

            app.addEventListener("dragover", (event) => {
                event.preventDefault();
            });

            app.addEventListener("dragleave", (event) => {
                event.preventDefault();
                dragDepth = Math.max(0, dragDepth - 1);
                if (!dragDepth) app.classList.remove("is-dragover");
            });

            app.addEventListener("drop", (event) => {
                event.preventDefault();
                dragDepth = 0;
                app.classList.remove("is-dragover");
                if (event.dataTransfer && event.dataTransfer.files.length) {
                    uploadFiles(event.dataTransfer.files);
                }
            });

            const unsubscribe = fs.subscribe(() => {
                if (viewing && dirty) return;
                render();
            });

            document.addEventListener("linguaos:lang", render);

            render();

            return {
                render,
                goTo,
                refreshLabels: render,
                dispose: () => {
                    unsubscribe();
                    document.removeEventListener("linguaos:lang", render);
                }
            };
        },
        onOpen(api, opts) {
            if (!api) return;
            if (opts && opts.path) api.goTo(opts.path, opts.file || null);
            else api.render();
        },
        onLanguageChange(api) {
            if (api && api.refreshLabels) api.refreshLabels();
        }
    };
}
