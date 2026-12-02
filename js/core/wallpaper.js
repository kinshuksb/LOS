/* ==========================================================================
   Wallpapers: four built-in images, uploaded images, and files from the
   virtual file system. Uploaded images are downscaled and re-encoded so a
   photo doesn't fill localStorage on its own.
   ========================================================================== */

import { store } from "./store.js";
import { loadImage } from "./dom.js";

export const WALLPAPERS = [
    {
        id: "nature",
        path: "assets/img/wallpapers/wallpaper-1.jpg",
        labelKey: "wpNature"
    },
    {
        id: "city",
        path: "assets/img/wallpapers/wallpaper-2.jpg",
        labelKey: "wpCity"
    },
    {
        id: "anime",
        path: "assets/img/wallpapers/wallpaper-3.jpg",
        labelKey: "wpAnime"
    },
    {
        id: "lingua",
        path: "assets/img/wallpapers/wallpaper-4.jpg",
        labelKey: "wpLingua"
    }
];

let desktopEl = null;

export function initWallpaper(node = document.querySelector(".desktop")) {
    desktopEl = node;
    applyWallpaper(store.get("wallpaper", "nature"), { persist: false });
}

export function wallpaperById(id) {
    return WALLPAPERS.find((wallpaper) => wallpaper.id === id) || WALLPAPERS[0];
}

/** Turn a stored value into a CSS url. */
export function wallpaperUrl(value) {
    if (!value) return wallpaperById("nature").path;
    const builtin = WALLPAPERS.find((wallpaper) => wallpaper.id === value);
    return builtin ? builtin.path : value;
}

export function applyWallpaper(value, { persist = true } = {}) {
    if (!desktopEl) desktopEl = document.querySelector(".desktop");
    if (!desktopEl) return;

    const url = wallpaperUrl(value);
    desktopEl.style.backgroundImage = `url("${String(url).replace(/"/g, '\\"')}")`;

    if (persist) store.set("wallpaper", value);

    document.dispatchEvent(
        new CustomEvent("linguaos:wallpaper", { detail: { value } })
    );
}

export function currentWallpaper() {
    return store.get("wallpaper", "nature");
}

/** Downscale + JPEG-encode an image source. Returns a data URL. */
export async function compressImageSource(src, maxWidth = 1920, maxHeight = 1080, quality = 0.84) {
    const image = await loadImage(src);

    let width = image.naturalWidth || image.width;
    let height = image.naturalHeight || image.height;

    const ratio = Math.min(1, maxWidth / width, maxHeight / height);
    width = Math.max(1, Math.round(width * ratio));
    height = Math.max(1, Math.round(height * ratio));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#0b0d14";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(image, 0, 0, width, height);

    return canvas.toDataURL("image/jpeg", quality);
}

export async function setWallpaperFromFile(file) {
    if (!file || !file.type.startsWith("image/")) {
        throw new Error("not an image");
    }

    const raw = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(reader.error || new Error("read failed"));
        reader.readAsDataURL(file);
    });

    const compressed = await compressImageSource(raw);
    applyWallpaper(compressed);
    return compressed;
}

export async function setWallpaperFromSource(src) {
    const compressed = await compressImageSource(src);
    applyWallpaper(compressed);
    return compressed;
}
