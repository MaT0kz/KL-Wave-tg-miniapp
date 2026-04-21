import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import { MultipleSelectList } from "@components/MultipleSelectList/MultipleSelectList";
import { SingleSelectList } from "@components/SingleSelectList/SingleSelectList";
import CompanyContactsPage from "@pages/CompanyContactsPage/CompanyContactsPage";
import ConfirmationApplicationPage from "@pages/ConfirmationApplicationPage/ConfirmationApplicationPage";
import { RequestEstimate } from "@pages/request/RequestEstimate/RequestEstimate";
import RequestForm from "@pages/request/RequestForm/RequestForm";
import UserContactsPage from "@pages/UserContactsPage/UserContactsPage";
import { useReducer } from "react";

const trackerSteps = ["Тип", "ЦА", "Функции", "Сроки", "Цена"];
const ests = [
    { name: "Тип", value: "Мини-апп в MAX" },
    { name: "ЦА", value: "Клиенты, сотрудники, новая аудитория" },
    { name: "Функции", value: "Авторизация, оплата, AI-функции" },
    { name: "Сроки", value: "Срочно (до месяца)" },
];

const questions = [
    {
        title: "Что нужно сделать?",
        variants: [
            "Сайт",
            "Веб-сервис",
            "Мобильное приложение",
            "Telegram Mini App",
            "Другое",
        ],
    },
    {
        title: "Для кого?",
        variants: [
            "Клиенты (внешние)",
            "Сотрудники",
            "Новая аудитория",
            "Все выше перечисленное",
        ],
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
        ],
    },
    {
        title: "Насколько срочно?",
        variants: [
            "Срочно (до месяца)",
            "Средне (1-3 месяца)",
            "Не спешим (до года)",
            "Другое",
        ],
    },
];
const MAX_STEPS_COUNT = 6;

const initState = {
    step: 0,
    data: [{}, {}, {}, {}, {}],
};

const QuestionSwitcher = ({ step }) => {
    switch (step) {
        case 0:
        case 1:
        case 3:
            return <SingleSelectList options={questions[step].variants} />;
        case 2:
            return <MultipleSelectList options={questions[step].variants} />;
        case 4:
            return (
                <RequestEstimate
                    estimateOptionsList={ests}
                    calculatedCost={"300,000"}
                />
            );
        case 5:
            return <UserContactsPage isNotOnRequestPage={false} />;
        default:
            return <ConfirmationApplicationPage />;
    }
};

const formReducer = (state, action) => {
    switch (action.type) {
        case "SET_FIELD":
            return {
                ...state,
                data: { ...state.data, [action.field]: action.value },
            };
        case "SET_STEP":
            return { ...state, step: action.step };
        case "SET_VALID":
            return { ...state, isValid: action.isValid };
        default:
            return state;
    }
};

const RequestPageForm = () => {
    const [formState, dispatch] = useReducer(formReducer, initState);

    const handleClickBack = () => {
        dispatch({ type: "SET_STEP", step: formState.step - 1 });
    };

    const handleClickNext = () => {
        if (formState.step === MAX_STEPS_COUNT) return;
        dispatch({ type: "SET_STEP", step: formState.step + 1 });
    };

    return (
        <RequestForm
            trackerStepsList={trackerSteps}
            trackerStep={formState.step}
            questionText={questions[formState.step]?.title || "Оценка проекта"}
            isButtonsShown={formState.step !== MAX_STEPS_COUNT}
            isMoveButtons={formState.step !== MAX_STEPS_COUNT - 2}
            isTrackerShown={formState.step <= MAX_STEPS_COUNT - 2}
            buttons={
                <>
                    <ButtonComponent
                        isWidthGriddy={true}
                        isContentCentered={true}
                        isSecondStyle={true}
                        onClick={handleClickBack}
                        disabled={formState.step === 0}
                    >
                        Назад
                    </ButtonComponent>
                    <ButtonComponent
                        isWidthGriddy={true}
                        isContentCentered={true}
                        isSecondStyleUsed={true}
                        onClick={handleClickNext}
                    >
                        {formState.step !== MAX_STEPS_COUNT - 2
                            ? "Далее"
                            : "Оставить заявку"}
                    </ButtonComponent>
                </>
            }
        >
            <QuestionSwitcher step={formState.step} />
        </RequestForm>
    );
};

export default RequestPageForm;
