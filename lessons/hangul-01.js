
const letters = [
    { letter: "ㅏ", sound: "a", example: "아" },
    { letter: "ㅓ", sound: "eo", example: "어" },
    { letter: "ㅗ", sound: "o", example: "오" },
    { letter: "ㅜ", sound: "u", example: "우" },
    { letter: "ㅡ", sound: "eu", example: "으" },
    { letter: "ㅣ", sound: "i", example: "이" }
];

let currentIndex = 0;

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

function showLetter() {
    const current = letters[currentIndex];

    document.getElementById("letter").textContent = current.letter;
    document.getElementById("romanization").textContent = current.sound;
    document.getElementById("example").textContent = current.example;

    document.getElementById("progress-text").textContent =
        `${currentIndex + 1} / ${letters.length}`;

    document.getElementById("progress-bar").style.width =
        `${(currentIndex + 1) / letters.length * 100}%`;

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === letters.length - 1;
}

nextBtn.addEventListener("click", () => {
    if (currentIndex < letters.length - 1) {
        currentIndex++;
        showLetter();
    }
});

prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex--;
        showLetter();
    }
});

showLetter();

// Pronunciation

const soundBtn = document.getElementById("sound-btn");

soundBtn.addEventListener("click", () => {
    speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
        letters[currentIndex].example
    );

    speech.lang = "ko-KR";
    speech.rate = 0.8;

    speechSynthesis.speak(speech);
});