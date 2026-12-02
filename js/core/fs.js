/* ==========================================================================
   The virtual file system.

   A tree of folders, text files and images stored as JSON in localStorage.
   The Files app, the Notes mirror and "set as wallpaper" all share this one
   module, so a change made in one place is visible everywhere.
   ========================================================================== */

import { store } from "./store.js";
import { downloadBlob, readFileAsDataURL, readFileAsText } from "./dom.js";

const KEY = "fs";

const OLD_ASSETS = {
    "wallpaper1.jpg": "assets/img/wallpapers/wallpaper-1.jpg",
    "wallpaper2.jpg": "assets/img/wallpapers/wallpaper-2.jpg",
    "wallpaper3.jpg": "assets/img/wallpapers/wallpaper-3.jpg",
    "wallpaper4.jpg": "assets/img/wallpapers/wallpaper-4.jpg",
    "LinguaOS-logo.png": "assets/img/logo.png",
    "Yt Channel Logo.png": "assets/img/avatar.png",
    "youtube-logo.png": "assets/img/youtube.png"
};

let root = null;
let lastError = "";
const listeners = new Set();

function defaultFs() {
    return {
        type: "folder",
        children: {
            Desktop: { type: "folder", children: {} },
            Documents: {
                type: "folder",
                children: {
                    "Welcome.txt": {
                        type: "file",
                        content:
                            "Welcome to LinguaOS!\n\n" +
                            "This is your Files app. Create folders and text files, rename them, " +
                            "upload pictures, and double-click anything to open it.\n\n" +
                            "Tip: open Notes and type in English letters — with an Indian " +
                            "language selected, LinguaOS writes in that script."
                    }
                }
            },
            Pictures: {
                type: "folder",
                children: {
                    "Nature.jpg": {
                        type: "image",
                        src: "assets/img/wallpapers/wallpaper-1.jpg"
                    },
                    "Cyber City.jpg": {
                        type: "image",
                        src: "assets/img/wallpapers/wallpaper-2.jpg"
                    },
                    "Anime.jpg": {
                        type: "image",
                        src: "assets/img/wallpapers/wallpaper-3.jpg"
                    },
                    "LinguaOS.jpg": {
                        type: "image",
                        src: "assets/img/wallpapers/wallpaper-4.jpg"
                    },
                    "LinguaOS logo.png": {
                        type: "image",
                        src: "assets/img/logo.png"
                    }
                }
            },
            Downloads: { type: "folder", children: {} },
            Music: { type: "folder", children: {} }
        }
    };
}

function migrateNode(node) {
    if (!node || typeof node !== "object") return;

    if ((node.type === "image" || node.type === "file") && OLD_ASSETS[node.src]) {
        node.src = OLD_ASSETS[node.src];
    }

    if (node.children) {
        for (const child of Object.values(node.children)) migrateNode(child);
    }
}

function load() {
    const saved = store.getJSON(KEY, null);

    if (
        saved &&
        saved.type === "folder" &&
        saved.children &&
        typeof saved.children === "object"
    ) {
        migrateNode(saved);
        return saved;
    }

    return defaultFs();
}

export function initFs() {
    root = load();
    save({ silent: true });
    return root;
}

export function getRoot() {
    if (!root) initFs();
    return root;
}

export function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

function emit() {
    for (const listener of listeners) {
        try {
            listener();
        } catch (error) {
            console.error("fs listener failed", error);
        }
    }
}

export function save({ silent = false } = {}) {
    const ok = store.setJSON(KEY, getRoot());
    lastError = ok ? "" : "quota";
    if (!silent) emit();
    return ok;
}

export function lastFsError() {
    return lastError;
}

export function getNode(path = []) {
    let node = getRoot();

    for (const part of path) {
        if (!node || node.type !== "folder" || !node.children) return null;
        node = node.children[part];
    }

    return node || null;
}

export function getChildren(path = []) {
    const node = getNode(path);
    if (!node || node.type !== "folder") return [];

    return Object.entries(node.children || {})
        .map(([name, child]) => ({ name, node: child }))
        .sort((a, b) => {
            const fa = a.node.type === "folder";
            const fb = b.node.type === "folder";
            if (fa !== fb) return fa ? -1 : 1;
            return a.name.localeCompare(b.name, undefined, { sensitivity: "base" });
        });
}

export function normalizeName(name) {
    return String(name || "")
        .replace(/[\\/:*?"<>|\u0000-\u001f]/g, "-")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 80);
}

export function uniqueName(parent, base, ext = "") {
    if (!parent || !parent.children) return base + ext;

    const clean = normalizeName(base) || "Item";
    let name = clean + ext;
    let i = 2;

    while (parent.children[name]) {
        name = clean + " (" + i++ + ")" + ext;
    }

    return name;
}

function commit({ rollback } = {}) {
    if (save()) return { ok: true };

    if (rollback) rollback();
    return { ok: false, error: "quota" };
}

export function createFolder(path, name, { unique = false } = {}) {
    const parent = getNode(path);
    if (!parent || parent.type !== "folder") return { ok: false, error: "missing" };

    const clean = normalizeName(name);
    if (!clean) return { ok: false, error: "invalid" };

    if (parent.children[clean] && !unique) return { ok: false, error: "exists" };

    const finalName = unique ? uniqueName(parent, clean) : clean;
    parent.children[finalName] = { type: "folder", children: {} };

    const result = commit({
        rollback: () => delete parent.children[finalName]
    });

    return result.ok ? { ok: true, name: finalName } : result;
}

export function createTextFile(path, name, content = "", { unique = false } = {}) {
    const parent = getNode(path);
    if (!parent || parent.type !== "folder") return { ok: false, error: "missing" };

    const clean = normalizeName(name);
    if (!clean) return { ok: false, error: "invalid" };
    if (parent.children[clean] && !unique) return { ok: false, error: "exists" };

    const finalName = unique ? uniqueName(parent, clean) : clean;
    parent.children[finalName] = { type: "file", content: String(content) };

    const result = commit({
        rollback: () => delete parent.children[finalName]
    });

    return result.ok ? { ok: true, name: finalName } : result;
}

export function createImage(path, name, src, { unique = false } = {}) {
    const parent = getNode(path);
    if (!parent || parent.type !== "folder") return { ok: false, error: "missing" };

    const clean = normalizeName(name);
    if (!clean) return { ok: false, error: "invalid" };
    if (parent.children[clean] && !unique) return { ok: false, error: "exists" };

    const finalName = unique ? uniqueName(parent, clean) : clean;
    parent.children[finalName] = { type: "image", src: String(src) };

    const result = commit({
        rollback: () => delete parent.children[finalName]
    });

    return result.ok ? { ok: true, name: finalName } : result;
}

export function writeFile(path, name, content) {
    const parent = getNode(path);
    if (!parent || !parent.children || !parent.children[name]) {
        return { ok: false, error: "missing" };
    }

    const node = parent.children[name];
    if (node.type !== "file") return { ok: false, error: "type" };

    const previous = node.content;
    node.content = String(content);

    const result = commit({ rollback: () => (node.content = previous) });
    return result.ok ? { ok: true } : result;
}

export function rename(path, oldName, newName) {
    const parent = getNode(path);
    if (!parent || !parent.children || !parent.children[oldName]) {
        return { ok: false, error: "missing" };
    }

    const clean = normalizeName(newName);
    if (!clean) return { ok: false, error: "invalid" };
    if (clean === oldName) return { ok: true, name: oldName };
    if (parent.children[clean]) return { ok: false, error: "exists" };

    parent.children[clean] = parent.children[oldName];
    delete parent.children[oldName];

    const result = commit({
        rollback: () => {
            parent.children[oldName] = parent.children[clean];
            delete parent.children[clean];
        }
    });

    return result.ok ? { ok: true, name: clean } : result;
}

export function remove(path, name) {
    const parent = getNode(path);
    if (!parent || !parent.children || !parent.children[name]) {
        return { ok: false, error: "missing" };
    }

    const node = parent.children[name];
    delete parent.children[name];

    const result = commit({
        rollback: () => (parent.children[name] = node)
    });

    return result.ok ? { ok: true } : result;
}

export function countFiles(node = getRoot()) {
    let count = 0;
    for (const child of Object.values((node && node.children) || {})) {
        count += child.type === "folder" ? countFiles(child) : 1;
    }
    return count;
}

export function countFolders(node = getRoot()) {
    let count = 0;
    for (const child of Object.values((node && node.children) || {})) {
        if (child.type === "folder") {
            count += 1 + countFolders(child);
        }
    }
    return count;
}

/* ---------- Notes mirror -------------------------------------------------- */

export function syncNotes(text) {
    const docs = getNode(["Documents"]);
    if (!docs || docs.type !== "folder") return { ok: false, error: "missing" };

    const existing = docs.children["Notes.txt"];

    if (existing && existing.fromNotes && existing.content === text) {
        return { ok: true, name: "Notes.txt" };
    }

    if (!existing || existing.fromNotes) {
        docs.children["Notes.txt"] = {
            type: "file",
            content: String(text),
            fromNotes: true
        };
        return commit({
            rollback: () => {
                if (existing) docs.children["Notes.txt"] = existing;
                else delete docs.children["Notes.txt"];
            }
        }).ok
            ? { ok: true, name: "Notes.txt" }
            : { ok: false, error: "quota" };
    }

    return { ok: false, error: "exists" };
}

/* ---------- Uploads and downloads ---------------------------------------- */

const TEXT_EXTENSIONS = [
    "txt", "md", "markdown", "json", "js", "mjs", "css", "html", "htm",
    "xml", "csv", "log", "yml", "yaml", "ini", "cfg", "svg"
];

function extension(name) {
    const parts = String(name).split(".");
    return parts.length > 1 ? parts.pop().toLowerCase() : "";
}

export async function importFile(path, file) {
    if (!file) return { ok: false, error: "unsupported" };

    const ext = extension(file.name);
    const isImage =
        (file.type && file.type.startsWith("image/")) ||
        ["png", "jpg", "jpeg", "gif", "webp", "bmp", "avif", "svg"].includes(ext);

    const isText =
        (file.type && file.type.startsWith("text/")) ||
        TEXT_EXTENSIONS.includes(ext) ||
        ["json", "javascript"].includes(file.type);

    if (!isImage && !isText) return { ok: false, error: "unsupported" };

    const parent = getNode(path);
    if (!parent || parent.type !== "folder") return { ok: false, error: "missing" };

    const name = normalizeName(file.name) || (isImage ? "Image" : "File.txt");

    if (isImage) {
        if (file.size > 5 * 1024 * 1024) return { ok: false, error: "too-large" };

        let src = await readFileAsDataURL(file);

        /* Very large images are downscaled so one photo can't fill the quota. */
        if (src.length > 900_000) {
            const { compressImageSource } = await import("./wallpaper.js");
            try {
                src = await compressImageSource(src, 1600, 1200, 0.82);
            } catch (error) {
                return { ok: false, error: "unsupported" };
            }
        }

        return createImage(path, name, src, { unique: true });
    }

    if (file.size > 1024 * 1024) return { ok: false, error: "too-large" };

    const text = await readFileAsText(file);
    return createTextFile(path, name, text, { unique: true });
}

export async function downloadNode(path, name) {
    const parent = getNode(path);
    const node = parent && parent.children && parent.children[name];

    if (!node) return false;

    if (node.type === "file") {
        downloadBlob(new Blob([node.content || ""], { type: "text/plain;charset=utf-8" }), name);
        return true;
    }

    if (node.type === "image") {
        try {
            const response = await fetch(node.src);
            const blob = await response.blob();
            downloadBlob(blob, name);
            return true;
        } catch (error) {
            const link = document.createElement("a");
            link.href = node.src;
            link.download = name;
            link.target = "_blank";
            link.rel = "noopener";
            link.click();
            return true;
        }
    }

    return false;
}

export function approximateSize(node = getRoot()) {
    try {
        return new Blob([JSON.stringify(node)]).size;
    } catch (error) {
        return 0;
    }
}

export function resetFs() {
    root = defaultFs();
    save();
    return root;
}
