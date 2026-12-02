/* ==========================================================================
   Transliteration: English letters → Devanagari / Bengali / Tamil / Telugu.

   This is the heart of LinguaOS. It works on a single word at a time and is
   pure (no DOM, no state), which makes it easy to test — see tests/.
   ========================================================================== */

export const TRANSLIT_LANGS = ["hi", "mr", "bn", "ta", "te"];

export function hasTranslit(code) {
    return TRANSLIT_LANGS.includes(code);
}

/* Offset of each script's block from Devanagari (they are laid out in
   parallel Unicode blocks, so a constant offset maps most code points). */
const OFFSET = { hi: 0, mr: 0, bn: 0x80, ta: 0x280, te: 0x300 };

/* [latin, Devanagari] — longest matches first. */
const CONSONANTS = [
    ["ksh", "कष"],
    ["chh", "छ"],
    ["kh", "ख"],
    ["gh", "घ"],
    ["ch", "च"],
    ["jh", "झ"],
    ["Th", "ठ"],
    ["Dh", "ढ"],
    ["th", "थ"],
    ["dh", "ध"],
    ["ph", "फ"],
    ["bh", "भ"],
    ["sh", "श"],
    ["Sh", "ष"],
    ["gy", "जञ"],
    ["zh", "ऴ"],
    ["k", "क"],
    ["g", "ग"],
    ["c", "च"],
    ["j", "ज"],
    ["T", "ट"],
    ["D", "ड"],
    ["N", "ण"],
    ["t", "त"],
    ["d", "द"],
    ["n", "न"],
    ["p", "प"],
    ["b", "ब"],
    ["m", "म"],
    ["y", "य"],
    ["r", "र"],
    ["l", "ल"],
    ["L", "ळ"],
    ["v", "व"],
    ["w", "व"],
    ["s", "स"],
    ["S", "श"],
    ["h", "ह"],
    ["f", "फ"],
    ["z", "ज"],
    ["q", "क"],
    ["x", "कस"]
];

/* [latin, independent vowel, matra] */
const VOWELS = [
    ["aa", "आ", "ा"],
    ["ai", "ऐ", "ै"],
    ["au", "औ", "ौ"],
    ["ee", "ई", "ी"],
    ["ii", "ई", "ी"],
    ["oo", "ऊ", "ू"],
    ["uu", "ऊ", "ू"],
    ["a", "अ", ""],
    ["A", "आ", "ा"],
    ["i", "इ", "ि"],
    ["I", "ई", "ी"],
    ["u", "उ", "ु"],
    ["U", "ऊ", "ू"],
    ["e", "ए", "े"],
    ["E", "ए", "े"],
    ["o", "ओ", "ो"],
    ["O", "ओ", "ो"]
];

/* Short e / o exist as separate letters in Tamil and Telugu. */
const SHORT_VOWEL = { e: ["ऎ", "ॆ"], o: ["ऒ", "ॊ"] };

/* Tamil has fewer consonants, so map the rest to the nearest one. */
const TAMIL_MAP = {
    ख: "क",
    ग: "क",
    घ: "क",
    छ: "च",
    झ: "च",
    ठ: "ट",
    ड: "ट",
    ढ: "ट",
    थ: "त",
    द: "त",
    ध: "त",
    फ: "प",
    ब: "प",
    भ: "प",
    श: "ष"
};

/* Common words whose spelling can't be derived from the sounds alone. */
const WORDS = {
    hi: {
        bhasha: "भाषा",
        hindi: "हिंदी",
        dhanyavad: "धन्यवाद",
        shukriya: "शुक्रिया",
        tumhara: "तुम्हारा",
        tumhari: "तुम्हारी",
        tumhare: "तुम्हारे",
        hamara: "हमारा",
        hamari: "हमारी",
        hamare: "हमारे",
        tumhe: "तुम्हें",
        humein: "हमें",
        main: "मैं",
        mein: "में",
        hain: "हैं",
        hai: "है",
        ho: "हो",
        hoon: "हूँ",
        hun: "हूँ",
        nahin: "नहीं",
        nahi: "नहीं",
        haan: "हाँ",
        kahan: "कहाँ",
        yahan: "यहाँ",
        wahan: "वहाँ",
        kyun: "क्यों",
        kyon: "क्यों",
        kuch: "कुछ",
        koi: "कोई",
        kaun: "कौन",
        accha: "अच्छा",
        acha: "अच्छा",
        achha: "अच्छा",
        achchha: "अच्छा",
        aur: "और",
        ya: "या",
        yeh: "यह",
        ye: "ये",
        woh: "वह",
        wo: "वो",
        vo: "वो",
        ki: "की",
        ke: "के",
        ka: "का",
        ko: "को",
        se: "से",
        par: "पर",
        bhi: "भी",
        hi: "ही",
        to: "तो",
        jo: "जो",
        is: "इस",
        us: "उस",
        ji: "जी",
        bahut: "बहुत",
        bhai: "भाई",
        dost: "दोस्त",
        ghar: "घर",
        paani: "पानी",
        pani: "पानी",
        khana: "खाना",
        kaam: "काम",
        log: "लोग",
        zindagi: "ज़िंदगी",
        subah: "सुबह",
        raat: "रात",
        din: "दिन",
        dil: "दिल",
        pyaar: "प्यार",
        pyar: "प्यार",
        aap: "आप",
        hum: "हम",
        tum: "तुम",
        mera: "मेरा",
        meri: "मेरी",
        mere: "मेरे",
        tera: "तेरा",
        teri: "तेरी",
        apna: "अपना",
        apni: "अपनी",
        naam: "नाम",
        kya: "क्या",
        namaste: "नमस्ते",
        duniya: "दुनिया",
        kaise: "कैसे",
        kaisa: "कैसा",
        kaisi: "कैसी",
        aaj: "आज",
        kal: "कल",
        abhi: "अभी",
        kab: "कब",
        kyunki: "क्योंकि",
        lekin: "लेकिन",
        sanskrit: "संस्कृत",
        krishna: "कृष्ण",
        school: "स्कूल",
        computer: "कंप्यूटर",
        phone: "फ़ोन",
        game: "गेम",
        video: "वीडियो"
    },
    mr: {
        ahe: "आहे",
        ahet: "आहेत",
        ahat: "आहात",
        ani: "आणि",
        kay: "काय",
        nahi: "नाही",
        mi: "मी",
        tu: "तू",
        tumhi: "तुम्ही",
        amhi: "आम्ही",
        mala: "मला",
        tula: "तुला",
        marathi: "मराठी",
        bhasha: "भाषा",
        namaskar: "नमस्कार",
        dhanyavad: "धन्यवाद",
        kasa: "कसा",
        kashi: "कशी",
        kase: "कसे",
        ho: "हो",
        nako: "नको",
        aaj: "आज",
        udya: "उद्या",
        majha: "माझा",
        majhi: "माझी",
        maze: "माझे",
        tumcha: "तुमचा",
        tumchi: "तुमची",
        ghar: "घर",
        pani: "पाणी",
        jevan: "जेवण",
        kam: "काम",
        mitra: "मित्र",
        shala: "शाळा"
    }
};

/* Consonants after which "n" / "m" is written as the anusvara dot. */
const NASAL_BEFORE = [
    "k", "kh", "g", "gh", "c", "ch", "chh", "j", "jh", "T", "Th", "D", "Dh",
    "t", "th", "d", "dh", "p", "ph", "b", "bh", "s", "sh", "S", "x", "f", "z",
    "q"
];

function toScript(char, lang) {
    let c = char;

    if (lang === "ta" && TAMIL_MAP[c]) c = TAMIL_MAP[c];

    if (lang === "bn") {
        if (c === "व") c = "ब"; /* va → ba */
        if (c === "ळ") c = "ल"; /* no retroflex la */
    }

    return String.fromCharCode(c.charCodeAt(0) + OFFSET[lang]);
}

/**
 * Transliterate one word of Latin text into `lang`.
 * @param {string} word
 * @param {string} lang  one of TRANSLIT_LANGS
 * @returns {string}
 */
export function transliterate(word, lang) {
    if (!hasTranslit(lang) || !word) return word || "";

    const hindiLike = lang === "hi" || lang === "mr";

    if (hindiLike) {
        const hit = WORDS[lang][word.toLowerCase()];
        if (hit) return hit;
    }

    const virama = toScript("्", lang);

    let out = "";
    let afterConsonant = false;
    let i = 0;

    while (i < word.length) {
        const rest = word.slice(i);

        /* anusvara / visarga */
        if (rest[0] === "M") {
            out += toScript("ं", lang);
            afterConsonant = false;
            i++;
            continue;
        }
        if (rest[0] === "H") {
            out += toScript("ः", lang);
            afterConsonant = false;
            i++;
            continue;
        }

        const vowel = VOWELS.find((entry) => rest.startsWith(entry[0]));

        if (vowel) {
            let independent = vowel[1];
            let matra = vowel[2];

            /* a word-final a / i after a consonant is long in Hindi and
               Marathi: duniya → दुनिया, hindi → हिंदी */
            if (
                hindiLike &&
                afterConsonant &&
                i + vowel[0].length === word.length
            ) {
                if (vowel[0] === "a") matra = "ा";
                if (vowel[0] === "i") matra = "ी";
            }

            if (
                (lang === "ta" || lang === "te") &&
                (vowel[0] === "e" || vowel[0] === "o")
            ) {
                independent = SHORT_VOWEL[vowel[0]][0];
                matra = SHORT_VOWEL[vowel[0]][1];
            }

            out += afterConsonant
                ? matra
                    ? toScript(matra, lang)
                    : ""
                : toScript(independent, lang);

            afterConsonant = false;
            i += vowel[0].length;
            continue;
        }

        /* n / m before k, g, t, d, p, b, s … becomes the dot: हिंदी, संस्कृत */
        if (
            hindiLike &&
            !afterConsonant &&
            i > 0 &&
            (rest[0] === "n" || rest[0] === "m")
        ) {
            const next = CONSONANTS.find((entry) =>
                rest.slice(1).startsWith(entry[0])
            );
            if (next && NASAL_BEFORE.includes(next[0])) {
                out += toScript("ं", lang);
                i++;
                continue;
            }
        }

        const consonant = CONSONANTS.find((entry) => rest.startsWith(entry[0]));

        if (consonant) {
            for (const char of consonant[1]) {
                if (afterConsonant) out += virama;
                out += toScript(char, lang);
                afterConsonant = true;
            }
            i += consonant[0].length;
            continue;
        }

        out += rest[0];
        afterConsonant = false;
        i++;
    }

    return out;
}

/**
 * Transliterate a whole string, keeping spaces and punctuation.
 * Used by tests and by anything that converts a finished sentence.
 */
export function transliterateText(text, lang) {
    if (!hasTranslit(lang)) return text;
    return String(text).replace(/[A-Za-z]+/g, (word) =>
        transliterate(word, lang)
    );
}
