/* ==========================================================================
   Small DOM helpers used by every part of LinguaOS.
   Keeping them here means the app modules stay focused on behaviour.
   ========================================================================== */

/**
 * Create an element.
 *
 * el("button", { class: "btn", text: "Save", onclick: save }, "extra text")
 *
 * Special props: class, text, html, dataset, style (object), on* (listeners).
 */
export function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);

    for (const [key, value] of Object.entries(props || {})) {
        if (value === null || value === undefined || value === false) continue;

        if (key === "class" || key === "className") {
            node.className = value;
        } else if (key === "text") {
            node.textContent = value;
        } else if (key === "html") {
            node.innerHTML = value;
        } else if (key === "dataset") {
            Object.assign(node.dataset, value);
        } else if (key === "style" && typeof value === "object") {
            Object.assign(node.style, value);
        } else if (key.startsWith("on") && typeof value === "function") {
            node.addEventListener(key.slice(2).toLowerCase(), value);
        } else if (key === "value") {
            node.value = value;
        } else if (key === "checked" || key === "selected" || key === "hidden") {
            node[key] = Boolean(value);
        } else if (key.includes("-") || key.startsWith("aria") || key === "role") {
            node.setAttribute(key, value);
        } else {
            try {
                node[key] = value;
            } catch (error) {
                node.setAttribute(key, value);
            }
        }
    }

    append(node, children);
    return node;
}

export function append(node, children) {
    for (const child of children.flat(Infinity)) {
        if (child === null || child === undefined || child === false) continue;
        node.append(child instanceof Node ? child : document.createTextNode(String(child)));
    }
    return node;
}

export function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
    return node;
}

export function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}

export function uid(prefix = "id") {
    return prefix + "-" + Math.random().toString(36).slice(2, 9);
}

export function debounce(fn, wait = 250) {
    let timer = 0;
    return function debounced(...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this, args), wait);
    };
}

export function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
    const units = ["B", "KB", "MB", "GB"];
    const power = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
    const value = bytes / Math.pow(1024, power);
    return value.toFixed(value >= 10 || power === 0 ? 0 : 1) + " " + units[power];
}

export function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function readFileAsText(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(reader.error || new Error("read failed"));
        reader.readAsText(file);
    });
}

export function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(reader.error || new Error("read failed"));
        reader.readAsDataURL(file);
    });
}

export function loadImage(src) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.decoding = "async";
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error("image failed to load"));
        image.src = src;
    });
}
