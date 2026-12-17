const translations = {
    ru: {
        home: "Главная",
        title: "한글 — Алфавит",
        description: "Познакомься с корейской письменностью.",
        lesson: "Основные гласные",
        info: "6 гласных · Произношение"
    },

    en: {
        home: "Home",
        title: "한글 — Alphabet",
        description: "Discover the Korean writing system.",
        lesson: "Basic vowels",
        info: "6 vowels · Pronunciation"
    },

    ko: {
        home: "홈",
        title: "한글",
        description: "한글을 배워 보세요.",
        lesson: "기본 모음",
        info: "모음 6개 · 발음"
    }
};

// Language

function setLanguage(lang) {
    if (!translations[lang]) {
        lang = "ru";
    }

    const t = translations[lang];

    document.documentElement.lang = lang;

    document.getElementById("home-link").textContent = t.home;
    document.getElementById("category-title").textContent = t.title;
    document.getElementById("category-description").textContent = t.description;
    document.getElementById("lesson-title").textContent = t.lesson;
    document.getElementById("lesson-info").textContent = t.info;

    const buttons = document.querySelectorAll(".language-switcher button");

    buttons.forEach((button, index) => {
        button.classList.toggle(
            "active",
            ["ru", "en", "ko"][index] === lang
        );
    });

    localStorage.setItem("language", lang);
}

setLanguage(localStorage.getItem("language") || "ru");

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