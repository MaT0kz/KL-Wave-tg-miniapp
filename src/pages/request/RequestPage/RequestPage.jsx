import styles from './RequestPage.module.css'
import SectionTitle from '@components/SectionTitle/SectionTitle'
import { Tracker } from '@components/Tracker/Tracker'



export const RequestPage = ({ questionText, children, trackerStepsList, buttons, isMoveButtons = true }) => {
    return (
        <div className={styles.requestPage}>
            <Tracker stepsList={trackerStepsList}></Tracker>
            <div className={styles.questionContent}>
                <SectionTitle title={questionText}></SectionTitle>
                {children}
            </div>
            {
                isMoveButtons ?
                    <div className={styles.moveButtons}>
                        {buttons}
                    </div>
                    :
                    <div className={styles.sendButtons}>
                        {buttons}
                    </div>
            }
        </div>
    )
}


/* const optionsList = [
    'Сайт',
    'Веб-сервис',
    'Мобильное приложение',
    'Telegram Mini App',
    'Другое',
]

const steps = ['Тип', 'ЦА', 'Функции', 'Сроки', 'Цена']
const ests = [
  { "name": "Тип", "value": "Мини-апп в MAX" },
  { "name": "ЦА", "value": "Клиенты, сотрудники, новая аудитория" },
  { "name": "Функции", "value": "Авторизация, оплата, AI-функции" },
  { "name": "Сроки", "value": "Срочно (до месяца)" }
]

    <RequestPage
          trackerStepsList={steps}
          questionText='Оценка проекта'
          buttonText='Далее'
          isMoveButtons={true}
          buttons={
            <>
              <ButtonComponent isWidthGriddy={true} isContentCentered={true} isSecondStyle={true}>
                Назад
              </ButtonComponent>
              <ButtonComponent isWidthGriddy={true} isContentCentered={true}>
                Отправить
              </ButtonComponent>
            </>
          }
        >
          <RequestEstimate estimateOptionsList={ests} calculatedCost={'300,000'}></RequestEstimate>
    </RequestPage>*/