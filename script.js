/* ===== Indian language support (UI translation + voice typing) ===== */

const LANGS = {

    en: { name: "English", voice: "en-IN", t: {
        browser: "Browser", paint: "Paint", youtube: "YouTube", notes: "Notes",
        deadstop: "Deadstop",
        settings: "Settings", wallpaper: "Wallpaper", developer: "Developer",
        language: "Language", guest: "Guest Account",
        createdBy: "Created By:", thanks: "Special Thanks:",
        version: "Version: 1.0", build: "Build: Stable", apps: "Apps Installed:",
        startVoice: "Start voice typing", stopVoice: "Stop",
        clear: "Clear", save: "Save", saved: "Saved ✓",
        placeholder: "Type or speak here...",
        unsupported: "Voice typing isn't supported in this browser. Try Chrome or Edge.",
        chooseLang: "Choose your language"
    }},

    hi: { name: "हिन्दी", voice: "hi-IN", t: {
        browser: "ब्राउज़र", paint: "पेंट", youtube: "यूट्यूब", notes: "नोट्स",
        deadstop: "डेडस्टॉप",
        settings: "सेटिंग्स", wallpaper: "वॉलपेपर", developer: "डेवलपर",
        language: "भाषा", guest: "अतिथि खाता",
        createdBy: "निर्माता:", thanks: "विशेष धन्यवाद:",
        version: "संस्करण: 1.0", build: "बिल्ड: स्थिर", apps: "इंस्टॉल किए गए ऐप्स:",
        startVoice: "बोलकर लिखें", stopVoice: "रोकें",
        clear: "साफ़ करें", save: "सहेजें", saved: "सहेजा गया ✓",
        placeholder: "यहाँ लिखें या बोलें...",
        unsupported: "इस ब्राउज़र में वॉइस टाइपिंग उपलब्ध नहीं है। Chrome या Edge आज़माएँ।",
        chooseLang: "अपनी भाषा चुनें"
    }},

    bn: { name: "বাংলা", voice: "bn-IN", t: {
        browser: "ব্রাউজার", paint: "পেইন্ট", youtube: "ইউটিউব", notes: "নোটস",
        deadstop: "ডেডস্টপ",
        settings: "সেটিংস", wallpaper: "ওয়ালপেপার", developer: "ডেভেলপার",
        language: "ভাষা", guest: "অতিথি অ্যাকাউন্ট",
        createdBy: "নির্মাতা:", thanks: "বিশেষ ধন্যবাদ:",
        version: "সংস্করণ: 1.0", build: "বিল্ড: স্থিতিশীল", apps: "ইনস্টল করা অ্যাপ:",
        startVoice: "কথা বলে লিখুন", stopVoice: "থামান",
        clear: "মুছুন", save: "সংরক্ষণ", saved: "সংরক্ষিত ✓",
        placeholder: "এখানে লিখুন বা বলুন...",
        unsupported: "এই ব্রাউজারে ভয়েস টাইপিং সমর্থিত নয়। Chrome বা Edge ব্যবহার করুন।",
        chooseLang: "আপনার ভাষা বেছে নিন"
    }},

    ta: { name: "தமிழ்", voice: "ta-IN", t: {
        browser: "உலாவி", paint: "பெயிண்ட்", youtube: "யூடியூப்", notes: "குறிப்புகள்",
        deadstop: "டெட்ஸ்டாப்",
        settings: "அமைப்புகள்", wallpaper: "வால்பேப்பர்", developer: "உருவாக்குநர்",
        language: "மொழி", guest: "விருந்தினர் கணக்கு",
        createdBy: "உருவாக்கியவர்:", thanks: "சிறப்பு நன்றி:",
        version: "பதிப்பு: 1.0", build: "பில்ட்: நிலையானது", apps: "நிறுவப்பட்ட செயலிகள்:",
        startVoice: "பேசி எழுதுங்கள்", stopVoice: "நிறுத்து",
        clear: "அழி", save: "சேமி", saved: "சேமிக்கப்பட்டது ✓",
        placeholder: "இங்கே தட்டச்சு செய்யவும் அல்லது பேசவும்...",
        unsupported: "இந்த உலாவியில் குரல் தட்டச்சு ஆதரிக்கப்படவில்லை. Chrome அல்லது Edge பயன்படுத்தவும்.",
        chooseLang: "உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்"
    }},

    te: { name: "తెలుగు", voice: "te-IN", t: {
        browser: "బ్రౌజర్", paint: "పెయింట్", youtube: "యూట్యూబ్", notes: "నోట్స్",
        deadstop: "డెడ్‌స్టాప్",
        settings: "సెట్టింగ్‌లు", wallpaper: "వాల్‌పేపర్", developer: "డెవలపర్",
        language: "భాష", guest: "అతిథి ఖాతా",
        createdBy: "రూపకర్త:", thanks: "ప్రత్యేక ధన్యవాదాలు:",
        version: "వెర్షన్: 1.0", build: "బిల్డ్: స్థిరమైనది", apps: "ఇన్‌స్టాల్ చేసిన యాప్‌లు:",
        startVoice: "మాట్లాడి రాయండి", stopVoice: "ఆపు",
        clear: "తొలగించు", save: "సేవ్ చేయి", saved: "సేవ్ అయింది ✓",
        placeholder: "ఇక్కడ టైప్ చేయండి లేదా మాట్లాడండి...",
        unsupported: "ఈ బ్రౌజర్‌లో వాయిస్ టైపింగ్ అందుబాటులో లేదు. Chrome లేదా Edge ఉపయోగించండి.",
        chooseLang: "మీ భాషను ఎంచుకోండి"
    }},

    mr: { name: "मराठी", voice: "mr-IN", t: {
        browser: "ब्राउझर", paint: "पेंट", youtube: "यूट्यूब", notes: "नोट्स",
        deadstop: "डेडस्टॉप",
        settings: "सेटिंग्ज", wallpaper: "वॉलपेपर", developer: "डेव्हलपर",
        language: "भाषा", guest: "पाहुणा खाते",
        createdBy: "निर्माता:", thanks: "विशेष आभार:",
        version: "आवृत्ती: 1.0", build: "बिल्ड: स्थिर", apps: "इन्स्टॉल केलेले ॲप्स:",
        startVoice: "बोलून लिहा", stopVoice: "थांबवा",
        clear: "पुसा", save: "जतन करा", saved: "जतन केले ✓",
        placeholder: "येथे लिहा किंवा बोला...",
        unsupported: "या ब्राउझरमध्ये व्हॉइस टायपिंग उपलब्ध नाही. Chrome किंवा Edge वापरा.",
        chooseLang: "तुमची भाषा निवडा"
    }}
};

let currentLang = "en";

try {
    currentLang = localStorage.getItem("vatsos-lang") || "en";
} catch (e) {}

if (!LANGS[currentLang]) currentLang = "en";

function tr(key){
    return LANGS[currentLang].t[key] || LANGS.en.t[key] || key;
}

function applyLanguage(){

    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach(el => {
        el.textContent = tr(el.dataset.i18n) + (el.dataset.after || "");
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        el.placeholder = tr(el.dataset.i18nPlaceholder);
    });

    setMicLabel();
    renderLanguageList();
    updateClock();
}

function renderLanguageList(){

    const box = document.getElementById("languageList");

    if (!box) return;

    box.innerHTML = "";

    Object.keys(LANGS).forEach(code => {

        const b = document.createElement("button");

        b.className = "settingBtn" + (code === currentLang ? " active" : "");
        b.textContent = LANGS[code].name + (code === currentLang ? "  ✓" : "");
        b.onclick = () => setLanguage(code);

        box.appendChild(b);
    });
}

function setLanguage(code){

    if (!LANGS[code]) return;

    if (listening && recognition) recognition.stop();

    currentLang = code;

    try {
        localStorage.setItem("vatsos-lang", code);
    } catch (e) {}

    applyLanguage();
}

function openLanguage(){

    const win = document.getElementById("languageWindow");

    win.style.display = "block";

    bringToFront(win);
}

function closeLanguage(){
    document.getElementById("languageWindow").style.display = "none";
}


/* ===== Notes with voice typing ===== */

let recognition = null;
let listening = false;

function setMicLabel(){

    const b = document.getElementById("micBtn");

    if (!b) return;

    b.textContent = listening
        ? "⏹ " + tr("stopVoice")
        : "🎤 " + tr("startVoice");

    b.classList.toggle("recording", listening);
}

function setNotesStatus(text, clearAfter){

    const s = document.getElementById("notesStatus");

    s.textContent = text;

    if (clearAfter) {
        setTimeout(() => {
            if (s.textContent === text) s.textContent = "";
        }, clearAfter);
    }
}

function openNotes(){

    showApp("notesWindow");

    try {
        const saved = localStorage.getItem("vatsos-notes");
        const box = document.getElementById("notesText");
        if (saved !== null && box.value === "") box.value = saved;
    } catch (e) {}
}

function closeNotes(){

    if (listening && recognition) recognition.stop();

    closeApp("notesWindow");
}

function saveNotes(){

    try {
        localStorage.setItem(
            "vatsos-notes",
            document.getElementById("notesText").value
        );
        setNotesStatus(tr("saved"), 2000);
    } catch (e) {}
}

function clearNotes(){
    document.getElementById("notesText").value = "";
}

function toggleVoice(){

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SR) {
        setNotesStatus(tr("unsupported"));
        return;
    }

    if (listening) {
        recognition.stop();
        return;
    }

    const box = document.getElementById("notesText");

    let base = box.value;

    if (base && !/\s$/.test(base)) base += " ";

    recognition = new SR();
    recognition.lang = LANGS[currentLang].voice;
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onstart = () => {
        listening = true;
        setMicLabel();
        setNotesStatus("🎙 " + LANGS[currentLang].name + " (" + recognition.lang + ")");
    };

    recognition.onresult = (event) => {

        let finals = "";
        let interim = "";

        for (let i = 0; i < event.results.length; i++) {

            const text = event.results[i][0].transcript;

            if (event.results[i].isFinal) finals += text;
            else interim += text;
        }

        box.value = base + finals + interim;
    };

    recognition.onerror = (event) => {
        setNotesStatus("⚠ " + event.error);
    };

    recognition.onend = () => {
        listening = false;
        setMicLabel();
        if (document.getElementById("notesStatus").textContent.startsWith("🎙")) {
            setNotesStatus("");
        }
    };

    recognition.start();
}


setTimeout(() => {

    document.getElementById("boot").style.display = "none";

    document.getElementById("desktop").style.display = "flex";

}, 4000);


function updateClock(){

    let now = new Date();

    let loc = LANGS[currentLang].voice;

    let time = now.toLocaleTimeString(loc, {
        hour: "2-digit",
        minute: "2-digit"
    });

    let date = now.toLocaleDateString(loc, {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

    document.getElementById("clock").innerText = time + "  |  " + date;
}

updateClock();

setInterval(updateClock,1000);

applyLanguage();


function toggleProfile(){

    document.getElementById("profileCard").style.display = "none";

    openProfile();

}


function openBrowser(){

    showApp("browserWindow");

}


function openYT(){

    window.open(
        "https://www.youtube.com/@VatsVerse",
        "_blank"
    );

}


function openPaint(){

    showApp("paintWindow");

}

const canvas =
document.getElementById("paintCanvas");

const ctx =
canvas.getContext("2d");

/* ----- paint tool state ----- */

let paintTool = "pen";

const paintSizes = { pen: 2, eraser: 20 };

let drawing = false;
let lastX = 0;
let lastY = 0;
let rainbowHue = 0;
let strokePoints = [];
let strokeSnapshot = null;

function isEraser(tool){
    return tool === "eraser" || tool === "squareEraser";
}

function sizeGroup(){
    return isEraser(paintTool) ? "eraser" : "pen";
}

function currentSize(){
    return parseInt(document.getElementById("paintSize").value, 10);
}

const PALETTE = [
    "#000000", "#ffffff", "#7f7f7f", "#c3c3c3", "#8b0000", "#ff3b30",
    "#ff9500", "#ffcc00", "#a2845e", "#34c759", "#006400", "#00c7be",
    "#20d9ff", "#007aff", "#00008b", "#5856d6", "#af52de", "#ff2d92"
];

const undoStack = [];
const redoStack = [];
const MAX_UNDO = 15;

function setPaintTool(tool){

    paintTool = tool;

    const slider = document.getElementById("paintSize");

    slider.value = paintSizes[sizeGroup()];

    document.getElementById("paintSizeVal").textContent = slider.value;

    document.querySelectorAll(".toolBtn").forEach(b => {
        b.classList.toggle("active", b.dataset.tool === tool);
    });

    updateSizePreview();

}

document.getElementById("paintSize").addEventListener("input", () => {

    const v = currentSize();

    paintSizes[sizeGroup()] = v;

    document.getElementById("paintSizeVal").textContent = v;

    updateSizePreview();
});

function paintColor(){
    return document.getElementById("paintColor").value;
}

function setPaintColor(hex){

    document.getElementById("paintColor").value = hex;

    document.querySelectorAll(".swatch").forEach(s => {
        s.classList.toggle("active", s.dataset.color === hex.toLowerCase());
    });

    /* picking a color while erasing switches back to the pen */
    if (isEraser(paintTool)) {
        setPaintTool("pen");
    } else {
        updateSizePreview();
    }
}

function updateSizePreview(){

    const p = document.getElementById("sizePreview");

    if (!p) return;

    const mult = { marker: 1.5, highlighter: 3 }[paintTool] || 1;
    const d = Math.max(2, Math.min(currentSize() * mult, 74));

    p.style.width = d + "px";
    p.style.height = d + "px";
    p.style.boxSizing = "border-box";

    if (isEraser(paintTool)) {

        p.style.background = "transparent";
        p.style.border = "2px dashed #888";
        p.style.borderRadius = paintTool === "squareEraser" ? "0" : "50%";
        p.style.opacity = 1;

    } else {

        p.style.border = "none";
        p.style.borderRadius = paintTool === "marker" ? "2px" : "50%";
        p.style.background = paintTool === "rainbow"
            ? "conic-gradient(red, yellow, lime, cyan, blue, magenta, red)"
            : paintColor();
        p.style.opacity = paintTool === "highlighter" ? 0.4 : 1;
    }
}

(function(){

    const box = document.getElementById("paintSwatches");

    PALETTE.forEach(c => {

        const b = document.createElement("button");

        b.className = "swatch";
        b.dataset.color = c;
        b.style.background = c;
        b.title = c;
        b.onclick = () => setPaintColor(c);

        box.appendChild(b);
    });

    document.getElementById("paintColor").addEventListener("input", (e) => {
        setPaintColor(e.target.value);
    });

    setPaintColor("#000000");
})();

/* ----- undo / redo / clear / save ----- */

function snapshot(){
    return ctx.getImageData(0, 0, canvas.width, canvas.height);
}

function pushUndo(snap){

    undoStack.push(snap);

    if (undoStack.length > MAX_UNDO) undoStack.shift();

    redoStack.length = 0;
}

function restoreSnapshot(img){

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.putImageData(img, 0, 0);
}

function paintUndo(){

    if (!undoStack.length) return;

    redoStack.push(snapshot());

    restoreSnapshot(undoStack.pop());
}

function paintRedo(){

    if (!redoStack.length) return;

    undoStack.push(snapshot());

    restoreSnapshot(redoStack.pop());
}

function clearPaint(){

    pushUndo(snapshot());

    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function savePaint(){

    const t = document.createElement("canvas");

    t.width = canvas.width;
    t.height = canvas.height;

    const c = t.getContext("2d");

    c.fillStyle = "#ffffff";
    c.fillRect(0, 0, t.width, t.height);
    c.drawImage(canvas, 0, 0);

    const a = document.createElement("a");

    a.download = "painting.png";
    a.href = t.toDataURL("image/png");
    a.click();
}

document.addEventListener("keydown", (e) => {

    const win = document.getElementById("paintWindow");

    if (win.style.display !== "flex") return;

    if (!(e.ctrlKey || e.metaKey)) return;

    if (e.target.tagName === "TEXTAREA") return;

    const k = e.key.toLowerCase();

    if (k === "z" && !e.shiftKey) {
        e.preventDefault();
        paintUndo();
    } else if (k === "y" || (k === "z" && e.shiftKey)) {
        e.preventDefault();
        paintRedo();
    }
});

/* keep the canvas the same size as its area (drawing is preserved) */
const paintArea = document.getElementById("paintArea");

function fitPaintCanvas(){

    const w = Math.floor(paintArea.clientWidth);
    const h = Math.floor(paintArea.clientHeight);

    if (w < 20 || h < 20) return;

    if (w === canvas.width && h === canvas.height) return;

    const copy = document.createElement("canvas");

    copy.width = canvas.width;
    copy.height = canvas.height;

    copy.getContext("2d").drawImage(canvas, 0, 0);

    canvas.width = w;
    canvas.height = h;

    ctx.drawImage(copy, 0, 0);
}

if (window.ResizeObserver) {
    new ResizeObserver(fitPaintCanvas).observe(paintArea);
}

function resetCtx(){

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = paintColor();
    ctx.fillStyle = paintColor();
    ctx.lineWidth = currentSize();
}

/* draw one segment (or a single dot when from == to) */
function drawSegment(x1, y1, x2, y2){

    const size = currentSize();
    const dist = Math.hypot(x2 - x1, y2 - y1);

    resetCtx();

    switch (paintTool) {

        case "pencil":
            ctx.lineWidth = Math.max(1, size * 0.6);
            ctx.globalAlpha = 0.85;
            strokeLine(x1, y1, x2, y2);
            break;

        case "marker":
            ctx.lineCap = "square";
            ctx.lineWidth = size * 1.5;
            strokeLine(x1, y1, x2, y2);
            break;

        case "brush":
            ctx.shadowColor = paintColor();
            ctx.shadowBlur = size * 0.8;
            strokeLine(x1, y1, x2, y2);
            break;

        case "rainbow":
            rainbowHue = (rainbowHue + 4) % 360;
            ctx.strokeStyle = "hsl(" + rainbowHue + ",90%,50%)";
            strokeLine(x1, y1, x2, y2);
            break;

        case "spray": {
            const step = Math.max(2, size / 3);
            const n = Math.max(1, Math.ceil(dist / step));
            const radius = size * 1.5;
            const dots = Math.max(4, Math.round(size * 1.2));

            for (let i = 0; i <= n; i++) {

                const cx = x1 + (x2 - x1) * (i / n);
                const cy = y1 + (y2 - y1) * (i / n);

                for (let d = 0; d < dots; d++) {

                    const a = Math.random() * Math.PI * 2;
                    const r = Math.sqrt(Math.random()) * radius;

                    ctx.fillRect(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1, 1);
                }
            }
            break;
        }

        case "dotted": {
            const gap = Math.max(4, size * 2);
            const n = Math.max(1, Math.floor(dist / gap));

            for (let i = 0; i <= n; i++) {

                const cx = x1 + (x2 - x1) * (i / n);
                const cy = y1 + (y2 - y1) * (i / n);

                ctx.beginPath();
                ctx.arc(cx, cy, size / 2, 0, Math.PI * 2);
                ctx.fill();
            }
            break;
        }

        case "eraser":
            ctx.globalCompositeOperation = "destination-out";
            ctx.lineWidth = size;
            strokeLine(x1, y1, x2, y2);
            break;

        case "squareEraser": {
            const step = Math.max(1, size / 4);
            const n = Math.max(1, Math.ceil(dist / step));

            for (let i = 0; i <= n; i++) {

                const cx = x1 + (x2 - x1) * (i / n);
                const cy = y1 + (y2 - y1) * (i / n);

                ctx.clearRect(cx - size / 2, cy - size / 2, size, size);
            }
            break;
        }

        default: /* pen */
            strokeLine(x1, y1, x2, y2);
    }
}

function strokeLine(x1, y1, x2, y2){

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    /* a zero-length round-capped line still leaves a dot */
    if (x1 === x2 && y1 === y2) {
        ctx.beginPath();
        ctx.arc(x1, y1, ctx.lineWidth / 2, 0, Math.PI * 2);
        ctx.fill();
    }
}

/* highlighter: redrawn as one path so overlaps don't darken */
function drawHighlighter(){

    ctx.putImageData(strokeSnapshot, 0, 0);

    resetCtx();

    ctx.globalAlpha = 0.3;
    ctx.lineWidth = currentSize() * 3;
    ctx.lineCap = "butt";

    ctx.beginPath();
    ctx.moveTo(strokePoints[0].x, strokePoints[0].y);

    for (let i = 1; i < strokePoints.length; i++) {
        ctx.lineTo(strokePoints[i].x, strokePoints[i].y);
    }

    ctx.stroke();
}

canvas.addEventListener("pointerdown", (event) => {

    drawing = true;

    canvas.setPointerCapture(event.pointerId);

    lastX = event.offsetX;
    lastY = event.offsetY;

    const before = snapshot();

    pushUndo(before);

    if (paintTool === "highlighter") {

        strokeSnapshot = before;
        strokePoints = [{ x: lastX, y: lastY }, { x: lastX + 0.1, y: lastY }];

        drawHighlighter();

    } else {

        drawSegment(lastX, lastY, lastX, lastY);
    }
});

canvas.addEventListener("pointermove", draw);

function stopDrawing(){
    drawing = false;
    strokeSnapshot = null;
    strokePoints = [];
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

function draw(event){

    if(!drawing){

        return;

    }

    const x = event.offsetX;
    const y = event.offsetY;

    if (paintTool === "highlighter") {

        strokePoints.push({ x: x, y: y });

        drawHighlighter();

    } else {

        drawSegment(lastX, lastY, x, y);
    }

    lastX = x;
    lastY = y;

}


function closePaint(){

    closeApp("paintWindow");

}

function openSettings(){

    showApp("settingsWindow");

}

function closeSettings(){

    closeApp("settingsWindow");

}

/* ===== Deadstop (reaction game, runs in its own frame) ===== */

function focusDeadstop(){

    try {
        document.getElementById("deadstopFrame").contentWindow.focus();
    } catch (e) {}
}

function openDeadstop(){

    const frame = document.getElementById("deadstopFrame");

    /* load the game the first time it is opened */
    if (!frame.getAttribute("src")) {
        frame.src = "deadstop/index.html";
    }

    showApp("deadstopWindow");

    focusDeadstop();
}

function closeDeadstop(){

    closeApp("deadstopWindow");
}

document.getElementById("deadstopFrame").addEventListener("load", focusDeadstop);

/* clicking the window frame/title bar should not steal the SPACE key */
document.getElementById("deadstopWindow").addEventListener("click", () => {
    setTimeout(focusDeadstop, 0);
});

function openDeveloper(){

    const win = document.getElementById("developerWindow");

    win.style.display="block";

    bringToFront(win);

}

function closeDeveloper(){

    document.getElementById(
        "developerWindow"
    ).style.display="none";

}


function openWallpaper(){

    const win = document.getElementById("wallpaperWindow");

    win.style.display = "block";

    bringToFront(win);

}

function closeWallpaper(){

    document.getElementById(
        "wallpaperWindow"
    ).style.display = "none";

}

function setWallpaper(image){

    document.getElementById(
        "desktop"
    ).style.backgroundImage =
    "url('" + image + "')";

}


/* ===== Window stacking + full-screen apps ===== */

let topZ = 10;

function bringToFront(win){
    win.style.zIndex = ++topZ;
}

/* Paint and Notes open full screen, Settings opens at its normal size.
   Every app has minimize + full screen buttons. */

const APPS = {
    paintWindow:    { display: "flex",  icon: "🎨", key: "paint",    full: true  },
    notesWindow:    { display: "block", icon: "📝", key: "notes",    full: true  },
    settingsWindow: { display: "block", icon: "⚙️", key: "settings", full: false },
    deadstopWindow: { display: "flex",  icon: "🎮", key: "deadstop", full: true  }
};

function isFull(win){
    return win.classList.contains("maximized");
}

function setFull(win, on){

    win.classList.toggle("maximized", on);

    const b = win.querySelector(".maxBtn");

    if (b) {
        b.textContent = on ? "❐" : "⬜";
        b.title = on ? "Restore" : "Full screen";
    }
}

function removeChip(id){

    const chip = document.getElementById("chip-" + id);

    if (chip) chip.remove();
}

function showApp(id){

    const win = document.getElementById(id);
    const cfg = APPS[id];

    if (win.dataset.min === "1") {
        restoreApp(id);
        return;
    }

    if (win.style.display === cfg.display) {
        bringToFront(win);
        return;
    }

    win.style.display = cfg.display;

    setFull(win, cfg.full);

    bringToFront(win);
}

function minimizeApp(id){

    const win = document.getElementById(id);
    const cfg = APPS[id];

    win.style.display = "none";
    win.dataset.min = "1";

    removeChip(id);

    const chip = document.createElement("button");

    chip.className = "taskChip";
    chip.id = "chip-" + id;
    chip.textContent = cfg.icon + " " + tr(cfg.key);
    chip.onclick = () => restoreApp(id);

    document.querySelector("#taskbar .left").appendChild(chip);
}

function restoreApp(id){

    const win = document.getElementById(id);

    win.dataset.min = "";
    win.style.display = APPS[id].display;

    removeChip(id);

    bringToFront(win);

    if (id === "deadstopWindow") focusDeadstop();
}

function closeApp(id){

    const win = document.getElementById(id);

    win.style.display = "none";
    win.dataset.min = "";

    removeChip(id);
}

function addWindowControls(id){

    const win = document.getElementById(id);

    if (!win) return;

    const header = win.querySelector(".settingsHeader, .paintHeader");
    const closeBtn = header && header.querySelector(".closeBtn");

    if (!closeBtn) return;

    const wrap = document.createElement("div");
    wrap.className = "winControls";

    const min = document.createElement("button");
    min.className = "winBtn minBtn";
    min.textContent = "—";
    min.title = "Minimize";
    min.onclick = () => minimizeApp(id);

    const max = document.createElement("button");
    max.className = "winBtn maxBtn";
    max.textContent = "⬜";
    max.title = "Full screen";
    max.onclick = () => setFull(win, !isFull(win));

    header.insertBefore(wrap, closeBtn);
    wrap.append(min, max, closeBtn);

    header.addEventListener("dblclick", (e) => {
        if (e.target.closest("button")) return;
        setFull(win, !isFull(win));
    });
}

/* ===== Browser and YouTube: tabbed apps that stay inside the OS ===== */

function createTabbedApp(cfg){

    const win = document.createElement("div");

    win.id = cfg.id;
    win.className = "tabApp";

    win.innerHTML =
        '<div class="settingsHeader">' +
            '<h2>' + cfg.iconHTML + ' <span data-i18n="' + cfg.key + '">' + cfg.name + '</span></h2>' +
            '<button class="closeBtn">✕</button>' +
        '</div>' +
        '<div class="tabBar"><div class="tabList"></div><button class="tabNew" title="New tab">+</button></div>' +
        '<div class="tabTools">' +
            '<button class="tabTool tReload" title="Reload">⟳</button>' +
            '<button class="tabTool tHome" title="Home">⌂</button>' +
            '<input class="tabUrl" type="text" spellcheck="false" placeholder="' + cfg.placeholder + '">' +
            '<button class="tabTool tGo" title="Go">➜</button>' +
            (cfg.switchServer ? '<button class="tabTool tSwitch" title="Page not loading? Try another YouTube server">\u21C4</button>' : '') +
            '<button class="tabTool tOut" title="Open this page in your browser (for sites that block being shown here)">↗</button>' +
        '</div>' +
        '<div class="tabBody"></div>';

    win.querySelector(".closeBtn").onclick = () => closeApp(cfg.id);

    document.getElementById("desktop").appendChild(win);

    const list = win.querySelector(".tabList");
    const body = win.querySelector(".tabBody");
    const url = win.querySelector(".tabUrl");

    let tabs = [];
    let current = null;

    function homeView(tab){

        const h = document.createElement("div");

        h.className = "tabHome";
        h.innerHTML = cfg.homeHTML;

        const input = h.querySelector("input");

        const go = () => { if (input && input.value.trim()) navigate(tab, input.value); };

        if (input) {
            input.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
        }

        h.querySelectorAll("[data-go]").forEach(b => {
            b.onclick = () => navigate(tab, b.dataset.go);
        });

        const goBtn = h.querySelector(".homeGo");

        if (goBtn) goBtn.onclick = go;

        tab.msg = h.querySelector(".homeMsg");

        return h;
    }

    function newTab(startUrl){

        const tab = { src: "", shown: "", frame: null, msg: null };

        tab.home = homeView(tab);
        tab.home.style.display = "none";

        body.appendChild(tab.home);

        tab.el = document.createElement("div");
        tab.el.className = "tabItem";

        tab.label = document.createElement("span");
        tab.label.className = "tabLabel";
        tab.label.textContent = "New tab";

        const x = document.createElement("button");

        x.className = "tabX";
        x.textContent = "✕";
        x.title = "Close tab";
        x.onclick = (e) => { e.stopPropagation(); closeTab(tab); };

        tab.el.append(tab.label, x);
        tab.el.onclick = () => select(tab);

        list.appendChild(tab.el);

        tabs.push(tab);

        select(tab);

        const first = startUrl || cfg.start || "";

        if (first) navigate(tab, first);
    }

    function select(tab){

        current = tab;

        tabs.forEach(t => {

            const on = (t === tab);

            t.el.classList.toggle("active", on);

            if (t.frame) t.frame.style.display = (on && t.src) ? "block" : "none";

            t.home.style.display = (on && !t.src) ? "flex" : "none";
        });

        url.value = tab.src ? tab.shown : "";

        if (!tab.src) {
            const i = tab.home.querySelector("input");
            if (i) setTimeout(() => i.focus(), 0);
        }
    }

    function closeTab(tab){

        const i = tabs.indexOf(tab);

        tab.el.remove();
        tab.home.remove();

        if (tab.frame) tab.frame.remove();

        tabs.splice(i, 1);

        if (!tabs.length) {
            newTab();
            return;
        }

        if (current === tab) select(tabs[Math.max(0, i - 1)]);
    }

    function navigate(tab, text){

        const r = cfg.resolve(text.trim());

        if (r.error) {

            if (tab.msg) tab.msg.textContent = r.error;

            return;
        }

        if (tab.msg) tab.msg.textContent = "";

        tab.src = r.src;
        tab.shown = r.shown;
        tab.label.textContent = r.title;
        tab.label.title = r.shown;

        if (!tab.frame) {

            tab.frame = document.createElement("iframe");

            tab.frame.className = "tabFrame";
            tab.frame.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write");
            tab.frame.setAttribute("allowfullscreen", "");

            body.appendChild(tab.frame);
        }

        tab.frame.src = r.src;

        select(tab);
    }

    win.querySelector(".tabNew").onclick = () => newTab();

    win.querySelector(".tGo").onclick = () => { if (current && url.value.trim()) navigate(current, url.value); };

    url.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && current && url.value.trim()) navigate(current, url.value);
    });

    win.querySelector(".tReload").onclick = () => {
        if (current && current.frame && current.src) current.frame.src = current.src;
    };

    win.querySelector(".tHome").onclick = () => {

        if (!current) return;

        if (cfg.start) {
            navigate(current, cfg.start);
            return;
        }

        current.src = "";
        current.label.textContent = "New tab";

        if (current.frame) current.frame.src = "about:blank";

        select(current);
    };

    win.querySelector(".tOut").onclick = () => {
        if (current && current.src) window.open(current.shown, "_blank", "noopener");
    };

    const sw = win.querySelector(".tSwitch");

    if (sw) {
        sw.onclick = () => {

            cfg.switchServer();

            if (current && current.src) navigate(current, current.shown);
        };
    }

    newTab();
}

function ytId(t){

    if (/^[\w-]{11}$/.test(t)) return { v: t };

    let u;

    try {
        u = new URL(/^https?:\/\//i.test(t) ? t : "https://" + t);
    } catch (e) {
        return null;
    }

    const host = u.hostname.replace(/^www\.|^m\./, "");

    if (!/(^|\.)youtube(-nocookie)?\.com$|^youtu\.be$/.test(host)) return null;

    if (host === "youtu.be") {
        const id = u.pathname.slice(1).split("/")[0];
        return id ? { v: id, list: u.searchParams.get("list") } : null;
    }

    if (u.searchParams.get("v")) return { v: u.searchParams.get("v"), list: u.searchParams.get("list") };

    const m = u.pathname.match(/^\/(shorts|embed|live|v)\/([\w-]{6,})/);

    if (m && m[2] !== "videoseries") return { v: m[2] };

    if (u.searchParams.get("list")) return { list: u.searchParams.get("list") };

    return null;
}

createTabbedApp({
    id: "browserWindow",
    key: "browser",
    name: "Browser",
    iconHTML: "🌐",
    placeholder: "Search or type a web address",
    homeHTML:
        '<h1>🌐</h1>' +
        '<div class="homeSearch"><input type="text" placeholder="Search or type a web address" spellcheck="false"><button class="homeGo">Go</button></div>' +
        '<div class="homeLinks">' +
            '<button data-go="https://en.wikipedia.org">Wikipedia</button>' +
            '<button data-go="https://www.bing.com">Bing</button>' +
            '<button data-go="https://duckduckgo.com">DuckDuckGo</button>' +
            '<button data-go="https://www.google.com">Google</button>' +
        '</div>' +
        '<p class="homeNote">Some sites (like Google) don’t allow themselves to be shown inside other pages. If a page stays blank, press ↗ in the bar above to open just that page in your browser.</p>',
    resolve(t){

        let src;

        if (/^https?:\/\//i.test(t)) src = t;
        else if (/^[^\s]+\.[a-z]{2,}([\/?#].*)?$/i.test(t)) src = "https://" + t;
        else src = "https://www.bing.com/search?q=" + encodeURIComponent(t);

        let title = t;

        try { title = new URL(src).hostname.replace(/^www\./, ""); } catch (e) {}

        return { src: src, shown: src, title: title };
    }
});

/* YouTube itself can't be shown inside another page, so the YouTube app uses
   Invidious (an open YouTube viewer). The arrow button tries the next server. */
const YT_SERVERS = ["https://yewtu.be", "https://inv.nadeko.net", "https://invidious.nerdvpn.de"];

let ytServer = 0;

try {
    ytServer = Math.min(YT_SERVERS.length - 1, parseInt(localStorage.getItem("vatsos-yt-server") || "0", 10) || 0);
} catch (e) {}

createTabbedApp({
    id: "youtubeWindow",
    key: "youtube",
    name: "YouTube",
    iconHTML: '<img src="youtube-logo.png" class="appLogo hdrLogo" alt="">',
    placeholder: "Search YouTube or paste a video link",
    switchServer(){

        ytServer = (ytServer + 1) % YT_SERVERS.length;

        try { localStorage.setItem("vatsos-yt-server", String(ytServer)); } catch (e) {}
    },
    homeHTML:
        '<img src="youtube-logo.png" class="homeLogo" alt="">' +
        '<div class="homeSearch"><input type="text" placeholder="Search YouTube or paste a video link" spellcheck="false"><button class="homeGo">Go</button></div>' +
        '<p class="homeMsg"></p>' +
        '<p class="homeNote">Search, or paste a video, playlist or channel link. If a page stays blank, press \u21C4 in the bar above to try another server.</p>',
    resolve(t){

        const base = YT_SERVERS[ytServer];

        if (t === "youtube.com" || t === "https://www.youtube.com" || t === "https://www.youtube.com/") {
            return { src: base + "/", shown: "https://www.youtube.com", title: "YouTube" };
        }

        const r = ytId(t);

        if (r) {

            const q = r.v
                ? "/watch?v=" + encodeURIComponent(r.v) + (r.list ? "&list=" + encodeURIComponent(r.list) : "")
                : "/playlist?list=" + encodeURIComponent(r.list);

            return {
                src: base + q,
                shown: "https://www.youtube.com" + q,
                title: r.v ? "Video" : "Playlist"
            };
        }

        /* channel links such as youtube.com/@VatsVerse */
        try {

            const u = new URL(/^https?:\/\//i.test(t) ? t : "https://" + t);

            if (/(^|\.)youtube\.com$/.test(u.hostname) && /^\/(@|channel\/|c\/|user\/)/.test(u.pathname)) {
                return { src: base + u.pathname, shown: "https://www.youtube.com" + u.pathname, title: decodeURIComponent(u.pathname.split("/").filter(Boolean).pop() || "Channel") };
            }

        } catch (e) {}

        /* anything else is a search */
        return {
            src: base + "/search?q=" + encodeURIComponent(t),
            shown: "https://www.youtube.com/results?search_query=" + encodeURIComponent(t),
            title: t.length > 18 ? t.slice(0, 18) + "\u2026" : t
        };
    }
});

APPS.browserWindow = { display: "flex", icon: "🌐", key: "browser", full: true };
APPS.youtubeWindow = { display: "flex", icon: "▶️", key: "youtube", full: true };

/* ===== Profile window (profile info + file explorer) ===== */

(function(){

    const win = document.createElement("div");

    win.id = "profileWindow";
    win.className = "profileApp";

    win.innerHTML =
        '<div class="settingsHeader">' +
            '<h2>👤 <span data-i18n="Profile">Profile</span></h2>' +
            '<button class="closeBtn">✕</button>' +
        '</div>' +
        '<div class="pfTabs">' +
            '<button class="pfTab active" data-tab="info">👤 Profile</button>' +
            '<button class="pfTab" data-tab="files">📁 Files</button>' +
        '</div>' +
        '<div class="pfBody">' +
            '<div class="pfPane" id="pfInfo"></div>' +
            '<div class="pfPane" id="pfFiles" style="display:none"></div>' +
        '</div>';

    win.querySelector(".closeBtn").onclick = () => closeApp("profileWindow");

    document.getElementById("desktop").appendChild(win);

    const info = win.querySelector("#pfInfo");
    const files = win.querySelector("#pfFiles");

    /* ---------- tabs ---------- */

    function showTab(name){

        win.querySelectorAll(".pfTab").forEach(b => b.classList.toggle("active", b.dataset.tab === name));

        info.style.display = name === "info" ? "flex" : "none";
        files.style.display = name === "files" ? "flex" : "none";

        if (name === "info") renderInfo();
        if (name === "files") profileFiles.render();
    }

    win.querySelectorAll(".pfTab").forEach(b => { b.onclick = () => showTab(b.dataset.tab); });

    /* ---------- profile tab ---------- */

    function renderInfo(){

        const fsCount = countFiles(loadFs());

        info.innerHTML =
            '<div class="pfCard">' +
                '<img src="Yt Channel Logo.png" class="pfAvatar" alt="">' +
                '<div class="pfWho">' +
                    '<h3>User</h3>' +
                    '<p>#User-#$@2</p>' +
                    '<small>' + tr("guest") + '</small>' +
                '</div>' +
            '</div>' +
            '<div class="pfGrid">' +
                '<div><b>' + LANGS[currentLang].name + '</b><span>Language</span></div>' +
                '<div><b>LinguaOS 1.0</b><span>Version</span></div>' +
                '<div><b>' + fsCount + '</b><span>Files saved</span></div>' +
                '<div><b>5</b><span>Apps installed</span></div>' +
            '</div>' +
            '<div class="pfActions">' +
                '<button class="pfBtn" id="pfGoFiles">📁 Open Files</button>' +
                '<button class="pfBtn" id="pfGoSettings">⚙️ ' + tr("settings") + '</button>' +
            '</div>';

        info.querySelector("#pfGoFiles").onclick = () => showTab("files");
        info.querySelector("#pfGoSettings").onclick = () => openSettings();
    }

    /* ---------- tiny file system kept in localStorage ---------- */

    const FS_KEY = "vatsos-fs";

    function defaultFs(){

        return {
            type: "folder",
            children: {
                "Desktop": { type: "folder", children: {} },
                "Documents": { type: "folder", children: {
                    "Welcome.txt": { type: "file", content: "Welcome to LinguaOS!\n\nThis is your Files app. Create folders and text files, rename them, and open them with a double-click." }
                } },
                "Pictures": { type: "folder", children: {
                    "Wallpaper 1.jpg": { type: "image", src: "wallpaper1.jpg" },
                    "Wallpaper 2.jpg": { type: "image", src: "wallpaper2.jpg" },
                    "Wallpaper 3.jpg": { type: "image", src: "wallpaper3.jpg" },
                    "LinguaOS.jpg": { type: "image", src: "wallpaper4.jpg" },
                    "Waves.jpg": { type: "image", src: "wallpaper5.jpg" },
                    "LinguaOS logo.png": { type: "image", src: "LinguaOS-logo.png" }
                } },
                "Downloads": { type: "folder", children: {} },
                "Music": { type: "folder", children: {} }
            }
        };
    }

    function loadFs(){

        try {
            const raw = localStorage.getItem(FS_KEY);
            if (raw) return JSON.parse(raw);
        } catch (e) {}

        return defaultFs();
    }

    let fs = loadFs();

    function saveFs(){

        try { localStorage.setItem(FS_KEY, JSON.stringify(fs)); } catch (e) {}

        explorers.forEach(x => { if (!x.editing()) x.render(); });

        if (typeof window.refreshDesktopItems === "function") window.refreshDesktopItems();
    }

    function countFiles(node){

        let n = 0;

        Object.values(node.children || {}).forEach(c => {
            n += c.type === "folder" ? countFiles(c) : 1;
        });

        return n;
    }

    /* the Notes app's saved note shows up as Documents/Notes.txt */
    function syncNotes(){

        let saved = null;

        try { saved = localStorage.getItem("vatsos-notes"); } catch (e) {}

        if (saved === null) return;

        const docs = fs.children["Documents"];

        if (!docs) return;

        const f = docs.children["Notes.txt"];

        if (f && f.fromNotes && f.content === saved) return;

        if (!f || f.fromNotes) {
            docs.children["Notes.txt"] = { type: "file", content: saved, fromNotes: true };
            saveFs();
        }
    }

    /* ---------- explorer (used by the Profile window and the File Explorer app) ---------- */

    const explorers = [];

    function createExplorer(files){


        let path = [];          /* e.g. ["Documents"] */
        let selected = null;
        let openFile = null;    /* name of the file open in the editor / viewer */

        const ICON = { folder: "📁", file: "📄", image: "🖼️" };

        function dirNode(p){

            let n = fs;

            for (const part of p) {

                if (!n.children[part]) return null;

                n = n.children[part];
            }

            return n;
        }

        function renderFiles(){

            syncNotes();

            let dir = dirNode(path);

            if (!dir) { path = []; dir = fs; }

            const places = Object.keys(fs.children).filter(k => fs.children[k].type === "folder");

            const side = places.map(p =>
                '<button class="fxPlace' + (path[0] === p ? ' active' : '') + '" data-place="' + p + '">' +
                    ICON.folder + ' ' + p +
                '</button>'
            ).join("");

            const crumbs = ['<button class="fxCrumb" data-i="-1">This PC</button>']
                .concat(path.map((p, i) => '<span>›</span><button class="fxCrumb" data-i="' + i + '">' + esc(p) + '</button>'))
                .join("");

            let main;

            if (openFile && dir.children[openFile]) {

                const f = dir.children[openFile];

                if (f.type === "image") {

                    main =
                        '<div class="fxView"><div class="fxViewBar"><button class="pfBtn" id="fxBack">← Back</button><b>' + esc(openFile) + '</b></div>' +
                        '<div class="fxImg"><img src="' + esc(f.src) + '" alt=""></div></div>';

                } else {

                    main =
                        '<div class="fxView"><div class="fxViewBar"><button class="pfBtn" id="fxBack">← Back</button><b>' + esc(openFile) + '</b>' +
                        '<button class="pfBtn pfPrimary" id="fxSave">💾 Save</button><span id="fxSaved"></span></div>' +
                        '<textarea id="fxText" spellcheck="false"></textarea></div>';
                }

            } else {

                openFile = null;

                const items = Object.keys(dir.children)
                    .sort((a, b) => {
                        const fa = dir.children[a].type === "folder", fb = dir.children[b].type === "folder";
                        return fa === fb ? a.localeCompare(b) : (fa ? -1 : 1);
                    })
                    .map(name =>
                        '<div class="fxItem' + (selected === name ? ' sel' : '') + '" data-name="' + esc(name) + '">' +
                            '<div class="fxIco">' + ICON[dir.children[name].type] + '</div>' +
                            '<div class="fxName">' + esc(name) + '</div>' +
                        '</div>'
                    ).join("");

                main =
                    '<div class="fxGrid" id="fxGrid">' +
                        (items || '<p class="fxEmpty">This folder is empty</p>') +
                    '</div>';
            }

            files.innerHTML =
                '<div class="fxSide">' + side + '</div>' +
                '<div class="fxMain">' +
                    '<div class="fxBar">' +
                        '<button class="fxTool" id="fxUp" title="Up">↑</button>' +
                        '<div class="fxPath">' + crumbs + '</div>' +
                        '<button class="fxTool" id="fxNewFolder" title="New folder">📁+</button>' +
                        '<button class="fxTool" id="fxNewFile" title="New text file">📄+</button>' +
                        '<button class="fxTool" id="fxRename" title="Rename">✏️</button>' +
                        '<button class="fxTool" id="fxDelete" title="Delete">🗑</button>' +
                    '</div>' +
                    main +
                '</div>';

            wire(dir);
        }

        function esc(t){

            return String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
        }

        function uniqueName(dir, base, ext){

            let name = base + (ext || "");
            let i = 2;

            while (dir.children[name]) name = base + " (" + (i++) + ")" + (ext || "");

            return name;
        }

        function wire(dir){

            files.querySelectorAll(".fxPlace").forEach(b => {
                b.onclick = () => { path = [b.dataset.place]; selected = null; openFile = null; renderFiles(); };
            });

            files.querySelectorAll(".fxCrumb").forEach(b => {
                b.onclick = () => { path = path.slice(0, parseInt(b.dataset.i, 10) + 1); selected = null; openFile = null; renderFiles(); };
            });

            files.querySelector("#fxUp").onclick = () => {

                if (openFile) { openFile = null; renderFiles(); return; }

                path.pop();
                selected = null;
                renderFiles();
            };

            const back = files.querySelector("#fxBack");

            if (back) back.onclick = () => { openFile = null; renderFiles(); };

            const text = files.querySelector("#fxText");

            if (text) {

                text.value = dir.children[openFile].content || "";

                files.querySelector("#fxSave").onclick = () => {

                    const f = dir.children[openFile];

                    f.content = text.value;

                    /* editing the synced note also updates the Notes app */
                    if (f.fromNotes) {
                        try { localStorage.setItem("vatsos-notes", text.value); } catch (e) {}
                    }

                    saveFs();

                    const s = files.querySelector("#fxSaved");

                    s.textContent = "Saved ✓";

                    setTimeout(() => { s.textContent = ""; }, 1500);
                };
            }

            files.querySelectorAll(".fxItem").forEach(el => {

                el.onclick = () => {
                    selected = el.dataset.name;
                    files.querySelectorAll(".fxItem").forEach(x => x.classList.toggle("sel", x === el));
                };

                el.ondblclick = () => {

                    const name = el.dataset.name;
                    const node = dir.children[name];

                    selected = null;

                    if (node.type === "folder") path.push(name);
                    else openFile = name;

                    renderFiles();
                };
            });

            const grid = files.querySelector("#fxGrid");

            if (grid) {
                grid.onclick = (e) => {
                    if (e.target === grid) { selected = null; renderFiles(); }
                };
            }

            const inRoot = path.length === 0;

            files.querySelector("#fxNewFolder").onclick = () => {

                if (inRoot) return flash("Open a folder first");

                const name = uniqueName(dir, "New folder");

                dir.children[name] = { type: "folder", children: {} };

                saveFs();
                selected = name;
                renderFiles();
            };

            files.querySelector("#fxNewFile").onclick = () => {

                if (inRoot) return flash("Open a folder first");

                const name = uniqueName(dir, "New file", ".txt");

                dir.children[name] = { type: "file", content: "" };

                saveFs();
                selected = name;
                renderFiles();
            };

            files.querySelector("#fxRename").onclick = () => {

                if (!selected || !dir.children[selected]) return flash("Select something first");

                const next = prompt("New name:", selected);

                if (!next || !next.trim() || next === selected) return;

                const clean = next.trim().replace(/[\/\\]/g, "-");

                if (dir.children[clean]) return flash("That name already exists");

                dir.children[clean] = dir.children[selected];

                delete dir.children[selected];

                selected = clean;

                saveFs();
                renderFiles();
            };

            files.querySelector("#fxDelete").onclick = () => {

                if (!selected || !dir.children[selected]) return flash("Select something first");

                if (!confirm("Delete “" + selected + "”?")) return;

                delete dir.children[selected];

                selected = null;

                saveFs();
                renderFiles();
            };
        }

        function flash(msg){

            const b = files.querySelector(".fxBar");

            if (!b) return;

            let t = files.querySelector(".fxFlash");

            if (!t) {
                t = document.createElement("div");
                t.className = "fxFlash";
                files.querySelector(".fxMain").appendChild(t);
            }

            t.textContent = msg;

            clearTimeout(t._h);

            t._h = setTimeout(() => t.remove(), 1600);
        }


        const api = {
            render: renderFiles,
            editing: () => !!openFile,
            goTo(parts, file){ path = parts.slice(); selected = null; openFile = file || null; }
        };

        explorers.push(api);

        return api;
    }

    /* what is inside Desktop is also shown on the home screen */
    window.getDesktopNode = function(){
        return fs.children["Desktop"] || null;
    };

    /* the separate File Explorer app */

    const exWin = document.createElement("div");

    exWin.id = "explorerWindow";
    exWin.className = "profileApp";

    exWin.innerHTML =
        '<div class="settingsHeader">' +
            '<h2>\uD83D\uDCC1 <span data-i18n="File Explorer">File Explorer</span></h2>' +
            '<button class="closeBtn">\u2715</button>' +
        '</div>' +
        '<div class="pfBody"><div class="pfPane" id="exFiles" style="display:flex"></div></div>';

    exWin.querySelector(".closeBtn").onclick = () => closeApp("explorerWindow");

    document.getElementById("desktop").appendChild(exWin);

    const appFiles = createExplorer(exWin.querySelector("#exFiles"));

    window.openExplorer = function(parts, file){

        showApp("explorerWindow");

        if (parts) appFiles.goTo(parts, file);

        appFiles.render();
    };

    /* clicking something that lives on the desktop opens it in File Explorer */
    window.openInFiles = function(name){

        const d = fs.children["Desktop"];
        const n = d && d.children[name];

        if (!n) return;

        if (n.type === "folder") window.openExplorer(["Desktop", name]);
        else window.openExplorer(["Desktop"], name);
    };

    const profileFiles = createExplorer(files);

    window.openProfile = function(){

        showApp("profileWindow");

        showTab("info");
    };

    APPS.profileWindow = { display: "flex", icon: "👤", key: "Profile", full: false };
    APPS.explorerWindow = { display: "flex", icon: "📁", key: "File Explorer", full: false };

})();

/* ===== Files saved in "Desktop" show up on the home screen ===== */

(function(){

    const desktop = document.getElementById("desktop");
    const appBox = document.getElementById("desktopIcons");

    if (!desktop || !appBox) return;

    const layer = document.createElement("div");

    layer.id = "desktopFiles";

    appBox.insertAdjacentElement("afterend", layer);

    const slot = document.createElement("div");

    slot.className = "iconSlot";
    slot.style.display = "none";

    layer.appendChild(slot);

    const POS_KEY = "vatsos-desktop-pos";

    let pos = {};

    try { pos = JSON.parse(localStorage.getItem(POS_KEY) || "{}"); } catch (e) {}

    let cellW = 0;
    let cellH = 0;
    let maxCol = 0;
    let maxRow = 0;
    let placed = {};      /* name -> { col, row } */

    function savePos(){

        try { localStorage.setItem(POS_KEY, JSON.stringify(pos)); } catch (e) {}
    }

    function measure(){

        const first = appBox.querySelector(".desktopIcon");

        if (!first || !first.offsetWidth) return false;

        const gap = parseFloat(getComputedStyle(appBox).rowGap) || 20;

        cellW = first.offsetWidth + gap;
        cellH = first.offsetHeight + gap;

        const r = appBox.getBoundingClientRect();

        maxCol = Math.max(0, Math.floor((window.innerWidth - r.left) / cellW) - 1);
        maxRow = Math.max(0, Math.floor((window.innerHeight - 50 - r.top) / cellH) - 1);

        return true;
    }

    function appCells(){

        return (typeof window.appIconCells === "function") ? window.appIconCells() : [];
    }

    function isTaken(col, row, except){

        if (appCells().some(c => c && c.col === col && c.row === row)) return true;

        return Object.keys(placed).some(n => n !== except && placed[n].col === col && placed[n].row === row);
    }

    function nearestFree(want, except){

        const w = {
            col: Math.max(0, Math.min(want.col, maxCol)),
            row: Math.max(0, Math.min(want.row, maxRow))
        };

        if (!isTaken(w.col, w.row, except)) return w;

        let best = null;
        let bestDist = Infinity;

        for (let c = 0; c <= maxCol; c++) {
            for (let r = 0; r <= maxRow; r++) {

                if (isTaken(c, r, except)) continue;

                const d = (c - w.col) * (c - w.col) + (r - w.row) * (r - w.row);

                if (d < bestDist) { bestDist = d; best = { col: c, row: r }; }
            }
        }

        return best || w;
    }

    function firstFree(except){

        for (let c = 0; c <= maxCol; c++) {
            for (let r = 0; r <= maxRow; r++) {
                if (!isTaken(c, r, except)) return { col: c, row: r };
            }
        }

        return { col: 0, row: 0 };
    }

    const ICON = { folder: "📁", file: "📄", image: "🖼️" };

    let dragging = false;

    function render(){

        if (dragging || !measure()) return;

        const node = typeof window.getDesktopNode === "function" ? window.getDesktopNode() : null;
        const kids = node ? node.children : {};
        const names = Object.keys(kids);

        /* forget positions of things that no longer exist */
        Object.keys(pos).forEach(n => { if (!kids[n]) delete pos[n]; });

        placed = {};

        names.forEach(n => {

            const want = pos[n];

            const cell = (want && !isTaken(want.col, want.row, n) && want.col <= maxCol && want.row <= maxRow)
                ? want
                : firstFree(n);

            placed[n] = { col: cell.col, row: cell.row };
            pos[n] = placed[n];
        });

        savePos();

        layer.querySelectorAll(".deskItem").forEach(x => x.remove());

        names.forEach(n => {

            const el = document.createElement("div");

            el.className = "desktopIcon deskItem";
            el.dataset.name = n;
            el.style.left = (placed[n].col * cellW) + "px";
            el.style.top = (placed[n].row * cellH) + "px";

            const ico = document.createElement("div");

            ico.className = "deskIco";
            ico.textContent = ICON[kids[n].type] || ICON.file;

            const label = document.createElement("span");

            label.textContent = n;

            el.append(ico, label);

            attach(el, n);

            layer.appendChild(el);
        });
    }

    function attach(el, name){

        el.addEventListener("pointerdown", (e) => {

            if (e.button !== undefined && e.button !== 0) return;

            const sx = e.clientX;
            const sy = e.clientY;
            const l0 = parseFloat(el.style.left);
            const t0 = parseFloat(el.style.top);

            let moved = false;

            e.preventDefault();

            dragging = true;

            try { el.setPointerCapture(e.pointerId); } catch (err) {}

            const onMove = (ev) => {

                const dx = ev.clientX - sx;
                const dy = ev.clientY - sy;

                if (!moved && Math.hypot(dx, dy) < 5) return;

                moved = true;

                el.classList.add("dragging");

                el.style.left = (l0 + dx) + "px";
                el.style.top = (t0 + dy) + "px";

                /* outline where it will land, like the app icons */
                const t = nearestFree({
                    col: Math.round(parseFloat(el.style.left) / cellW),
                    row: Math.round(parseFloat(el.style.top) / cellH)
                }, name);

                slot.style.display = "block";
                slot.style.left = (t.col * cellW) + "px";
                slot.style.top = (t.row * cellH) + "px";
                slot.style.width = el.offsetWidth + "px";
                slot.style.height = el.offsetHeight + "px";
            };

            const stop = () => {

                window.removeEventListener("pointermove", onMove);
                window.removeEventListener("pointerup", stop);
                window.removeEventListener("pointercancel", stop);

                dragging = false;

                el.classList.remove("dragging");

                slot.style.display = "none";

                /* a plain click opens it, just like the app icons */
                if (!moved) {

                    if (typeof window.openInFiles === "function") window.openInFiles(name);

                    return;
                }

                const want = {
                    col: Math.round(parseFloat(el.style.left) / cellW),
                    row: Math.round(parseFloat(el.style.top) / cellH)
                };

                placed[name] = nearestFree(want, name);

                pos[name] = placed[name];

                savePos();

                el.classList.add("snap");

                setTimeout(() => el.classList.remove("snap"), 200);

                el.style.left = (placed[name].col * cellW) + "px";
                el.style.top = (placed[name].row * cellH) + "px";
            };

            window.addEventListener("pointermove", onMove);
            window.addEventListener("pointerup", stop);
            window.addEventListener("pointercancel", stop);
        });

        el.addEventListener("dragstart", (e) => e.preventDefault());
    }

    window.deskItemCells = () => Object.keys(placed).map(n => placed[n]);

    window.refreshDesktopItems = render;

    if (window.ResizeObserver) new ResizeObserver(render).observe(appBox);

    window.addEventListener("resize", render);

    render();

})();

Object.keys(APPS).forEach(addWindowControls);


/* ===== Draggable desktop icons (snap to a Windows-style block grid) ===== */

(function(){

    const box = document.getElementById("desktopIcons");

    if (!box) return;

    const icons = Array.from(box.querySelectorAll(".desktopIcon"));

    const GRID_KEY = "vatsos-icon-grid";

    let saved = {};

    try {
        saved = JSON.parse(localStorage.getItem(GRID_KEY) || "{}");
    } catch (e) {}

    let cells = [];          /* cells[i] = { col, row } for icon i */
    let cellW = 0;
    let cellH = 0;
    let maxCol = 0;
    let maxRow = 0;

    /* the slot outline that shows where the icon will land */
    const slot = document.createElement("div");

    slot.className = "iconSlot";
    slot.style.display = "none";

    box.insertBefore(slot, box.firstChild);

    function measure(){

        const first = icons[0];

        if (!first || !first.offsetWidth) return false;

        const gap = parseFloat(getComputedStyle(box).rowGap) || 20;

        cellW = first.offsetWidth + gap;
        cellH = first.offsetHeight + gap;

        const r = box.getBoundingClientRect();

        maxCol = Math.max(0, Math.floor((window.innerWidth - r.left) / cellW) - 1);
        maxRow = Math.max(0, Math.floor((window.innerHeight - 50 - r.top) / cellH) - 1);

        return true;
    }

    window.appIconCells = () => cells.slice();

    function clampCell(c){
        return {
            col: Math.max(0, Math.min(c.col, maxCol)),
            row: Math.max(0, Math.min(c.row, maxRow))
        };
    }

    function taken(col, row, except){

        if (typeof window.deskItemCells === "function" &&
            window.deskItemCells().some(c => c.col === col && c.row === row)) return true;

        return cells.some((c, i) => i !== except && c && c.col === col && c.row === row);
    }

    /* nearest free cell to the wanted one (rings outward, like Windows) */
    function nearestFree(want, except){

        const w = clampCell(want);

        if (!taken(w.col, w.row, except)) return w;

        const limit = Math.max(maxCol, maxRow) + 1;

        for (let d = 1; d <= limit; d++) {

            let best = null;
            let bestDist = Infinity;

            for (let dc = -d; dc <= d; dc++) {
                for (let dr = -d; dr <= d; dr++) {

                    if (Math.max(Math.abs(dc), Math.abs(dr)) !== d) continue;

                    const c = w.col + dc;
                    const r = w.row + dr;

                    if (c < 0 || r < 0 || c > maxCol || r > maxRow) continue;
                    if (taken(c, r, except)) continue;

                    const dist = dc * dc + dr * dr;

                    if (dist < bestDist) {
                        bestDist = dist;
                        best = { col: c, row: r };
                    }
                }
            }

            if (best) return best;
        }

        return w;
    }

    /* put icon i into its cell (transform is relative to its natural spot) */
    function place(i, animate){

        const icon = icons[i];
        const c = cells[i];

        const dx = c.col * cellW - icon.offsetLeft;
        const dy = c.row * cellH - icon.offsetTop;

        icon.dataset.dx = dx;
        icon.dataset.dy = dy;

        if (animate) {
            icon.classList.add("snap");
            setTimeout(() => icon.classList.remove("snap"), 200);
        }

        icon.style.transform = "translate(" + dx + "px," + dy + "px)";
    }

    function layoutAll(){

        if (!measure()) return;

        cells = [];

        icons.forEach((icon, i) => {

            const want = saved[i] || { col: 0, row: i };

            cells[i] = nearestFree(want, i);
        });

        icons.forEach((icon, i) => place(i, false));
    }

    function saveCells(){

        const out = {};

        cells.forEach((c, i) => { out[i] = c; });

        saved = out;

        try {
            localStorage.setItem(GRID_KEY, JSON.stringify(out));
        } catch (e) {}
    }

    /* the desktop is hidden while booting, so lay out once it gets a size */
    if (window.ResizeObserver) {
        new ResizeObserver(layoutAll).observe(box);
    }

    window.addEventListener("resize", layoutAll);

    layoutAll();

    function cellUnder(i){

        const icon = icons[i];

        return {
            col: Math.round((icon.offsetLeft + parseFloat(icon.dataset.dx || 0)) / cellW),
            row: Math.round((icon.offsetTop + parseFloat(icon.dataset.dy || 0)) / cellH)
        };
    }

    function showSlot(c){

        slot.style.display = "block";
        slot.style.left = (c.col * cellW) + "px";
        slot.style.top = (c.row * cellH) + "px";
        slot.style.width = icons[0].offsetWidth + "px";
        slot.style.height = icons[0].offsetHeight + "px";
    }

    let justDragged = false;

    /* swallow the click that follows a drag so the app doesn't open */
    box.addEventListener("click", (e) => {

        if (justDragged) {
            e.stopPropagation();
            e.preventDefault();
            justDragged = false;
        }

    }, true);

    icons.forEach((icon, i) => {

        icon.addEventListener("pointerdown", (e) => {

            if (e.button !== undefined && e.button !== 0) return;

            if (!measure()) return;

            const startX = e.clientX;
            const startY = e.clientY;
            const baseDx = parseFloat(icon.dataset.dx || 0);
            const baseDy = parseFloat(icon.dataset.dy || 0);
            const rect = icon.getBoundingClientRect();

            let moved = false;
            let target = cells[i];

            icon.setPointerCapture(e.pointerId);

            icon.onpointermove = (ev) => {

                let mx = ev.clientX - startX;
                let my = ev.clientY - startY;

                if (!moved && Math.hypot(mx, my) < 5) return;

                if (!moved) {
                    moved = true;
                    icon.classList.add("dragging");
                }

                /* keep the icon on screen (above the taskbar) */
                mx = Math.max(-rect.left, Math.min(mx, window.innerWidth - rect.right));
                my = Math.max(-rect.top, Math.min(my, window.innerHeight - 50 - rect.bottom));

                icon.dataset.dx = baseDx + mx;
                icon.dataset.dy = baseDy + my;
                icon.style.transform = "translate(" + (baseDx + mx) + "px," + (baseDy + my) + "px)";

                target = nearestFree(cellUnder(i), i);

                showSlot(target);
            };

            const stop = () => {

                icon.onpointermove = null;
                icon.removeEventListener("pointerup", stop);
                icon.removeEventListener("pointercancel", stop);

                slot.style.display = "none";

                if (moved) {

                    icon.classList.remove("dragging");

                    justDragged = true;

                    /* clear the flag if no click follows */
                    setTimeout(() => { justDragged = false; }, 0);

                    cells[i] = target;

                    place(i, true);

                    saveCells();
                }
            };

            icon.addEventListener("pointerup", stop);
            icon.addEventListener("pointercancel", stop);
        });
    });

})();


/* ===== Draggable windows ===== */

function makeDraggable(win){

    const handle = win.querySelector(".settingsHeader, .paintHeader");

    if (!handle) return;

    handle.style.cursor = "move";
    handle.style.touchAction = "none";
    handle.style.userSelect = "none";

    let startX = 0, startY = 0, startLeft = 0, startTop = 0;

    handle.addEventListener("pointerdown", (e) => {

        if (e.target.closest("button")) return;

        if (win.classList.contains("maximized")) return;

        const rect = win.getBoundingClientRect();

        startX = e.clientX;
        startY = e.clientY;
        startLeft = rect.left;
        startTop = rect.top;

        win.style.left = rect.left + "px";
        win.style.top = rect.top + "px";

        handle.setPointerCapture(e.pointerId);

        handle.onpointermove = (ev) => {

            const maxLeft = window.innerWidth - win.offsetWidth;
            const maxTop = window.innerHeight - win.offsetHeight;

            let left = startLeft + (ev.clientX - startX);
            let top = startTop + (ev.clientY - startY);

            left = Math.max(0, Math.min(left, Math.max(0, maxLeft)));
            top = Math.max(0, Math.min(top, Math.max(0, maxTop)));

            win.style.left = left + "px";
            win.style.top = top + "px";
        };

        const stop = () => {
            handle.onpointermove = null;
            handle.removeEventListener("pointerup", stop);
            handle.removeEventListener("pointercancel", stop);
        };

        handle.addEventListener("pointerup", stop);
        handle.addEventListener("pointercancel", stop);
    });
}

[
    "settingsWindow",
    "developerWindow",
    "wallpaperWindow",
    "paintWindow",
    "languageWindow",
    "notesWindow",
    "deadstopWindow",
    "browserWindow",
    "youtubeWindow",
    "profileWindow",
    "explorerWindow"
].forEach(id => {

    const win = document.getElementById(id);

    if (win) makeDraggable(win);
});


/* ===== Notes: type in English letters, preview, then local-language text ===== */

(function(){

    const box = document.getElementById("notesText");

    if (!box) return;

    /* offset of each script's block from Devanagari */
    const OFFSET = { hi: 0, mr: 0, bn: 0x80, ta: 0x280, te: 0x300 };

    /* [latin, consonants (Devanagari code points)] - longest match first */
    const CONS = [
        ["ksh", "कष"], ["chh", "छ"],
        ["kh", "ख"], ["gh", "घ"], ["ch", "च"], ["jh", "झ"],
        ["Th", "ठ"], ["Dh", "ढ"], ["th", "थ"], ["dh", "ध"],
        ["ph", "फ"], ["bh", "भ"], ["sh", "श"], ["Sh", "ष"],
        ["gy", "जञ"], ["zh", "ऴ"],
        ["k", "क"], ["g", "ग"], ["c", "च"], ["j", "ज"],
        ["T", "ट"], ["D", "ड"], ["N", "ण"],
        ["t", "त"], ["d", "द"], ["n", "न"],
        ["p", "प"], ["b", "ब"], ["m", "म"],
        ["y", "य"], ["r", "र"], ["l", "ल"], ["L", "ळ"],
        ["v", "व"], ["w", "व"], ["s", "स"], ["S", "श"],
        ["h", "ह"], ["f", "फ"], ["z", "ज"], ["q", "क"],
        ["x", "कस"]
    ];

    /* [latin, independent vowel, matra] */
    const VOW = [
        ["aa", "आ", "ा"], ["ai", "ऐ", "ै"], ["au", "औ", "ौ"],
        ["ee", "ई", "ी"], ["ii", "ई", "ी"],
        ["oo", "ऊ", "ू"], ["uu", "ऊ", "ू"],
        ["a", "अ", ""], ["A", "आ", "ा"],
        ["i", "इ", "ि"], ["I", "ई", "ी"],
        ["u", "उ", "ु"], ["U", "ऊ", "ू"],
        ["e", "ए", "े"], ["E", "ए", "े"],
        ["o", "ओ", "ो"], ["O", "ओ", "ो"]
    ];

    /* short e / o exist as separate letters in Tamil and Telugu */
    const SHORT = { e: ["ऎ", "ॆ"], o: ["ऒ", "ॊ"] };

    /* Tamil has fewer consonants: map the rest to the nearest one */
    const TAMIL = {
        "ख": "क", "ग": "क", "घ": "क",
        "छ": "च", "झ": "च",
        "ठ": "ट", "ड": "ट", "ढ": "ट",
        "थ": "त", "द": "त", "ध": "त",
        "फ": "प", "ब": "प", "भ": "प",
        "श": "ष"
    };

    function toScript(ch, lang){

        let c = ch;

        if (lang === "ta" && TAMIL[c]) c = TAMIL[c];

        if (lang === "bn") {
            if (c === "व") c = "ब";   /* va -> ba */
            if (c === "ळ") c = "ल";   /* no retroflex la */
        }

        return String.fromCharCode(c.charCodeAt(0) + OFFSET[lang]);
    }

    /* common words whose spelling can't be worked out from the sounds alone */
    const WORDS = {
        hi: {
            bhasha:"भाषा", hindi:"हिंदी", dhanyavad:"धन्यवाद", shukriya:"शुक्रिया",
            tumhara:"तुम्हारा", tumhari:"तुम्हारी", tumhare:"तुम्हारे",
            hamara:"हमारा", hamari:"हमारी", hamare:"हमारे", tumhe:"तुम्हें", humein:"हमें",
            main:"मैं", mein:"में", hain:"हैं", hai:"है", ho:"हो", hoon:"हूँ", hun:"हूँ",
            nahin:"नहीं", nahi:"नहीं", haan:"हाँ", kahan:"कहाँ", yahan:"यहाँ", wahan:"वहाँ",
            kyun:"क्यों", kyon:"क्यों", kuch:"कुछ", koi:"कोई", kaun:"कौन",
            accha:"अच्छा", acha:"अच्छा", achha:"अच्छा", achchha:"अच्छा",
            aur:"और", ya:"या", yeh:"यह", ye:"ये", woh:"वह", wo:"वो", vo:"वो",
            ki:"की", ke:"के", ka:"का", ko:"को", se:"से", par:"पर", bhi:"भी", hi:"ही", to:"तो", jo:"जो",
            is:"इस", us:"उस", ji:"जी", bahut:"बहुत", bhai:"भाई", dost:"दोस्त", ghar:"घर",
            paani:"पानी", pani:"पानी", khana:"खाना", kaam:"काम", log:"लोग", zindagi:"ज़िंदगी",
            subah:"सुबह", raat:"रात", din:"दिन", dil:"दिल", pyaar:"प्यार", pyar:"प्यार",
            aap:"आप", hum:"हम", tum:"तुम", mera:"मेरा", meri:"मेरी", mere:"मेरे",
            tera:"तेरा", teri:"तेरी", apna:"अपना", apni:"अपनी", naam:"नाम", kya:"क्या",
            namaste:"नमस्ते", duniya:"दुनिया", kaise:"कैसे", kaisa:"कैसा", kaisi:"कैसी",
            aaj:"आज", kal:"कल", abhi:"अभी", kab:"कब", kyunki:"क्योंकि", lekin:"लेकिन",
            sanskrit:"संस्कृत", krishna:"कृष्ण", school:"स्कूल", computer:"कंप्यूटर", phone:"फ़ोन", game:"गेम", video:"वीडियो"
        },
        mr: {
            ahe:"आहे", ahet:"आहेत", ahat:"आहात", ani:"आणि", kay:"काय", nahi:"नाही",
            mi:"मी", tu:"तू", tumhi:"तुम्ही", amhi:"आम्ही", mala:"मला", tula:"तुला",
            marathi:"मराठी", bhasha:"भाषा", namaskar:"नमस्कार", dhanyavad:"धन्यवाद",
            kasa:"कसा", kashi:"कशी", kase:"कसे", ho:"हो", nako:"नको", aaj:"आज", udya:"उद्या",
            majha:"माझा", majhi:"माझी", maze:"माझे", tumcha:"तुमचा", tumchi:"तुमची",
            ghar:"घर", pani:"पाणी", jevan:"जेवण", kam:"काम", mitra:"मित्र", shala:"शाळा"
        }
    };

    /* consonants after which an "n" or "m" is written as the dot (anusvara) */
    const NASAL_BEFORE = ["k","kh","g","gh","c","ch","chh","j","jh","T","Th","D","Dh",
                          "t","th","d","dh","p","ph","b","bh","s","sh","S","x","f","z","q"];

    function convert(word, lang){

        const hm = (lang === "hi" || lang === "mr");

        if (hm) {

            const hit = WORDS[lang][word.toLowerCase()];

            if (hit) return hit;
        }

        const virama = toScript("्", lang);

        let out = "";
        let afterCons = false;
        let i = 0;

        while (i < word.length) {

            const rest = word.slice(i);

            /* anusvara / visarga */
            if (rest[0] === "M") { out += toScript("ं", lang); afterCons = false; i++; continue; }
            if (rest[0] === "H") { out += toScript("ः", lang); afterCons = false; i++; continue; }

            const v = VOW.find(x => rest.startsWith(x[0]));

            /* long vowels written with a capital or doubled are already listed;
               a lone e / o is short in Tamil and Telugu */
            if (v) {

                let ind = v[1];
                let mat = v[2];

                /* a word-final "a" / "i" after a consonant is long in Hindi and
                   Marathi: duniya -> दुनिया, hindi -> हिंदी */
                if (hm && afterCons && i + v[0].length === word.length) {

                    if (v[0] === "a") mat = "ा";
                    if (v[0] === "i") mat = "ी";
                }

                if ((lang === "ta" || lang === "te") && (v[0] === "e" || v[0] === "o")) {
                    ind = SHORT[v[0]][0];
                    mat = SHORT[v[0]][1];
                }

                out += afterCons
                    ? (mat ? toScript(mat, lang) : "")
                    : toScript(ind, lang);

                afterCons = false;
                i += v[0].length;
                continue;
            }

            /* n / m before k, g, t, d, p, b, s ... is the dot: हिंदी, संस्कृत */
            if (hm && !afterCons && i > 0 && (rest[0] === "n" || rest[0] === "m")) {

                const nx = CONS.find(x => rest.slice(1).startsWith(x[0]));

                if (nx && NASAL_BEFORE.includes(nx[0])) {

                    out += toScript("ं", lang);
                    i++;
                    continue;
                }
            }

            const c = CONS.find(x => rest.startsWith(x[0]));

            if (c) {

                for (const ch of c[1]) {

                    if (afterCons) out += virama;

                    out += toScript(ch, lang);

                    afterCons = true;
                }

                i += c[0].length;
                continue;
            }

            out += rest[0];
            afterCons = false;
            i++;
        }

        return out;
    }

    /* ---- the preview bar ---- */

    const bar = document.createElement("div");

    bar.id = "notesPreview";
    bar.style.display = "none";

    box.insertAdjacentElement("afterend", bar);

    let buffer = "";

    function active(){
        return currentLang !== "en" && OFFSET[currentLang] !== undefined;
    }

    function render(){

        const win = document.getElementById("notesWindow");

        win.classList.toggle("translit", active());

        if (!active()) {
            bar.style.display = "none";
            return;
        }

        bar.style.display = "block";

        if (!buffer) {
            bar.className = "idle";
            bar.textContent = "Type in English letters, then press Space → " + LANGS[currentLang].name;
            return;
        }

        bar.className = "";
        bar.innerHTML = "";

        const en = document.createElement("span");
        en.className = "tpEn";
        en.textContent = buffer;

        const arrow = document.createElement("span");
        arrow.className = "tpArrow";
        arrow.textContent = "→";

        const nat = document.createElement("span");
        nat.className = "tpNative";
        nat.textContent = convert(buffer, currentLang);

        bar.append(en, arrow, nat);
    }

    function commit(){

        if (!buffer) return;

        const text = convert(buffer, currentLang);

        buffer = "";

        box.setRangeText(text, box.selectionStart, box.selectionEnd, "end");

        render();
    }

    box.addEventListener("beforeinput", (e) => {

        if (!active()) return;

        if (e.inputType === "insertText" && e.data && /^[A-Za-z]$/.test(e.data)) {

            e.preventDefault();

            /* typing over a selection replaces it first */
            if (!buffer && box.selectionStart !== box.selectionEnd) {
                box.setRangeText("", box.selectionStart, box.selectionEnd, "end");
            }

            buffer += e.data;

            render();

            return;
        }

        if (e.inputType === "deleteContentBackward" && buffer) {

            e.preventDefault();

            buffer = buffer.slice(0, -1);

            render();

            return;
        }

        /* space, digits, punctuation, Enter, paste ... : finish the word first */
        commit();
    });

    /* moving the cursor or leaving the box also finishes the word */
    box.addEventListener("blur", commit);
    box.addEventListener("mousedown", commit);

    box.addEventListener("keydown", (e) => {

        if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "Tab"].includes(e.key)) {
            commit();
        }
    });

    /* keep the other notes buttons in step */
    const baseApply = applyLanguage;

    applyLanguage = function(){

        commit();

        baseApply();

        render();
    };

    const baseSave = saveNotes;

    saveNotes = function(){ commit(); baseSave(); };

    const baseClear = clearNotes;

    clearNotes = function(){ buffer = ""; baseClear(); render(); };

    const baseVoice = toggleVoice;

    toggleVoice = function(){ commit(); baseVoice(); };

    render();

})();