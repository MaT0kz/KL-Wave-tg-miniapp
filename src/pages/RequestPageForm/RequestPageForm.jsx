import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import { MultipleSelectList } from "@components/MultipleSelectList/MultipleSelectList";
import { SingleSelectList } from "@components/SingleSelectList/SingleSelectList";
import {
    requestOptionsNames,
    MAX_STEPS_COUNT,
    questions,
    trackerSteps,
} from "@constants/requestForm";
import ConfirmationApplicationPage from "@pages/ConfirmationApplicationPage/ConfirmationApplicationPage";
import { RequestEstimate } from "@pages/request/RequestEstimate/RequestEstimate";
import RequestForm from "@pages/request/RequestForm/RequestForm";
import UserContactsPage from "@pages/UserContactsPage/UserContactsPage";
import { useReducer, useState } from "react";

const initState = {
    step: 0,
    data: [{}, {}, {}, {}],
};

const QuestionSwitcher = ({ step, setAnswer, state, handleContactsSubmit }) => {
    switch (step) {
        case 0:
        case 1:
        case 3:
            return <SingleSelectList options={questions[step].variants} onSelect={setAnswer}/>;
        case 2:
            return <MultipleSelectList options={questions[step].variants} onChange={setAnswer}/>;
        case 4:
            return (
                <RequestEstimate
                    estimateOptionsNames={requestOptionsNames}
                    calculatedCost={"300,000"}
                    answers={state.data}
                />
            );
        case 5:
            return (
                <UserContactsPage 
                    brief={state.data}
                    onClickNext={handleContactsSubmit}
                />
            );
        default:
            return <ConfirmationApplicationPage />;
    }
};

const formReducer = (state, action) => {
    switch (action.type) {
        case "SET_FIELD": 
        {
            const nextData = [...state.data];
            nextData[action.step] = action.value;
            return { ...state, data: nextData };
        }
        case "SET_STEP":
            return { ...state, step: action.step };
        case "SET_VALID":
            return { ...state, isValid: action.isValid };
        default:
            return state;
    }
};

const isAnswerEmpty = (answer) => {
    return answer == null || answer === "" || (Array.isArray(answer) && answer.length === 0) 
}

const RequestPageForm = () => {
    const [formState, dispatch] = useReducer(formReducer, initState);
    const [answer, setAnswer] = useState(null);

    const handleClickBack = () => {
        dispatch({ type: "SET_STEP", step: formState.step - 1 });
    };

    const handleClickNext = () => {
        if (formState.step === MAX_STEPS_COUNT 
            || (isAnswerEmpty(answer) && formState.step < MAX_STEPS_COUNT - 2)) return;

        if (formState.step < MAX_STEPS_COUNT - 1) {
            dispatch({ type: "SET_FIELD", step: formState.step, value: answer });
        }
        setAnswer(null);

        dispatch({ type: "SET_STEP", step: formState.step + 1 });
    };

    const handleContactsSubmit = () => {
        dispatch({ type: "SET_STEP", step: formState.step + 1 });
    };

    return (
        <RequestForm
            trackerStepsList={trackerSteps}
            trackerStep={formState.step}
            questionText={questions[formState.step]?.title || "Оценка проекта"}
            isButtonsShown={![5, 6].includes(formState.step)}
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
                        disabled={isAnswerEmpty(answer) && formState.step < MAX_STEPS_COUNT - 2}
                    >
                        {formState.step !== MAX_STEPS_COUNT - 2
                            ? "Далее"
                            : "Оставить заявку"}
                    </ButtonComponent>
                </>
            }
        >
            <QuestionSwitcher step={formState.step} setAnswer={setAnswer} state={formState} handleContactsSubmit={handleContactsSubmit} />
        </RequestForm>
    );
};

export default RequestPageForm;
