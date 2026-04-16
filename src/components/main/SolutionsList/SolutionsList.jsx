import styles from './SolutionsList.module.css'
import { SolutionCard } from '../SolutionCard/SolutionCard'

import chatBotImage from '../../../assets/images/main/chat-bot.jpg'
import chatBotIcon1 from '../../../assets/images/main/support-icon.svg';
import chatBotIcon2 from '../../../assets/images/main/chat-icon.svg';

import miniappsImage from '../../../assets/images/main/mini-apps.png';
import miniappsIcon1 from '../../../assets/images/main/phone-icon.svg';
import miniappsIcon2 from '../../../assets/images/main/dots.svg';

import autoImage from '../../../assets/images/main/automatization.jpg';
import autoIcon1 from '../../../assets/images/main/settings-icon.svg';
import autoIcon2 from '../../../assets/images/main/db-icon.svg';

export const SolutionsList = () => {
    return (
        <div className={styles.solutionsList}>
            <SolutionCard
                cardTitle={'Чат-боты'}
                cardText={'Автоматизация продаж и поддержки'}
                imagePath={chatBotImage}
                advantageText={'+30% заявок'}
                cardIconsPaths={[chatBotIcon1, chatBotIcon2]}>
            </SolutionCard>
            <SolutionCard
                cardTitle={'Mini Apps'}
                cardText={'Мини-приложения внутри мессенджеров'}
                imagePath={miniappsImage}
                advantageText={'+25% к конверсии'}
                cardIconsPaths={[miniappsIcon1, miniappsIcon2]}>
            </SolutionCard>
            <SolutionCard
                cardTitle={'Автоматизация'}
                cardText={'CRM / Интеграции / API / Производственное ПО'}
                imagePath={autoImage}
                advantageText={'-40% ручной работы'}
                cardIconsPaths={[autoIcon1, autoIcon2]}>
            </SolutionCard>
        </div>
    )
}