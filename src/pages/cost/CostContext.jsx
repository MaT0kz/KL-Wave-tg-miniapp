import { createContext, useReducer, useContext } from "react";
import costPagesContent from "@constants/costForm";


const getInitialTaskState = (taskIndex) => {
    const task = costPagesContent.tasks[taskIndex];
    if (!task) return { selectedOptions: [], totalCost: 0 };

    const baseOptions = task.task.baseOptions
    const selectedOptions = task.steps.map(() => []);

    return {
        baseOptions,
        selectedOptions,
        quantity: 1,
        totalCost: task.baseCost || 0,
        currentStep: 0,
        stepsCount: task.steps.length,
        isCompleted: false,
    };
};

const initState = {
    isCostCalculationStarted: false,
    selectedTask: null,
    tasksStates: {
        0: getInitialTaskState(0),
        1: getInitialTaskState(1),
        2: getInitialTaskState(2),
    },
};

const costReducer = (state, action) => {
    switch (action.type) {
        case "START_CALCULATION":
            return {
                ...state,
                isCostCalculationStarted: true,
                selectedTask: action.taskIndex,
            };

        case "SET_SELECTED_TASK":
            return {
                ...state,
                selectedTask: action.taskIndex,
            };

        case "SELECT_OPTION": {
            const { taskIndex, stepIndex, optionIndex: option, selectType, optionCost } = action;
            const taskState = state.tasksStates[taskIndex];
            let currentStepOptions = [...taskState.selectedOptions[stepIndex]];

            if (selectType === "single") {
                currentStepOptions = [option];
            } else if (selectType === "multiple") {
                if (currentStepOptions.includes(option)) {
                    currentStepOptions = currentStepOptions.filter(i => i !== option);
                } else {
                    currentStepOptions.push(option);
                }
            }

            const task = costPagesContent.tasks[taskIndex];
            const newSelectedOptions = [...taskState.selectedOptions];
            newSelectedOptions[stepIndex] = currentStepOptions;

            // Найти шаг с counter
            let stepWithCounter = -1;
            for (let i = 0; i < task.steps.length; i++) {
                if (task.steps[i]?.content.some(opt => opt.mode === "counter")) {
                    stepWithCounter = i;
                    break;
                }
            }

            const counterSelected = taskState.selectedOptions[stepWithCounter]?.some((selectedText) => {
                const opt = task.steps[stepWithCounter]?.content.find(
                    (c) => c.selectedText === selectedText
                );
                return opt?.mode === "counter";
            });

            const selectedOptionData = task.steps[stepIndex]?.content.find(
                (opt) => opt.selectedText === option
            );
            const isCounterOption = selectedOptionData?.mode === "counter";

            const newQuantity = isCounterOption ? taskState.quantity : 1;

            const totalCost = calculateTotalCost(task, newSelectedOptions, newQuantity, isCounterOption);

            return {
                ...state,
                tasksStates: {
                    ...state.tasksStates,
                    [taskIndex]: {
                        ...taskState,
                        selectedOptions: newSelectedOptions,
                        quantity: newQuantity,
                        totalCost,
                    },
                },
            };
        }

        case "REMOVE_OPTION": {
            const { taskIndex, stepIndex, optionText } = action;
            const taskState = state.tasksStates[taskIndex];
            const task = costPagesContent.tasks[taskIndex];

            const newSelectedOptions = taskState.selectedOptions.map((stepOptions, idx) => {
                if (idx !== stepIndex) return stepOptions;
                return stepOptions.filter((text) => text !== optionText);
            });


            const activeCounterOption = newSelectedOptions[stepIndex]?.some((selectedText) => {
                const option = task.steps[stepIndex]?.content.find(
                    (opt) => opt.selectedText === selectedText
                );
                return option?.mode === "counter";
            });

            const totalCost = calculateTotalCost(task, newSelectedOptions, taskState.quantity, activeCounterOption || false);

            return {
                ...state,
                tasksStates: {
                    ...state.tasksStates,
                    [taskIndex]: {
                        ...taskState,
                        selectedOptions: newSelectedOptions,
                        totalCost,
                    },
                },
            };
        }

        case "SET_STEP": {
            const { taskIndex, step } = action;
            const taskState = state.tasksStates[taskIndex];

            return {
                ...state,
                tasksStates: {
                    ...state.tasksStates,
                    [taskIndex]: {
                        ...taskState,
                        currentStep: step,
                    },
                },
            };
        }

        case "CHANGE_QUANTITY": {
            const { taskIndex, delta } = action;
            const taskState = state.tasksStates[taskIndex];
            const task = costPagesContent.tasks[taskIndex];

            let stepWithCounter = -1;
            for (let i = 0; i < task.steps.length; i++) {
                const hasCounter = task.steps[i]?.content.some(
                    (opt) => opt.mode === "counter"
                );
                if (hasCounter) {
                    stepWithCounter = i;
                    break;
                }
            }

            const currentStepOptions = taskState.selectedOptions[stepWithCounter];

            const isCounterSelected = currentStepOptions?.some((selectedText) => {
                const option = task.steps[stepWithCounter]?.content.find(
                    (opt) => opt.selectedText === selectedText
                );
                return option?.mode === "counter";
            });

            if (!isCounterSelected) {
                return state;
            }

            const counterOption = task.steps[stepWithCounter]?.content.find(
                (opt) => opt.mode === "counter"
            );

            const maxQuantity = counterOption?.tipValue || 100;
            const nextQuantity = Math.max(1, Math.min(maxQuantity, taskState.quantity + delta));

            const totalCost = calculateTotalCost(task, taskState.selectedOptions, nextQuantity, true);

            return {
                ...state,
                tasksStates: {
                    ...state.tasksStates,
                    [taskIndex]: {
                        ...taskState,
                        quantity: nextQuantity,
                        totalCost,
                    },
                },
            };
        }

        case "COMPLETE_TASK": {
            const { taskIndex } = action;
            const taskState = state.tasksStates[taskIndex];

            return {
                ...state,
                tasksStates: {
                    ...state.tasksStates,
                    [taskIndex]: {
                        ...taskState,
                        isCompleted: true,
                    },
                },
            };
        }

        case "RESET_CALCULATION":
            return {
                ...state,
                selectedTask: null,
                tasksStates: {
                    0: getInitialTaskState(0),
                    1: getInitialTaskState(1),
                    2: getInitialTaskState(2),
                },
            };

        default:
            return state;
    }
};

const calculateTotalCost = (task, selectedOptions, quantity, hasCounterOption) => {
    let totalCost = task.baseCost || 0;
    let multiplier = 1;

    selectedOptions.forEach((stepOptions, stepIdx) => {
        stepOptions.forEach((selectedText) => {
            const option = task.steps[stepIdx]?.content.find(
                (opt) => opt.selectedText === selectedText
            );

            if (!option) return;

            if (option.mode === "counter") {
                return;
            }


            if (option.coefficient) {
                multiplier *= Number(option.coefficient);
            } else if (option.cost) {

                if ((task.baseCost === 0 || task.baseCost == null) && hasCounterOption) {
                    totalCost += option.cost * quantity;
                } else {
                    totalCost += option.cost;
                }
            }
        });
    });

    return Math.round(totalCost * multiplier);
};

const CostContext = createContext();

export const CostProvider = ({ children }) => {
    const [costState, dispatch] = useReducer(costReducer, initState);

    return (
        <CostContext.Provider value={{ costState, dispatch }}>
            {children}
        </CostContext.Provider>
    );
};

export const useCostContext = () => {
    const context = useContext(CostContext);
    if (!context) {
        throw new Error("useCostContext must be used within CostProvider");
    }
    return context;
};