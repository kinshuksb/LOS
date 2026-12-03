/* ==========================================================================
   Notes: autosaved text, voice typing, read-aloud and the transliteration
   engine. Notes always opt in to transliteration with data-ime="force";
   other fields follow the toggle in Settings → Typing.
   ========================================================================== */

import { el, debounce } from "../core/dom.js";
import { t, currentLang, langInfo } from "../core/i18n.js";
import { hasTranslit } from "../core/translit.js";
import { store } from "../core/store.js";
import { syncNotes, lastFsError } from "../core/fs.js";
import { toast } from "../core/toast.js";
import { confirmDialog } from "../core/dialogs.js";
import { speak, stopSpeaking, speechSupported } from "../core/speech.js";

export function createNotesApp() {
    return {
        id: "notes",
        nameKey: "notes",
        icon: "📝",
        desktop: true,
        size: { width: 660, height: 540 },
        minSize: { width: 380, height: 320 },
        mount({ win, body }) {
            const area = el("textarea", {
                class: "notes-text",
                placeholder: t("placeholder"),
                spellcheck: "false",
                "data-ime": "force",
                "aria-label": t("notes")
            });

            const hint = el("div", { class: "notes-hint" });

            const voiceBtn = el("button", {
                class: "btn btn-ghost notes-voice",
                type: "button"
            });

            const readBtn = el("button", {
                class: "btn",
                type: "button"
            });

            const clearBtn = el("button", {
                class: "btn",
                type: "button",
                text: "🗑 " + t("clear")
            });

            const saveBtn = el("button", {
                class: "btn btn-primary",
                type: "button",
                text: "💾 " + t("save")
            });

            const status = el("div", {
                class: "notes-status",
                role: "status",
                "aria-live": "polite"
            });

            body.append(
                el(
                    "div",
                    { class: "notes-app" },
                    area,
                    hint,
                    el("div", { class: "notes-bar" }, voiceBtn, readBtn, clearBtn, saveBtn),
                    status
                )
            );

            let listening = false;
            let recognition = null;
            let voiceBase = "";
            let reading = false;
            let statusTimer = 0;

            const SpeechRecognition =
                window.SpeechRecognition || window.webkitSpeechRecognition;

            function setStatus(text, kind = "") {
                clearTimeout(statusTimer);
                status.textContent = text;
                status.classList.toggle("is-error", kind === "error");

                if (text) {
                    statusTimer = setTimeout(() => {
                        if (status.textContent === text) {
                            status.textContent = "";
                            status.classList.remove("is-error");
                        }
                    }, 2600);
                }
            }

            function refreshLabels() {
                area.placeholder = t("placeholder");
                area.setAttribute("aria-label", t("notes"));

                const translit = hasTranslit(currentLang);
                hint.textContent = translit
                    ? t("typeHint") + " → " + langInfo().name
                    : t("notesHint");

                voiceBtn.textContent = listening
                    ? "⏹ " + t("voiceStop")
                    : "🎤 " + t("voiceStart");
                voiceBtn.classList.toggle("is-recording", listening);

                readBtn.textContent = reading
                    ? "⏹ " + t("stopReading")
                    : "🔊 " + t("readAloud");
                readBtn.disabled = !speechSupported();

                clearBtn.textContent = "🗑 " + t("clear");
                saveBtn.textContent = "💾 " + t("save");
            }

            function saveNote(showToast = false) {
                const value = area.value;
                const ok = store.set("notes", value);

                if (!ok) {
                    setStatus(t("quotaFull"), "error");
                    toast(t("quotaFull"), "error");
                    return false;
                }

                const result = syncNotes(value);

                if (!result.ok && result.error === "quota") {
                    setStatus(t("quotaFull"), "error");
                    toast(t("quotaFull"), "error");
                    return false;
                }

                setStatus(t("saved"));
                if (showToast) toast(t("saved"), "ok");
                return true;
            }

            const autosave = debounce(() => saveNote(false), 650);

            area.addEventListener("input", autosave);

            area.addEventListener("keydown", (event) => {
                if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
                    event.preventDefault();
                    saveNote(true);
                }
            });

            saveBtn.addEventListener("click", () => saveNote(true));

            clearBtn.addEventListener("click", async () => {
                if (!area.value.trim()) {
                    area.value = "";
                    saveNote(false);
                    return;
                }

                const yes = await confirmDialog({
                    title: t("clearNotes"),
                    message: t("clearNotesConfirm"),
                    confirmText: t("clear"),
                    danger: true
                });

                if (!yes) return;

                area.value = "";
                saveNote(false);
                area.focus();
                setStatus(t("cleared"));
            });

            function stopVoice() {
                if (recognition && listening) {
                    try {
                        recognition.stop();
                    } catch (error) {
                        /* ignore */
                    }
                }
            }

            function startVoice() {
                if (!SpeechRecognition) {
                    setStatus(t("voiceUnsupported"), "error");
                    toast(t("voiceUnsupported"), "error");
                    return;
                }

                recognition = new SpeechRecognition();
                recognition.lang = langInfo().voice;
                recognition.continuous = true;
                recognition.interimResults = true;

                voiceBase = area.value;
                if (voiceBase && !/\s$/.test(voiceBase)) voiceBase += " ";

                recognition.onstart = () => {
                    listening = true;
                    refreshLabels();
                    setStatus("🎙 " + langInfo().name + " · " + recognition.lang);
                };

                recognition.onresult = (event) => {
                    let finals = "";
                    let interim = "";

                    for (let i = 0; i < event.results.length; i++) {
                        const transcript = event.results[i][0].transcript;
                        if (event.results[i].isFinal) finals += transcript;
                        else interim += transcript;
                    }

                    area.value = voiceBase + finals + interim;
                };

                recognition.onerror = (event) => {
                    if (event.error === "no-speech" || event.error === "aborted") return;
                    setStatus("⚠ " + event.error, "error");
                    toast(t("voiceUnsupported"), "error");
                };

                recognition.onend = () => {
                    listening = false;
                    refreshLabels();
                    saveNote(false);
                };

                try {
                    recognition.start();
                } catch (error) {
                    setStatus(t("voiceUnsupported"), "error");
                }
            }

            voiceBtn.addEventListener("click", () => {
                if (listening) stopVoice();
                else startVoice();
            });

            readBtn.addEventListener("click", async () => {
                if (reading) {
                    stopSpeaking();
                    reading = false;
                    refreshLabels();
                    return;
                }

                if (!area.value.trim()) {
                    setStatus(t("nothingToRead"), "error");
                    return;
                }

                if (!speechSupported()) {
                    setStatus(t("voiceUnsupported"), "error");
                    return;
                }

                reading = true;
                refreshLabels();

                try {
                    await speak(area.value, currentLang);
                } catch (error) {
                    setStatus(t("voiceUnsupported"), "error");
                } finally {
                    reading = false;
                    refreshLabels();
                }
            });

            document.addEventListener("linguaos:lang", () => {
                stopVoice();
                stopSpeaking();
                reading = false;
                refreshLabels();
            });

            area.addEventListener("blur", () => saveNote(false));

            function loadSaved() {
                const saved = store.get("notes", "");
                if (saved !== null && area.value !== saved) {
                    area.value = saved;
                }
            }

            loadSaved();
            refreshLabels();

            return {
                refreshLabels,
                loadSaved,
                saveNote,
                stop: () => {
                    stopVoice();
                    stopSpeaking();
                }
            };
        },
        onOpen(api) {
            if (api && api.loadSaved) api.loadSaved();
        },
        onClose(api) {
            if (api && api.stop) api.stop();
            if (api && api.saveNote) api.saveNote(false);
        },
        onLanguageChange(api) {
            if (api && api.refreshLabels) api.refreshLabels();
        }
    };
}
