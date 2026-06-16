import styles from './CostPageForm.module.css'
import ButtonComponent from '@components/ButtonComponent/ButtonComponent'
import CostPage from "../CostPage/CostPage"
import { useCostContext } from '../CostContext'
import costPagesContent from '@constants/costForm'
import { useNavigate, Navigate } from 'react-router'
import { ROUTER } from '@utils/router'
import CostContactForm from "../CostContactForm/CostContactForm"
import CostConfirmPage from "../CostConfirmPage/CostConfirmPage"

const CostFormSwitcher = ({
    task,
    quantity,
    step,
    lastStep,
    questionTitle,
    baseCost,
    totalCost,
    currentStepContent,
    baseOptions,
    selectedOptions,

    handleChangeQuantity,
    handleSelectOption,
    handleDeleteOption,

    buttons
}) => {

    if (step >= 0 && step < lastStep)
        return (
            <CostPage
                quantity={quantity}
                handleChangeQuantity={handleChangeQuantity}
                stepsCount={lastStep}
                currentStep={step}
                question={questionTitle}
                cardsContent={currentStepContent}
                baseCost={baseCost}
                currentCost={totalCost}
                baseOptions={baseOptions}
                selectedOptions={selectedOptions}
                buttons={buttons}
                handleSelectOption={handleSelectOption}
            ></CostPage>
        )

    else if (step == lastStep)
        return (
            <CostConfirmPage
                taskInfo={task}
                buttons={buttons}
                stepsCount={lastStep}
                baseCost={baseCost}
                totalCost={totalCost}
                selectedOptions={selectedOptions}
                handleDeleteOption={handleDeleteOption}
            ></CostConfirmPage>

        )

    else {
        return (
            <CostContactForm></CostContactForm>
        )
    }
}


const CostPageForm = () => {

    const navigate = useNavigate()

    const { costState, dispatch } = useCostContext();
    const taskIndex = costState.selectedTask;
    const task = taskIndex != null ? costPagesContent.tasks[taskIndex] : undefined;
    const taskState = taskIndex != null ? costState.tasksStates[taskIndex] : undefined;

    if (taskIndex == null || !task || !taskState) {
        return (
            <Navigate
                to={`/${ROUTER.COST.path}/${ROUTER.COST.children.TASK_SELECTION}`}
                replace
            />
        );
    }

    const baseCost = task.baseCost
    const totalCost = taskState.totalCost
    const quantity = taskState.quantity

    let question = ''
    let currentData = []
    let baseOptions = []
    let currentSelectedOptions = []

    if (task.steps[taskState.currentStep]) {
        question = task.steps[taskState.currentStep].question;
        currentData = task.steps[taskState.currentStep].content;
        baseOptions = taskState.baseOptions;
        currentSelectedOptions = taskState.selectedOptions[taskState.currentStep];
    }

    const selectedOptions = taskState.selectedOptions.flat() || [];

    const handleNextStep = () => {
        const nextStep = taskState.currentStep + 1;

        if (nextStep <= task.steps.length) {
            dispatch({ type: "SET_STEP", taskIndex, step: nextStep });

        } else {
            dispatch({ type: "COMPLETE_TASK", taskIndex });
            navigate(`/${ROUTER.COST.path}/${ROUTER.COST.children.CONTACTS_FORM}`)
        }
    };

    const handlePrevStep = () => {
        const prevStep = taskState.currentStep - 1;
        console.log(prevStep);
        if (prevStep >= 0) {
            dispatch({ type: "SET_STEP", taskIndex, step: prevStep });
        } else {
            navigate(`/${ROUTER.COST.path}/${ROUTER.COST.children.TASK_SELECTION}`)
        }
    };

    const handleSelectOption = (optionIndex, selectType, optionCost) => {
        dispatch({
            type: "SELECT_OPTION",
            taskIndex,
            stepIndex: taskState.currentStep,
            optionIndex,
            selectType,
            optionCost,
        });
    };

    const handleDeleteOption = (optionName) => {
        const stepIndex = taskState.selectedOptions.findIndex(
            stepOptions => stepOptions.includes(optionName)
        );

        if (stepIndex === -1) return;

        dispatch({
            type: "REMOVE_OPTION",
            taskIndex,
            stepIndex: stepIndex,
            optionText: optionName,
        });
    };

    const handleChangeQuantity = (selectedText, delta) => {
        dispatch({
            type: "CHANGE_QUANTITY",
            taskIndex,
            stepIndex: taskState.currentStep,
            selectedText,
            delta,
        });
    };


    /* console.log(taskState); */

    return (
        <CostFormSwitcher
            task={task}
            quantity={quantity}
            step={taskState.currentStep + 2}
            lastStep={taskState.stepsCount + 2}
            baseCost={baseCost}
            totalCost={totalCost}

            questionTitle={question}
            currentStepContent={currentData}
            selectedOptions={selectedOptions}
            baseOptions={baseOptions}

            handleChangeQuantity={handleChangeQuantity}
            handleSelectOption={handleSelectOption}
            handleDeleteOption={handleDeleteOption}
            buttons={
                <div className={styles.moveBtns}>
                    <ButtonComponent
                        isWidthGriddy={true}
                        isContentCentered={true}
                        isSecondStyle={true}
                        onClick={handlePrevStep}
                    >
                        Назад
                    </ButtonComponent>
                    <ButtonComponent
                        isWidthGriddy={true}
                        isContentCentered={true}
                        isSecondStyleUsed={true}
                        onClick={handleNextStep}
                        disabled={currentSelectedOptions.length === 0 && taskState.currentStep != taskState.stepsCount}
                    >
                        {taskState.currentStep == taskState.stepsCount ? 'К заявке' : 'Далее'}
                    </ButtonComponent>
                </div>
            }
        ></CostFormSwitcher>
    );
};

export default CostPageForm
