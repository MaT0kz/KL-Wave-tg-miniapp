import styles from "./MiniAppsPage.module.css";
import { Hero } from "@components/Hero/Hero";
import { Features } from "@components/Features/Features"
import { WhatYouGet } from "@components/WhatYouGet/WhatYouGet"
import ButtonComponent from "@components/ButtonComponent/ButtonComponent"

import gearWheelImage from '@assets/images/main/gear-wheel.png';
import likeImage from '@assets/images/main/like.png';
import toolsImage from '@assets/images/main/tools.png';
import miniAppsImage from '@assets/images/main/mini-apps.png'

const featuresText = "Разрабатываем мини-приложения внутри мессенджеров для автоматизации процессов, работы с клиентами и увеличения конверсии.";
const checklistItems = [
    "Telegram Mini Apps",
    "Max Mini Apps",
    "Платежи и формы",
    "Интеграция с CRM и API"
]
const checklistItems2 = [
    "Цифровизация услуг компании",
    "Запуск цифровых сервисов для клиентов",
    "Цифровизация услуг компании",
    "Разработка сервисов под задачи бизнеса"
]
const tagsListItems = [
    "Малый и средний бизнес",
    "Сервисы, SaaS",
    "B2B",
    "Производственные компании"
]
const whatYouGetCards = [
    {
      image: gearWheelImage,
      alt: "Шестеренка",
      title: "Комплексное решение",
      description: "Разработка и внедрение под ключ"
    },
    {
      image: likeImage,
      alt: "Палец вверх",
      title: "Удобство пользования",
      description: "Работа без установки приложения"
    },
    {
      image: toolsImage,
      alt: "Набор инструментов",
      title: "Сервис для бизнеса",
      description: "Готовое решение под ваши задачи"
    }
];

export const MiniAppsPage = () => {

  return (
    <main className={styles.container}>
      <Hero heroTitle="Mini Apps" image={miniAppsImage} />
      <Features featuresText={featuresText} checklistItems={checklistItems} checklistItems2={checklistItems2} tagsListItems={tagsListItems} />
      <WhatYouGet cards={whatYouGetCards} />
      <ButtonComponent isWidthGriddy={true}>
          На главную
      </ButtonComponent>
    </main>
  );
}