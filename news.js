const newsItems = [
{
    date: "2026-12-21",
    ru: {
        category: "Новый раздел",
        title: "На KOREUM появился раздел новостей",
        text: "Теперь здесь можно следить за развитием проекта, обновлениями платформы, новыми уроками и важными анонсами."
    },
    en: {
        category: "New section",
        title: "KOREUM introduces a news section",
        text: "You can now follow the project's development, platform updates, new lessons and important announcements."
    },
    ko: {
        category: "새로운 기능",
        title: "KOREUM 소식 페이지 추가",
        text: "이제 프로젝트의 발전 과정, 플랫폼 업데이트, 새로운 학습 콘텐츠 및 주요 공지사항을 확인할 수 있습니다."
    }
},
    {
    date: "2026-12-18",
    ru: {
        category: "Исправление",
        title: "Исправлена навигация на iPhone",
        text: "Устранена ошибка отображения меню при переключении языка интерфейса."
    },
    en: {
        category: "Bug fix",
        title: "iPhone navigation fixed",
        text: "Fixed a navigation display issue when switching interface languages."
    },
    ko: {
        category: "오류 수정",
        title: "아이폰 메뉴 오류 수정",
        text: "인터페이스 언어를 변경할 때 발생하던 메뉴 표시 오류를 수정했습니다."
    }
},
    {
        date: "2026-12-17",
        ru: {
            category: "Обновление",
            title: "Подключение HTTPS",
            text: "Сайт теперь доступен по защищённому соединению."
        },
        en: {
            category: "Update",
            title: "HTTPS enabled",
            text: "The website is now available through a secure connection."
        },
        ko: {
            category: "업데이트",
            title: "HTTPS 적용",
            text: "이제 안전한 연결을 통해 웹사이트를 이용할 수 있습니다."
        }
    },
    {
        date: "2026-12-16",
        ru: {
            category: "Новости проекта",
            title: "Запуск KOREUM",
            text: "Опубликована первая версия сайта и подключён собственный домен."
        },
        en: {
            category: "Project news",
            title: "KOREUM launch",
            text: "The first version of the website has been published with its own domain."
        },
        ko: {
            category: "프로젝트 소식",
            title: "KOREUM 출시",
            text: "웹사이트의 첫 번째 버전이 공개되었으며 자체 도메인이 연결되었습니다."
        }
    }
];

function renderNews(lang) {
    const list = document.getElementById("news-list");
    const locales = {
        ru: "ru-RU",
        en: "en-GB",
        ko: "ko-KR"
    };

    list.replaceChildren();

    const sortedNews = [...newsItems].sort(
        (a, b) => b.date.localeCompare(a.date)
    );

    sortedNews.forEach(item => {
        const content = item[lang] || item.ru;

        const card = document.createElement("article");
        card.className = "news-card";

        const meta = document.createElement("div");
        meta.className = "news-meta";

        const date = document.createElement("time");
        date.className = "news-date";
        date.dateTime = item.date;
        date.textContent = new Intl.DateTimeFormat(
            locales[lang],
            {
                dateStyle: "long",
                timeZone: "UTC"
            }
        ).format(new Date(item.date));

        const category = document.createElement("span");
        category.className = "news-category";
        category.textContent = content.category;

        const title = document.createElement("h3");
        title.textContent = content.title;

        const text = document.createElement("p");
        text.textContent = content.text;

        meta.append(date, category);
        card.append(meta, title, text);
        list.appendChild(card);
    });
}