
const translations = {
    ru: {
        home: "Главная",
        lessons: "Обучение",
        about: "О проекте",
        news: "Новости",
        welcome: "Открой для себя мир корейского языка.",
        start: "Начать обучение",
        alphabet: "한글 — Алфавит",
        pronunciation: "발음 — Произношение",
        grammar: "문법 — Грамматика",
        vocabulary: "어휘 — Лексика",
        description: "KOREUM — бесплатная платформа для изучения корейского языка."
    },

    en: {
        home: "Home",
        lessons: "Learn",
        about: "About",
        news: "News",
        welcome: "Discover the world of the Korean language.",
        start: "Start learning",
        alphabet: "한글 — Alphabet",
        pronunciation: "발음 — Pronunciation",
        grammar: "문법 — Grammar",
        vocabulary: "어휘 — Vocabulary",
        description: "KOREUM is a free platform for learning Korean."
    },

    ko: {
        home: "홈",
        lessons: "학습",
        about: "프로젝트 소개",
        news: "소식",
        welcome: "한국어의 세계를 만나 보세요.",
        start: "학습 시작하기",
        alphabet: "한글",
        pronunciation: "발음",
        grammar: "문법",
        vocabulary: "어휘",
        description: "KOREUM은 무료 한국어 학습 플랫폼입니다."
    }
};

function setLanguage(lang) {
    const t = translations[lang];

    document.documentElement.lang = lang;

    document.querySelector('nav a[href="#home"]').textContent = t.home;
    document.querySelector('nav a[href="#lessons"]').textContent = t.lessons;
    document.querySelector('nav a[href="#about"]').textContent = t.about;

    document.querySelector("#home p").textContent = t.welcome;
    document.querySelector("#home a").textContent = t.start;

    document.querySelector("#lessons h2").textContent = t.lessons;

    const cards = document.querySelectorAll("#lessons p");

    cards[0].querySelector("a").textContent = t.alphabet;
    cards[1].textContent = t.pronunciation;
    cards[2].textContent = t.grammar;
    cards[3].textContent = t.vocabulary;

    document.querySelector("#about h2").textContent = t.about;
    document.querySelector("#about p").textContent = t.description;

    document.querySelector('nav a[href="#news"]').textContent = t.news;
document.querySelector("#news h2").textContent = t.news;

renderNews(lang);

    const buttons = document.querySelectorAll(".language-switcher button");

    buttons.forEach((button, index) => {
        button.classList.toggle(
            "active",
            ["ru", "en", "ko"][index] === lang
        );
    });

    localStorage.setItem("language", lang);
}

document.addEventListener("DOMContentLoaded", () => {
    const savedLanguage = localStorage.getItem("language");
    setLanguage(translations[savedLanguage] ? savedLanguage : "ru");
});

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