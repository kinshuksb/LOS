/* ==========================================================================
   LinguaOS boot sequence.

   Everything the shell needs is created here, once, in dependency order:
   storage migration → theme → language → files → wallpaper → IME →
   window manager → desktop icons → taskbar → PWA.
   ========================================================================== */

import { migrateLegacy } from "./core/store.js";
import { initI18n, t } from "./core/i18n.js";
import { initTheme } from "./core/theme.js";
import { initWallpaper } from "./core/wallpaper.js";
import { initIme } from "./core/ime.js";
import { initToasts, toast } from "./core/toast.js";
import { initFs } from "./core/fs.js";
import { initPwa } from "./core/pwa.js";
import { WindowManager } from "./core/windows.js";
import { initDesktop } from "./core/desktop.js";
import { initTaskbar } from "./core/taskbar.js";
import { isDialogOpen } from "./core/dialogs.js";

import { createBrowserApp } from "./apps/browser.js";
import { createYouTubeApp } from "./apps/youtube.js";
import { createPaintApp } from "./apps/paint.js";
import { createNotesApp } from "./apps/notes.js";
import { createFilesApp } from "./apps/files.js";
import { createDeadstopApp } from "./apps/deadstop.js";
import { createSettingsApp } from "./apps/settings.js";

const boot = document.getElementById("boot");
const bootStatus = boot && boot.querySelector(".boot-status");

function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function hideBoot() {
    if (!boot) return;

    const started = performance.now();

    /* Wait for the fonts, but never longer than a moment: a missing font
       should slow boot by a blink, not by seconds. */
    try {
        await Promise.race([document.fonts.ready, wait(1100)]);
    } catch (error) {
        /* fonts API unavailable */
    }

    const elapsed = performance.now() - started;
    if (elapsed < 520) await wait(520 - elapsed);

    if (bootStatus) bootStatus.textContent = "Ready";
    boot.classList.add("is-done");
    setTimeout(() => boot.remove(), 460);
}

function bindShortcuts(wm) {
    document.addEventListener("keydown", (event) => {
        /* A modal owns the keyboard while it is open. */
        if (isDialogOpen()) return;

        /* Alt+Tab cycles through open windows, like a real desktop. */
        if (event.altKey && event.key === "Tab") {
            event.preventDefault();
            wm.cycle();
            return;
        }

        /* Ctrl+Alt+W closes the focused window. */
        if (event.ctrlKey && event.altKey && event.key.toLowerCase() === "w") {
            const top = wm.topRecord();
            if (top) {
                event.preventDefault();
                wm.close(top.id);
            }
        }
    });
}

async function start() {
    try {
        migrateLegacy();

        initTheme();
        initI18n();
        initToasts();
        initFs();
        initWallpaper();
        initIme();

        const wm = new WindowManager({
            desktop: document.getElementById("desktop"),
            chips: document.getElementById("taskChips")
        });

        for (const app of [
            createBrowserApp(),
            createYouTubeApp(),
            createPaintApp(),
            createNotesApp(),
            createFilesApp(),
            createDeadstopApp(),
            createSettingsApp()
        ]) {
            wm.register(app);
        }

        initDesktop({ wm });
        initTaskbar({ wm, onRestart: () => location.reload() });
        initPwa();
        bindShortcuts(wm);

        /* Window titles and app internals follow language changes. */
        document.addEventListener("linguaos:lang", () => wm.updateLabels());

        /* PWA shortcuts: /?app=paint opens Paint on launch. */
        const requested = new URLSearchParams(location.search).get("app");
        if (requested && wm.getApp(requested)) {
            setTimeout(() => wm.open(requested), 260);
        }

        if (bootStatus) bootStatus.textContent = t("loading");

        document.addEventListener("linguaos:update-ready", () => {
            toast(t("updateReady"), "info", 0);
        });

        window.addEventListener("offline", () => toast(t("offline"), "info"));
        window.addEventListener("online", () => toast(t("online"), "ok"));
    } catch (error) {
        console.error("LinguaOS failed to start", error);
        if (bootStatus) bootStatus.textContent = "Something went wrong. Open the console.";
        return;
    }

    await hideBoot();
}

start();
