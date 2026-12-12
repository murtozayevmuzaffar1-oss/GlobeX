
const translations = {
    uz: {
        home: "Bosh sahifa",
        settings: "Sozlamalar",
        about: "Loyiha haqida",
        status: "Tizim faol",
        welcome: "Xush kelibsiz!",
        description: "Ilovamiz dunyoning turli tillari va mintaqalariga moslashadi.",
        explore: "Imkoniyatlarni ko‘rish",
        regional: "Mintaqaviy sozlamalar",
        country: "Mamlakat",
        date: "Sana",
        dateFormat: "Mintaqaviy sana formati",
        time: "Mahalliy vaqt",
        timeFormat: "Avtomatik yangilanadi",
        currency: "Valyuta",
        currencyFormat: "Mintaqaga mos format",
        features: "Platforma imkoniyatlari",
        multi: "Ko‘p tillilik",
        multiDesc: "Uch xil tilda ishlash imkoniyati.",
        region: "Mintaqaga moslik",
        regionDesc: "Turli mamlakatlarga moslashish.",
        format: "Formatlar",
        formatDesc: "Sana, vaqt va valyuta formatlari.",
        design: "Zamonaviy dizayn",
        designDesc: "Qulay va intuitiv interfeys.",
        settingsInfo: "Til va mintaqangizni shu yerdan o‘zgartiring.",
        selectLang: "Interfeys tili",
        selectCountry: "Mamlakat va mintaqa",
        hint: "Tanlangan sozlamalar avtomatik qo‘llaniladi.",
        aboutDesc: "Ushbu loyiha ilovalarni turli tillar va mintaqalarga moslashtirish uchun ishlab chiqilgan.",
        student: "Bajardi:",
        teacher: "Qabul qildi:",
        subject: "Mavzu:"
    },

    ru: {
        home: "Главная",
        settings: "Настройки",
        about: "О проекте",
        status: "Система активна",
        welcome: "Добро пожаловать!",
        description: "Наше приложение адаптируется к разным языкам и регионам мира.",
        explore: "Посмотреть возможности",
        regional: "Региональные настройки",
        country: "Страна",
        date: "Дата",
        dateFormat: "Региональный формат даты",
        time: "Местное время",
        timeFormat: "Автоматическое обновление",
        currency: "Валюта",
        currencyFormat: "Региональный формат",
        features: "Возможности платформы",
        multi: "Многоязычность",
        multiDesc: "Поддержка трех языков.",
        region: "Региональная адаптация",
        regionDesc: "Адаптация для разных стран.",
        format: "Форматы",
        formatDesc: "Форматы даты, времени и валюты.",
        design: "Современный дизайн",
        designDesc: "Удобный и интуитивный интерфейс.",
        settingsInfo: "Измените язык и регион здесь.",
        selectLang: "Язык интерфейса",
        selectCountry: "Страна и регион",
        hint: "Выбранные настройки применяются автоматически.",
        aboutDesc: "Проект создан для адаптации приложений к различным языкам и регионам.",
        student: "Выполнил:",
        teacher: "Принял:",
        subject: "Тема:"
    },

    en: {
        home: "Home",
        settings: "Settings",
        about: "About project",
        status: "System active",
        welcome: "Welcome!",
        description: "Our application adapts to different languages and regions around the world.",
        explore: "Explore features",
        regional: "Regional settings",
        country: "Country",
        date: "Date",
        dateFormat: "Regional date format",
        time: "Local time",
        timeFormat: "Updates automatically",
        currency: "Currency",
        currencyFormat: "Regional currency format",
        features: "Platform features",
        multi: "Multilingual",
        multiDesc: "Support for three languages.",
        region: "Regional adaptation",
        regionDesc: "Adaptation for different countries.",
        format: "Formats",
        formatDesc: "Date, time and currency formats.",
        design: "Modern design",
        designDesc: "Easy and intuitive interface.",
        settingsInfo: "Change your language and region here.",
        selectLang: "Interface language",
        selectCountry: "Country and region",
        hint: "Selected settings are applied automatically.",
        aboutDesc: "This project is designed to adapt applications to different languages and regions.",
        student: "Created by:",
        teacher: "Supervised by:",
        subject: "Subject:"
    }
};

// Mamlakatlar va ularning mintaqaviy sozlamalari
const regions = {
    UZ: {
        locale: "uz-UZ",
        currency: "UZS",
        timezone: "Asia/Tashkent"
    },
    RU: {
        locale: "ru-RU",
        currency: "RUB",
        timezone: "Europe/Moscow"
    },
    US: {
        locale: "en-US",
        currency: "USD",
        timezone: "America/New_York"
    },
    GB: {
        locale: "en-GB",
        currency: "GBP",
        timezone: "Europe/London"
    },
    DE: {
        locale: "de-DE",
        currency: "EUR",
        timezone: "Europe/Berlin"
    },
    KR: {
        locale: "ko-KR",
        currency: "KRW",
        timezone: "Asia/Seoul"
    }
};

// HTML elementlarini olish
const language = document.getElementById("language");
const language2 = document.getElementById("language2");
const country = document.getElementById("country");
const country2 = document.getElementById("country2");

const dateValue = document.getElementById("dateValue");
const timeValue = document.getElementById("timeValue");
const currencyValue = document.getElementById("currencyValue");

// Tilni almashtirish
function changeLanguage(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    language.value = lang;
    language2.value = lang;

    updateRegion();
}

// Mintaqani yangilash
function updateRegion() {
    const selected = regions[country.value];

    if (!selected) return;

    country2.value = country.value;

    updateDateTime();
    updateCurrency();
}

// Sana va vaqt
function updateDateTime() {
    const selected = regions[country.value];
    const now = new Date();

    dateValue.textContent = new Intl.DateTimeFormat(
        selected.locale,
        {
            year: "numeric",
            month: "long",
            day: "numeric",
            weekday: "long",
            timeZone: selected.timezone
        }
    ).format(now);

    timeValue.textContent = new Intl.DateTimeFormat(
        selected.locale,
        {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: undefined,
            timeZone: selected.timezone
        }
    ).format(now);
}

// Valyuta formatini yangilash
function updateCurrency() {
    const selected = regions[country.value];

    currencyValue.textContent = new Intl.NumberFormat(
        selected.locale,
        {
            style: "currency",
            currency: selected.currency,
            maximumFractionDigits: 2
        }
    ).format(100000);
}

// Til tanlash hodisasi
language.addEventListener("change", () => {
    changeLanguage(language.value);
});

language2.addEventListener("change", () => {
    changeLanguage(language2.value);
});

// Mamlakat tanlash hodisasi
country.addEventListener("change", updateRegion);

country2.addEventListener("change", () => {
    country.value = country2.value;
    updateRegion();
});

// Dark / Light mode
document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    document.getElementById("themeToggle").textContent =
        isLight ? "🌙" : "☀️";
});

// Sahifalar orasida o'tish
const pages = {
    home: document.getElementById("homePage"),
    settings: document.getElementById("settingsPage"),
    about: document.getElementById("aboutPage")
};

function showPage(name) {
    Object.keys(pages).forEach(key => {
        pages[key].classList.toggle("hidden", key !== name);
    });

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.nav === name
        );
    });
}

document.querySelectorAll(".nav-item").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.nav);
    });
});

// Imkoniyatlarni ko'rish
document.getElementById("exploreBtn").addEventListener("click", () => {
    showPage("settings");
});

// Dastlabki sozlamalar
changeLanguage("uz");
updateRegion();

// Har soniyada vaqtni yangilash
setInterval(updateDateTime, 1000);
