import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import { MultipleSelectList } from "@components/MultipleSelectList/MultipleSelectList";
import { SingleSelectList } from "@components/SingleSelectList/SingleSelectList";
import {
    requestOptionsNames,
    MAX_STEPS_COUNT,
    questions,
    trackerSteps,
} from "@constants/requestForm";
import { RequestEstimate } from "@pages/request/RequestEstimate/RequestEstimate";
import RequestForm from "@pages/request/RequestForm/RequestForm";
import { useReducer, useState } from "react";
import { useForm } from "@components/FormContext/FormContext";
import { ROUTER } from "@utils/router";
import { useNavigate } from "react-router-dom";

const QuestionSwitcher = ({ step, setAnswer, state }) => {
    switch (step) {
        case 0:
        case 1:
        case 3:
            return <SingleSelectList
                options={questions[step].variants}
                onSelect={setAnswer}
                placeholderText={questions[step].placeholderText}
            />;
        case 2:
            return <MultipleSelectList
                options={questions[step].variants}
                onChange={setAnswer}
                placeholderText={questions[step].placeholderText}
            />;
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

const isAnswerEmpty = (answer) => {
    return answer == null || answer === "" || (Array.isArray(answer) && answer.length === 0)
}

const RequestPageForm = () => {
    const navigate = useNavigate();
    const { formState, dispatch } = useForm();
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

    return (
        <RequestForm
            trackerStepsList={trackerSteps}
            trackerStep={formState.step}
            questionText={questions[formState.step]?.title || "Оценка проекта"}
            isMoveButtons={formState.step !== MAX_STEPS_COUNT}
            isTrackerShown={formState.step <= MAX_STEPS_COUNT}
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
                        {formState.step !== MAX_STEPS_COUNT
                            ? "Далее"
                            : "Оставить заявку"}
                    </ButtonComponent>
                </>
            }
        >
            <QuestionSwitcher step={formState.step} setAnswer={setAnswer} state={formState} />
        </RequestForm>
    );
};

export default RequestPageForm;
