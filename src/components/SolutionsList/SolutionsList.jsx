import styles from "./SolutionsList.module.css";
import { SolutionCard } from "../SolutionCard/SolutionCard";

import chatBotImage from "@assets/images/main/chat-bot.jpg";
import chatBotIcon1 from "@assets/images/main/support-icon.svg?react";
import chatBotIcon2 from "@assets/images/main/chat-icon.svg?react";

import miniappsImage from "@assets/images/main/mini-apps.png";
import miniappsIcon1 from "@assets/images/main/phone-icon.svg?react";
import miniappsIcon2 from "@assets/images/main/dots.svg?react";

import autoImage from "@assets/images/main/automatization.jpg";
import autoIcon1 from "@assets/images/main/settings-icon.svg?react";
import autoIcon2 from "@assets/images/main/db-icon.svg?react";
import SectionTitle from "@components/SectionTitle/SectionTitle";
import { ROUTER } from "../../utils/router";

export const SolutionsList = () => {
    return (
        <div className={styles.solutionsList}>
            <SectionTitle title="Наши решения" />
            <SolutionCard
                cardTitle={"Чат-боты"}
                cardText={"Автоматизация продаж и поддержки"}
                imagePath={chatBotImage}
                advantageText={"+30% заявок"}
                cardIconsPaths={[chatBotIcon1, chatBotIcon2]}
                navigateTo={ROUTER.INDEX.children.CHAT_BOTS}
            ></SolutionCard>
            <SolutionCard
                cardTitle={"Mini Apps"}
                cardText={"Мини-приложения внутри мессенджеров"}
                imagePath={miniappsImage}
                advantageText={"+25% к конверсии"}
                cardIconsPaths={[miniappsIcon1, miniappsIcon2]}
                navigateTo={ROUTER.INDEX.children.MINI_APPS}
            ></SolutionCard>
            <SolutionCard
                cardTitle={"Автоматизация"}
                cardText={"CRM / Интеграции / API / Производственное ПО"}
                imagePath={autoImage}
                advantageText={"-40% ручной работы"}
                cardIconsPaths={[autoIcon1, autoIcon2]}
                navigateTo={ROUTER.INDEX.children.AUTOMATION}
            ></SolutionCard>
        </div>
    );
};
