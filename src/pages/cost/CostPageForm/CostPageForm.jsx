import CostPage from "../CostPage/CostPage"
import { useCostContext } from '../CostContext'
import costPagesContent from '@constants/costForm'
import { useNavigate } from 'react-router'
import { ROUTER } from '@utils/router'
import CostContactForm from "../CostContactForm/CostContactForm"
import CostConfirmPage from "../CostConfirmPage/CostConfirmPage"

const CostFormSwitcher = ({
    step,
    lastStep,
    questionTitle,
    baseCost,
    totalCost,
    currentStepContent,
    baseOptions,
    selectedOptions,
    handleSelectOption,
    handleClickBack,
    handleClickNext,
    
}) => {

    if (step >= 0 && step < lastStep)
        return (
            <CostPage
                stepsCount={lastStep}
                currentStep={step}
                question={questionTitle}
                cardsContent={currentStepContent}
                baseCost={baseCost}
                currentCost={totalCost}
                baseOptions={baseOptions}
                selectedOptions={selectedOptions}
                handleClickBack={handleClickBack}
                handleClickNext={handleClickNext}
                handleSelectOption={handleSelectOption}
            ></CostPage>
        )

    else
        return (
            <CostConfirmPage></CostConfirmPage>
            /* <CostContactForm></CostContactForm> */
        )
}


const CostPageForm = () => {

    const navigate = useNavigate()

    const { costState, dispatch } = useCostContext();
    const taskIndex = costState.selectedTask;

    const taskState = costState.tasksStates[taskIndex];
    const task = costPagesContent.tasks[taskIndex];

    const baseCost = task.baseCost
    const totalCost = taskState.totalCost
    const question = task.steps[taskState.currentStep].question
    const currentData = task.steps[taskState.currentStep].content;

    const baseOptions = taskState.baseOptions
    const selectedOptions = taskState.selectedOptions.flat() || [];

    const handleNextStep = () => {
        const nextStep = taskState.currentStep + 1;

        if (nextStep < task.steps.length) {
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

    /* console.log(taskState); */

    return (
        <CostFormSwitcher
            step={taskState.currentStep}
            lastStep={taskState.stepsCount}
            questionTitle={question}
            baseCost={baseCost}
            totalCost={totalCost}
            currentStepContent={currentData}
            selectedOptions={selectedOptions}
            baseOptions={baseOptions}

            handleSelectOption={handleSelectOption}
            handleClickBack={handlePrevStep}
            handleClickNext={handleNextStep}
        ></CostFormSwitcher>
    );
};

export default CostPageForm
