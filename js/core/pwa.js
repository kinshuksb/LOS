/* ==========================================================================
   PWA glue: install prompt + service worker registration.
   ========================================================================== */

let deferredPrompt = null;
let registered = false;

export function initPwa() {
    window.addEventListener("beforeinstallprompt", (event) => {
        event.preventDefault();
        deferredPrompt = event;
        document.dispatchEvent(new CustomEvent("linguaos:install-available"));
    });

    window.addEventListener("appinstalled", () => {
        deferredPrompt = null;
        document.dispatchEvent(new CustomEvent("linguaos:installed"));
    });

    if (!("serviceWorker" in navigator)) return;
    if (!/^https?:$/.test(location.protocol)) return;

    navigator.serviceWorker
        .register(new URL("../../sw.js", import.meta.url))
        .then((registration) => {
            registered = true;

            registration.addEventListener("updatefound", () => {
                const worker = registration.installing;
                if (!worker) return;

                worker.addEventListener("statechange", () => {
                    if (worker.state === "installed" && navigator.serviceWorker.controller) {
                        document.dispatchEvent(new CustomEvent("linguaos:update-ready"));
                    }
                });
            });
        })
        .catch((error) => {
            console.warn("Service worker registration failed", error);
        });
}

export function canInstall() {
    return Boolean(deferredPrompt);
}

export async function promptInstall() {
    if (!deferredPrompt) return false;

    const prompt = deferredPrompt;
    deferredPrompt = null;
    prompt.prompt();

    try {
        const choice = await prompt.userChoice;
        return choice.outcome === "accepted";
    } catch (error) {
        return false;
    }
}

export function serviceWorkerRegistered() {
    return registered;
}
