const gameArea = document.getElementById("gameArea");
const message = document.getElementById("message");

const result = document.getElementById("result");
const rankText = document.getElementById("rank");
const commentText = document.getElementById("comment");
const bestText = document.getElementById("best");

let startTime;
let timeout;

let waiting = false;
let ready = false;
let gameRunning = false;

let bestScore =
    localStorage.getItem("bestReaction");

updateBestScore();

// SPACEBAR CONTROL

document.addEventListener("keydown", (e) => {

    if (e.code !== "Space") return;

    e.preventDefault();

    if (!gameRunning) {

        startGame();
        return;
    }

    if (waiting) {

        tooEarly();
        return;
    }

    if (ready) {

        finishGame();
    }

});

// START GAME

function startGame() {

    clearTimeout(timeout);

    gameRunning = true;
    waiting = true;
    ready = false;

    result.textContent = "Reaction Time: --";
    rankText.textContent = "Rank: --";
    commentText.textContent =
        "Neural scan in progress...";

    gameArea.style.background =
        "#ff6d00";

    message.textContent =
        "WAIT FOR SIGNAL";

    const randomDelay =
        Math.floor(Math.random() * 4000) + 2000;

    timeout = setTimeout(() => {

        waiting = false;
        ready = true;

        gameArea.style.background =
            "#00e676";

        message.textContent =
            "PRESS SPACE";

        startTime = Date.now();

    }, randomDelay);
}

// EARLY CLICK

function tooEarly() {

    clearTimeout(timeout);

    waiting = false;
    ready = false;
    gameRunning = false;

    gameArea.style.background =
        "#ff1744";

    message.textContent =
        "TOO EARLY";

    result.textContent =
        "Reaction Failed ❌";

    rankText.textContent =
        "Rank: Trigger Happy";

    commentText.textContent =
        "Bro saw absolutely nothing and still pressed SPACE 💀";

}

// FINISH GAME

function finishGame() {

    const reaction =
        (Date.now() - startTime) / 1000;

    ready = false;
    gameRunning = false;

    gameArea.style.background =
        "#2979ff";

    message.textContent =
        "TEST COMPLETE";

    result.textContent =
        `Reaction Time: ${reaction.toFixed(3)}s`;

    let rank = "";
    let comment = "";

    // RANKS + ROASTS

    if (reaction < 0.15) {

        rank = "⚡ TIME TRAVELER";

        comment =
            "Don't you have any patience? Bro reacted before reality loaded.";

    }

    else if (reaction < 0.20) {

        rank = "🔥 ESPORTS DEMON";

        comment =
            "Touching grass is no longer an option for you.";

    }

    else if (reaction < 0.25) {

        rank = "💎 REFLEX GOD";

        comment =
            "Your fingers have a faster internet connection than your brain.";

    }

    else if (reaction < 0.30) {

        rank = "🚀 ELITE";

        comment =
            "You'd probably survive a zombie apocalypse.";

    }

    else if (reaction < 0.40) {

        rank = "⭐ HUMAN+";

        comment =
            "Pretty solid. Your brain still updates in real time.";

    }

    else if (reaction < 0.50) {

        rank = "✅ AVERAGE HUMAN";

        comment =
            "Nothing special. You're running default settings.";

    }

    else if (reaction < 0.70) {

        rank = "🥈 SLEEP MODE";

        comment =
            "Were you responding or writing an essay first?";

    }

    else if (reaction < 1.00) {

        rank = "🐢 WINDOWS UPDATE";

        comment =
            "Please wait... installing reflexes... 12% complete.";

    }

    else if (reaction < 1.50) {

        rank = "☕ COFFEE REQUIRED";

        comment =
            "Your brain requested caffeine before processing the signal.";

    }

    else if (reaction < 2.00) {

        rank = "📡 SATELLITE CONNECTION";

        comment =
            "That signal had to travel through space first.";

    }

    else {

        rank = "💀 INTERNET EXPLORER";

        comment =
            "Congratulations. You're still reacting to the previous round.";

    }

    rankText.textContent =
        `🏅 Rank: ${rank}`;

    commentText.textContent =
        `💬 ${comment}`;

    // BEST SCORE

    if (
        !bestScore ||
        reaction < Number(bestScore)
    ) {

        bestScore = reaction;

        localStorage.setItem(
            "bestReaction",
            reaction
        );

        updateBestScore();

        commentText.textContent +=
            " 🚀 NEW PERSONAL BEST!";
    }

    // INSTRUCTION

    setTimeout(() => {

        message.textContent =
            "PRESS SPACE TO PLAY AGAIN";

    }, 1500);

}

// BEST SCORE

function updateBestScore() {

    if (bestScore) {

        bestText.textContent =
            `🏆 Best Score: ${Number(bestScore).toFixed(3)}s`;

    } else {

        bestText.textContent =
            "🏆 Best Score: --";
    }

}