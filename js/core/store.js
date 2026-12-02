/* ==========================================================================
   Storage: one namespaced wrapper around localStorage, plus a one-time
   migration from the old "vatsos-*" keys used before LinguaOS 2.0.
   ========================================================================== */

import { STORAGE_PREFIX } from "./config.js";

const LEGACY_KEYS = {
    lang: "vatsos-lang",
    notes: "vatsos-notes",
    fs: "vatsos-fs",
    icons: "vatsos-icon-grid",
    "yt-server": "vatsos-yt-server"
};

export function migrateLegacy() {
    for (const [key, legacy] of Object.entries(LEGACY_KEYS)) {
        try {
            if (localStorage.getItem(STORAGE_PREFIX + key) !== null) continue;
            const value = localStorage.getItem(legacy);
            if (value !== null) localStorage.setItem(STORAGE_PREFIX + key, value);
        } catch (error) {
            /* private mode / storage disabled — nothing to migrate */
        }
    }
}

export const store = {
    get(key, fallback = null) {
        try {
            const value = localStorage.getItem(STORAGE_PREFIX + key);
            return value === null ? fallback : value;
        } catch (error) {
            return fallback;
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(STORAGE_PREFIX + key, String(value));
            return true;
        } catch (error) {
            return false;
        }
    },

    getJSON(key, fallback) {
        const raw = this.get(key, null);
        if (raw === null) return fallback;
        try {
            return JSON.parse(raw);
        } catch (error) {
            return fallback;
        }
    },

    setJSON(key, value) {
        return this.set(key, JSON.stringify(value));
    },

    remove(key) {
        try {
            localStorage.removeItem(STORAGE_PREFIX + key);
        } catch (error) {
            /* ignore */
        }
    },

    clearAll() {
        try {
            const keys = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith(STORAGE_PREFIX)) keys.push(key);
            }
            keys.forEach((key) => localStorage.removeItem(key));
        } catch (error) {
            /* ignore */
        }
    }
};
