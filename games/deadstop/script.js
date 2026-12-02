/* Deadstop — reaction game.
   Space, Enter, click and tap all play. One timer at a time, and the best
   score lives under the LinguaOS storage namespace with a one-time migration
   from the pre-2.0 "bestReaction" key. */

const gameArea = document.getElementById("gameArea");
const message = document.getElementById("message");

const result = document.getElementById("result");
const rankText = document.getElementById("rank");
const commentText = document.getElementById("comment");
const bestText = document.getElementById("best");

const BEST_KEY = "linguaos:bestReaction";
const LEGACY_BEST_KEY = "bestReaction";

let startTime = 0;
let timeout = 0;

/* idle → waiting → ready → result → idle/… */
let phase = "idle";

/* ---------- Best score --------------------------------------------------- */

function readBest() {
    try {
        let value = localStorage.getItem(BEST_KEY);

        if (value === null) {
            const legacy = localStorage.getItem(LEGACY_BEST_KEY);
            if (legacy !== null) {
                localStorage.setItem(BEST_KEY, legacy);
                value = legacy;
                localStorage.removeItem(LEGACY_BEST_KEY);
            }
        }

        const number = Number(value);
        return value !== null && Number.isFinite(number) && number > 0
            ? number
            : null;
    } catch (error) {
        return null;
    }
}

function writeBest(value) {
    try {
        localStorage.setItem(BEST_KEY, String(value));
    } catch (error) {
        /* storage disabled — the score still shows for this round */
    }
}

let bestScore = readBest();

function updateBestScore() {
    bestText.textContent = bestScore
        ? `🏆 Best Score: ${bestScore.toFixed(3)}s`
        : "🏆 Best Score: --";
}

updateBestScore();

/* ---------- Helpers ------------------------------------------------------ */

function setStage(background, text) {
    gameArea.style.background = background;
    message.textContent = text;
}

function clearRound() {
    clearTimeout(timeout);
    timeout = 0;
}

function resetReadouts() {
    result.textContent = "Reaction Time: --";
    rankText.textContent = "Rank: --";
    commentText.textContent = "Neural scan in progress...";
}

/* ---------- Game flow ---------------------------------------------------- */

function startGame() {
    clearRound();

    phase = "waiting";
    resetReadouts();
    setStage("#ff6d00", "WAIT FOR SIGNAL");
    gameArea.setAttribute("aria-label", "Wait for the green signal");

    const randomDelay = Math.floor(Math.random() * 4000) + 2000;

    timeout = setTimeout(() => {
        timeout = 0;
        phase = "ready";
        startTime = Date.now();
        setStage("#00e676", "PRESS SPACE OR TAP");
        gameArea.setAttribute("aria-label", "Signal ready. Tap or press Space now");
    }, randomDelay);
}

function tooEarly() {
    clearRound();

    phase = "result";

    setStage("#ff1744", "TOO EARLY — TAP OR PRESS SPACE TO RETRY");
    gameArea.setAttribute("aria-label", "Too early. Tap or press Space to retry");

    result.textContent = "Reaction Failed ❌";
    rankText.textContent = "Rank: Trigger Happy";
    commentText.textContent =
        "Bro saw absolutely nothing and still pressed SPACE 💀";
}

function finishGame() {
    if (!startTime) {
        startGame();
        return;
    }

    const reaction = (Date.now() - startTime) / 1000;

    phase = "result";

    setStage("#2979ff", "TEST COMPLETE");
    gameArea.setAttribute("aria-label", "Test complete. Tap or press Space to play again");

    result.textContent = `Reaction Time: ${reaction.toFixed(3)}s`;

    let rank = "";
    let comment = "";

    /* RANKS + ROASTS */

    if (reaction < 0.15) {
        rank = "⚡ TIME TRAVELER";
        comment = "Don't you have any patience? Bro reacted before reality loaded.";
    } else if (reaction < 0.2) {
        rank = "🔥 ESPORTS DEMON";
        comment = "Touching grass is no longer an option for you.";
    } else if (reaction < 0.25) {
        rank = "💎 REFLEX GOD";
        comment = "Your fingers have a faster internet connection than your brain.";
    } else if (reaction < 0.3) {
        rank = "🚀 ELITE";
        comment = "You'd probably survive a zombie apocalypse.";
    } else if (reaction < 0.4) {
        rank = "⭐ HUMAN+";
        comment = "Pretty solid. Your brain still updates in real time.";
    } else if (reaction < 0.5) {
        rank = "✅ AVERAGE HUMAN";
        comment = "Nothing special. You're running default settings.";
    } else if (reaction < 0.7) {
        rank = "🥈 SLEEP MODE";
        comment = "Were you responding or writing an essay first?";
    } else if (reaction < 1.0) {
        rank = "🐢 WINDOWS UPDATE";
        comment = "Please wait... installing reflexes... 12% complete.";
    } else if (reaction < 1.5) {
        rank = "☕ COFFEE REQUIRED";
        comment = "Your brain requested caffeine before processing the signal.";
    } else if (reaction < 2.0) {
        rank = "📡 SATELLITE CONNECTION";
        comment = "That signal had to travel through space first.";
    } else {
        rank = "💀 INTERNET EXPLORER";
        comment =
            "Congratulations. You're still reacting to the previous round.";
    }

    rankText.textContent = `🏅 Rank: ${rank}`;
    commentText.textContent = `💬 ${comment}`;

    /* BEST SCORE */

    if (bestScore === null || reaction < bestScore) {
        bestScore = reaction;
        writeBest(reaction);
        updateBestScore();
        commentText.textContent += " 🚀 NEW PERSONAL BEST!";
    }

    /* Come back to a clear prompt, but only if the user has not started
       another round in the meantime. */
    const finishedAt = phase;

    setTimeout(() => {
        if (phase !== finishedAt || phase !== "result") return;
        message.textContent = "PRESS SPACE OR TAP TO PLAY AGAIN";
        gameArea.setAttribute("aria-label", "Tap or press Space to play again");
    }, 1500);
}

/* One entry point for every input source. */
function play() {
    if (phase === "waiting") {
        tooEarly();
        return;
    }

    if (phase === "ready") {
        finishGame();
        return;
    }

    startGame();
}

/* ---------- Input -------------------------------------------------------- */

document.addEventListener("keydown", (event) => {
    if (event.code === "Space" || event.key === "Enter") {
        /* Space would scroll the page, Enter would re-activate the focused
           element — intercept both. */
        event.preventDefault();
        play();
    }
});

gameArea.addEventListener("pointerdown", (event) => {
    /* Touch/pen/left mouse only; right-click should not start a round. */
    if (typeof event.button === "number" && event.button !== 0) return;

    event.preventDefault();
    play();
});

gameArea.addEventListener("click", (event) => {
    /* Real pointer clicks are already handled by pointerdown. Only respond
       to synthetic clicks from assistive technology (detail === 0). */
    if (event.detail !== 0) return;
    play();
});

gameArea.addEventListener("keydown", (event) => {
    if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        event.stopPropagation();
        play();
    }
});

/* The game keeps working while the iframe is focused, but if the tab is
   hidden mid-round the fair thing is to cancel the pending signal. */
document.addEventListener("visibilitychange", () => {
    if (document.hidden && phase === "waiting") {
        clearRound();
        phase = "idle";
        setStage("#2979ff", "ROUND CANCELLED — TAP OR PRESS SPACE TO START");
        result.textContent = "Reaction Time: --";
        rankText.textContent = "Rank: --";
        commentText.textContent = "Signal lost while the tab was hidden.";
    }
});

setStage("#2979ff", "PRESS SPACE OR TAP TO START");
