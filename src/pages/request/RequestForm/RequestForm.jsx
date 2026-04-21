import Tracker from "@components/Tracker/Tracker";
import styles from "./RequestForm.module.css";
import SectionTitle from "@components/SectionTitle/SectionTitle";

const RequestForm = ({
    questionText,
    children,
    trackerStepsList,
    trackerStep,
    isTrackerShown = true,
    isButtonsShown = true,
    buttons,
    isMoveButtons = true,
}) => {
    return (
        <div className={styles.requestPage}>
            {isTrackerShown ? (
                <Tracker
                    stepsList={trackerStepsList}
                    currentStep={trackerStep}
                />
            ) : (
                ""
            )}
            <div className={styles.questionContent}>
                {isTrackerShown ? <SectionTitle title={questionText} /> : ""}
                {children}
            </div>
            {isButtonsShown ? (
                isMoveButtons ? (
                    <div className={styles.moveButtons}>{buttons}</div>
                ) : (
                    <div className={styles.sendButtons}>{buttons}</div>
                )
            ) : (
                ""
            )}
        </div>
    );
};

export default RequestForm;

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
          isMoveButtons={true}
          buttons={
            <>
              <ButtonComponent isWidthGriddy={true} isContentCentered={true} >
                Назад
              </ButtonComponent>
              <ButtonComponent isWidthGriddy={true} isContentCentered={true} isSecondStyleUsed={true}>
                Далее
              </ButtonComponent>
            </>
          }
        >
          <RequestEstimate estimateOptionsList={ests} calculatedCost={'300,000'}></RequestEstimate>
    </RequestPage>*/
