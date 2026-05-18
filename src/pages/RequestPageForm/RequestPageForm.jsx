import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import { MultipleSelectList } from "@components/MultipleSelectList/MultipleSelectList";
import { SingleSelectList } from "@components/SingleSelectList/SingleSelectList";
import {
    requestOptionsNames,
    MAX_STEPS_COUNT,
    questions,
    trackerSteps,
    BACKEND_URL,
} from "@constants/requestForm";
import { RequestEstimate } from "@pages/request/RequestEstimate/RequestEstimate";
import RequestForm from "@pages/request/RequestForm/RequestForm";
import { useState } from "react";
import { useFormContext } from "@components/FormContext/FormContext";
import { ROUTER } from "@utils/router";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
 
const QuestionSwitcher = ({ step, setAnswer, state, breif, calculatedCost }) => {
    const currentStepData = breif?.[step];

    useEffect(() => {
        if (step === 4) {
            setAnswer(calculatedCost);
        }
    }, [step, calculatedCost, setAnswer]);

    switch (step) {
        case 0:
        case 1:
        case 3:
            return <SingleSelectList
                options={questions[step].variants}
                onSelect={setAnswer}
                placeholderText={questions[step].placeholderText}
                stepData={currentStepData}
            />;
        case 2:
            return <MultipleSelectList
                options={questions[step].variants}
                onChange={setAnswer}
                placeholderText={questions[step].placeholderText}
                stepData={currentStepData}
            />;
        case 4:
            return (
                <RequestEstimate
                    estimateOptionsNames={requestOptionsNames}
                    calculatedCost={calculatedCost}
                    answers={state.data}
                />
            );
    }
};

const isAnswerEmpty = (answer) => {
    return answer == null || answer === "" || (Array.isArray(answer) && answer.length === 0) 
}

/**
 * Проверяет, что первые четыре ячейки брифа заполнены (до экрана цены), чтобы вызвать /calculatedCost.
 * @param {unknown[]} slice — formState.data.slice(0, 4)
 */
function isBriefSliceCompleteForEstimate(slice) {
    const [type, audience, functions, deadlines] = slice;

    const hasType = typeof type === "string" && type.trim().length > 0;
    const hasAudience = typeof audience === "string" && audience.trim().length > 0;
    const hasFunctions = Array.isArray(functions)
        ? functions.length > 0
        : typeof functions === "string" && functions.trim().length > 0;
    const hasDeadlines = typeof deadlines === "string" && deadlines.trim().length > 0;

    return hasType && hasAudience && hasFunctions && hasDeadlines;
}

const RequestPageForm = () => {
    const navigate = useNavigate();
    const { formState, dispatch } = useFormContext();
    const [answer, setAnswer] = useState(null);
    /** Отформатированная сумма для UI и для сохранения в data[4]; «…» пока грузится. */
    const [calculatedCost, setCalculatedCost] = useState("…");

    useEffect(() => {
        if (formState.step !== MAX_STEPS_COUNT) {
            return;
        }

        const slice = formState.data.slice(0, 4);

        if (!isBriefSliceCompleteForEstimate(slice)) {
            setCalculatedCost("—");
            return;
        }

        const controller = new AbortController();

        (async () => {
            setCalculatedCost("…");

            try {
                const briefJson = encodeURIComponent(JSON.stringify(slice));
                const url = `${BACKEND_URL}/calculatedCost?briefJson=${briefJson}`;
                const response = await fetch(url, { signal: controller.signal });
                const rawBody = await response.text();
                const ctype = response.headers.get("content-type") || "";

                if (!response.ok) {
                    throw new Error(
                        `HTTP ${response.status}: ${rawBody.slice(0, 200)}`,
                    );
                }

                if (!ctype.includes("application/json")) {
                    throw new Error(
                        `Ожидался JSON от /calculatedCost, пришло ${ctype.slice(0, 40)}. Для продакшена задайте VITE_API_URL на бэкенд (иначе запрос уходит на хост без API).`,
                    );
                }

                let data;

                try {
                    data = JSON.parse(rawBody);
                } catch {
                    throw new Error(
                        "Ответ /calculatedCost не JSON (часто SPA отдаёт index.html — проверьте VITE_API_URL).",
                    );
                }

                const cost = data.calculatedCost;

                if (typeof cost !== "number" || !Number.isFinite(cost)) {
                    throw new Error(
                        `В ответе нет числа calculatedCost: ${rawBody.slice(0, 200)}`,
                    );
                }

                const formatted = new Intl.NumberFormat("ru-RU").format(cost);

                setCalculatedCost(formatted);
                setAnswer(formatted);
            } catch (err) {
                if (err.name === "AbortError") {
                    return;
                }

                console.error("[RequestPageForm] calculatedCost", err);
                setCalculatedCost("—");
            }
        })();

        return () => controller.abort();
    }, [
        formState.step,
        formState.data[0],
        formState.data[1],
        formState.data[2],
        formState.data[3],
    ]);

    const handleClickBack = () => {
        dispatch({ type: "SET_STEP", step: formState.step - 1 });
    };

    const handleClickNext = () => {
        if (formState.step === MAX_STEPS_COUNT) {
            dispatch({ type: "SET_FIELD", step: formState.step, value: answer });
            navigate(`/${ROUTER.CONTACTS.path}/${ROUTER.CONTACTS.children.CONTACTS_FORM}`);
            return;
        }
        
        if (formState.step < MAX_STEPS_COUNT) {
            dispatch({ type: "SET_FIELD", step: formState.step, value: answer });
        }
        
        setAnswer(null);
        dispatch({ type: "SET_STEP", step: formState.step + 1 });
    };

    const costReady =
        calculatedCost !== "…" && calculatedCost !== "—";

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
                        disabled={
                            formState.step < MAX_STEPS_COUNT
                                ? isAnswerEmpty(answer)
                                : !costReady
                        }
                    >
                        {formState.step !== MAX_STEPS_COUNT
                            ? "Далее"
                            : "Оставить заявку"}
                    </ButtonComponent>
                </>
            }
        >
            <QuestionSwitcher step={formState.step} setAnswer={setAnswer} state={formState} breif={formState.data} calculatedCost={calculatedCost} />
        </RequestForm>
    );
};

export default RequestPageForm;