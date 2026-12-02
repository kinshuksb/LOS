/* ==========================================================================
   Speech synthesis (read aloud). Voice typing lives in the Notes app because
   it needs the SpeechRecognition API.
   ========================================================================== */

import { langInfo } from "./i18n.js";

let current = null;

export function speechSupported() {
    return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

export function isSpeaking() {
    return speechSupported() && window.speechSynthesis.speaking;
}

export function stopSpeaking() {
    if (!speechSupported()) return;
    try {
        window.speechSynthesis.cancel();
    } catch (error) {
        /* ignore */
    }
    current = null;
}

/**
 * Read text aloud in the current language.
 * @returns {Promise<void>} resolves when speech ends or is cancelled.
 */
export function speak(text, langCode) {
    if (!speechSupported()) return Promise.reject(new Error("unsupported"));
    if (!text || !String(text).trim()) return Promise.resolve();

    stopSpeaking();

    return new Promise((resolve, reject) => {
        const utterance = new SpeechSynthesisUtterance(String(text));
        const info = langInfo(langCode);
        utterance.lang = info.voice;
        utterance.rate = 0.98;
        utterance.pitch = 1;

        const voices = window.speechSynthesis.getVoices();
        const exact = voices.find(
            (voice) => voice.lang.toLowerCase() === info.voice.toLowerCase()
        );
        const languageMatch = voices.find((voice) =>
            voice.lang.toLowerCase().startsWith(info.voice.split("-")[0].toLowerCase())
        );
        const voice = exact || languageMatch;
        if (voice) utterance.voice = voice;

        utterance.onend = () => {
            current = null;
            resolve();
        };
        utterance.onerror = (event) => {
            current = null;
            if (event.error === "canceled" || event.error === "interrupted") resolve();
            else reject(new Error(event.error || "speech failed"));
        };

        current = utterance;
        window.speechSynthesis.speak(utterance);
    });
}
