export const trackerSteps = ["Тип", "ЦА", "Функции", "Сроки", "Цена"];

export const requestOptionsNames = [
    { name: "Тип" },
    { name: "ЦА" },
    { name: "Функции" },
    { name: "Сроки" },
];

/** Пустая строка = тот же origin + proxy Vite на backend в dev. Иначе задайте VITE_API_URL (напр. https://api.example.com). */
export const BACKEND_URL = import.meta.env.VITE_API_URL ?? "";

export const questions = [
    {
        title: "Что нужно сделать?",
        variants: [
            "Сайт",
            "Веб-сервис",
            "Автоматизация бизнеса",
            "Мобильное приложение",
            "Telegram Mini App",
            "ИИ-ассистент",
            "Другое",
        ],
        placeholderText: "Какой тип продукта нужен?",
    },
    {
        title: "Для кого?",
        variants: [
            "Клиенты (внешние)",
            "Сотрудники",
            "Новая аудитория",
            "Все выше перечисленное",
            "Другое",
        ],
        placeholderText: "Опишите вашу целевую аудиторию",
    },
    {
        title: "Какие функции?",
        variants: [
            "Личный кабинет",
            "Авторизация",
            "Оплата",
            "Интеграция с CRM",
            "Админка",
            "Уведомления",
            "AI-функции",
            "Дополнительно",
        ],
        placeholderText: "Укажите функции, которых нет в списке",
    },
    {
        title: "Насколько срочно?",
        variants: [
            "Срочно (до месяца)",
            "Средне (1-3 месяца)",
            "Не спешим (до года)",
            "Другое",
        ],
        placeholderText: "Укажите желаемый срок",
    },
];

export const MAX_STEPS_COUNT = 4;
