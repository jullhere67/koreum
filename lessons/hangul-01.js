let currentLanguage = "ru";
const translations = {
    ru: {
        home: "Главная",
        title: "Основные гласные",
        description: "Познакомься с шестью корейскими гласными.",
        type: "Гласная",
        pronunciation: "Произношение",
        articulation: "Как произносить",
        prev: "← Назад",
        next: "Далее →",
        listen: "Прослушать"
    },

    en: {
        home: "Home",
        title: "Basic vowels",
        description: "Learn six basic Korean vowels.",
        type: "Vowel",
        pronunciation: "Pronunciation",
        articulation: "How to pronounce",
        prev: "← Back",
        next: "Next →",
        listen: "Listen"
    },

    ko: {
        home: "홈",
        title: "기본 모음",
        description: "한국어의 기본 모음 여섯 개를 배워 보세요.",
        type: "모음",
        pronunciation: "발음",
        articulation: "발음 방법",
        prev: "← 이전",
        next: "다음 →",
        listen: "발음 듣기"
    }
};

const letters = [
    {
        letter: "ㅏ",
        sound: "a",
        example: "아",
        ru: {
            pronunciation: "Близко к русскому звуку «А».",
            articulation: "Открой рот, расслабь губы и опусти язык."
        },
        en: {
            pronunciation: "Similar to the vowel in 'father'.",
            articulation: "Open your mouth, relax your lips and lower your tongue."
        },
        ko: {
            pronunciation: "입술을 둥글게 하지 않는 모음입니다.",
            articulation: "입을 벌리고 입술의 힘을 뺀 상태에서 혀를 낮추세요."
        }
    },
    {
        letter: "ㅓ",
        sound: "eo",
        example: "어",
        ru: {
            pronunciation: "Напоминает открытое «О», но без округления губ.",
            articulation: "Приоткрой рот и отведи язык назад. Не округляй губы."
        },
        en: {
            pronunciation: "Somewhat similar to the vowel in 'cut', but pronounced further back.",
            articulation: "Open your mouth slightly and move your tongue back. Keep your lips unrounded."
        },
        ko: {
            pronunciation: "입술을 둥글게 하지 않는 후설 모음입니다.",
            articulation: "입을 적당히 벌리고 혀를 뒤쪽으로 이동시키세요."
        }
    },
    {
        letter: "ㅗ",
        sound: "o",
        example: "오",
        ru: {
            pronunciation: "Близко к русскому звуку «О».",
            articulation: "Округли губы и немного приподними заднюю часть языка."
        },
        en: {
            pronunciation: "Similar to the vowel in 'go', but without the final glide.",
            articulation: "Round your lips and raise the back of your tongue."
        },
        ko: {
            pronunciation: "입술을 둥글게 하는 모음입니다.",
            articulation: "입술을 둥글게 하고 혀의 뒤쪽을 들어 올리세요."
        }
    },
    {
        letter: "ㅜ",
        sound: "u",
        example: "우",
        ru: {
            pronunciation: "Близко к русскому звуку «У».",
            articulation: "Округли губы и подними заднюю часть языка выше, чем при ㅗ."
        },
        en: {
            pronunciation: "Similar to the vowel in 'food'.",
            articulation: "Round your lips and raise the back of your tongue higher than for ㅗ."
        },
        ko: {
            pronunciation: "입술을 둥글게 하는 고모음입니다.",
            articulation: "입술을 둥글게 하고 혀의 뒤쪽을 ㅗ보다 높게 올리세요."
        }
    },
    {
        letter: "ㅡ",
        sound: "eu",
        example: "으",
        ru: {
            pronunciation: "Отчасти напоминает русский звук «Ы», но не полностью совпадает с ним.",
            articulation: "Слегка разомкни зубы, подними среднюю и заднюю часть языка. Не округляй губы."
        },
        en: {
            pronunciation: "There is no exact equivalent in English. Try saying 'oo' without rounding your lips.",
            articulation: "Keep your lips unrounded and raise the middle and back of your tongue."
        },
        ko: {
            pronunciation: "입술을 둥글게 하지 않는 고모음입니다.",
            articulation: "입술을 둥글게 하지 말고 혀의 가운데와 뒤쪽을 높이세요."
        }
    },
    {
        letter: "ㅣ",
        sound: "i",
        example: "이",
        ru: {
            pronunciation: "Близко к русскому звуку «И».",
            articulation: "Слегка растяни губы и подними переднюю часть языка к нёбу."
        },
        en: {
            pronunciation: "Similar to the vowel in 'see'.",
            articulation: "Keep your lips slightly spread and raise the front of your tongue."
        },
        ko: {
            pronunciation: "입술을 둥글게 하지 않는 전설 고모음입니다.",
            articulation: "입술을 살짝 옆으로 벌리고 혀의 앞부분을 입천장 가까이 올리세요."
        }
    }
];

let currentIndex = 0;

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

function showLetter() {
    const current = letters[currentIndex];

    document.getElementById("letter").textContent = current.letter;
    document.getElementById("romanization").textContent = current.sound;
    document.getElementById("example").textContent = current.example;
    document.getElementById("pronunciation").textContent =
    current[currentLanguage].pronunciation;

document.getElementById("articulation").textContent =
    current[currentLanguage].articulation;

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
// Theme

const themeToggle = document.getElementById("theme-toggle");

function setTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);

    themeToggle.textContent = isDark ? "☀" : "☾";

    localStorage.setItem("theme", isDark ? "dark" : "light");
}

setTheme(localStorage.getItem("theme") === "dark");

themeToggle.addEventListener("click", () => {
    setTheme(!document.body.classList.contains("dark-mode"));
});
// Language


function setLanguage(lang) {
    if (!translations[lang]) {
        lang = "ru";
    }

    currentLanguage = lang;

    const t = translations[lang];

    document.documentElement.lang = lang;

    document.getElementById("home-link").textContent = t.home;
    document.getElementById("lesson-title").textContent = t.title;
    document.getElementById("lesson-description").textContent = t.description;
    document.getElementById("letter-type").textContent = t.type;

    document.getElementById("pronunciation-title").textContent = t.pronunciation;
    document.getElementById("articulation-title").textContent = t.articulation;

    prevBtn.textContent = t.prev;
    nextBtn.textContent = t.next;

    soundBtn.setAttribute("aria-label", t.listen);

    const buttons = document.querySelectorAll(".language-switcher button");

    buttons.forEach((button, index) => {
        button.classList.toggle(
            "active",
            ["ru", "en", "ko"][index] === lang
        );
    });

    localStorage.setItem("language", lang);

    showLetter();
}

setLanguage(localStorage.getItem("language") || "ru");