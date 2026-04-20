import styles from "./ChatbotsPage.module.css";
import { Hero } from "@components/Hero/Hero";
import { Features } from "@components/Features/Features";
import { WhatYouGet } from "@components/WhatYouGet/WhatYouGet";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";

import letterImage from "@assets/images/main/letter.png";
import lightningImage from "@assets/images/main/lightning.png";
import paperImage from "@assets/images/main/paper.png";
import chatBotImage from "@assets/images/main/chat-bot.jpg";

const featuresText =
    "Разрабатываем интеллектуальных чат-ботов для автоматизации общения с клиентами, обработки заявок и увеличения продаж.";
const checklistItems = [
    "Max, VK, Web-чат",
    "Обработка заявок и лидов",
    "Интеграция с CRM и БД",
    "AI-ассистенты",
];
const checklistItems2 = [
    "Уменьшение ручной работы",
    "Автоматизация продаж",
    "Сбор и квалификация лидов",
    "Поддержка клиентов 24/7",
];
const tagsListItems = [
    "Онлайн-сервисы",
    "Службы поддержки",
    "B2B компании",
    "E-commerce",
];
const whatYouGetCards = [
    {
        image: letterImage,
        alt: "Письмо",
        title: "Больше заявок",
        description: "Рост обращений",
    },
    {
        image: lightningImage,
        alt: "Молния",
        title: "Быстрые ответы",
        description: "Клиенты оперативно получают ответы",
    },
    {
        image: paperImage,
        alt: "Документ",
        title: "Меньше нагрузки",
        description: "Автоматизация ручной работы",
    },
];

export const ChatbotsPage = () => {
    return (
        <div className={styles.container}>
            <Hero heroTitle="Чат-боты" image={chatBotImage} />
            <Features
                featuresText={featuresText}
                checklistItems={checklistItems}
                checklistItems2={checklistItems2}
                tagsListItems={tagsListItems}
            />
            <WhatYouGet cards={whatYouGetCards} />
        </div>
    );
};
