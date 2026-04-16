import styles from "./AutomationPage.module.css";
import { Hero } from "@components/Hero/Hero";
import { Features } from "@components/Features/Features";
import { WhatYouGet } from "@components/WhatYouGet/WhatYouGet";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";

import clockImage from '@assets/images/main/clock.png';
import screenImage from '@assets/images/main/screen.png';
import paperImage from '@assets/images/main/paper.png';
import automatizationImage from '@assets/images/main/automatization.jpg'

const featuresText = "Разрабатываем системы автоматизации для бизнеса: интеграции, backend-решения и внутренние инструменты для сокращения ручной работы и повышения эффективности процессов.";
const checklistItems=[
  "Автоматическая обработка данных",
  "Backend-сервисы и API",
  "Внутренние инструменты и панели управления"
]
const checklistItems2=[
  "Объединение разных систем",
  "Ускорение бизнес-процессов",
  "Автоматизация обработки данных"
]
const tagsListItems = [
  "Строительные компании",
  "Вендинговый бизнес",
  "Производственные компании",
  "E-commerce"
]
const whatYouGetCards = [
  {
    image: clockImage,
    alt: "Будильник",
    title: "Быстрее процессы",
    description: "Сокращение времени выполнения задач"
  },
  {
    image: screenImage,
    alt: "Монитор",
    title: "Интеграция систем",
    description: "Все инструменты работают вместе"
  },
  {
    image: paperImage,
    alt: "Документ",
    title: "Меньше нагрузки",
    description: "Автоматизация ручной работы"
  }
];

export const AutomationPage = () => {

  return (
    <main className={styles.container}>
      <Hero heroTitle="Автоматизация" image={automatizationImage} />
      <Features featuresText={featuresText} checklistItems={checklistItems}  checklistItems2={checklistItems2} tagsListItems={tagsListItems} />
      <WhatYouGet cards={whatYouGetCards} />
      <ButtonComponent isWidthGriddy={true}>
          На главную
      </ButtonComponent>
    </main>
  );
}