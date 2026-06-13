import { createContext, useReducer, useContext } from "react";
import costPagesContent from "@constants/costForm";

// Начальное состояние для выбранной задачи
const getInitialTaskState = (taskIndex) => {
    const task = costPagesContent.tasks[taskIndex];
    if (!task) return { selectedOptions: [], totalCost: 0 };

    const baseOptions = task.task.baseOptions
    const selectedOptions = task.steps.map(() => []);

    return {
        baseOptions,
        selectedOptions,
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
            const { taskIndex, stepIndex, optionIndex: option, selectType } = action;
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

            const totalCost = calculateTotalCost(task, newSelectedOptions);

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

        case "REMOVE_OPTION": {
            const { taskIndex, stepIndex, optionText } = action;
            const taskState = state.tasksStates[taskIndex];
            const task = costPagesContent.tasks[taskIndex];

            const newSelectedOptions = taskState.selectedOptions.map((stepOptions, idx) => {
                if (idx !== stepIndex) return stepOptions;
                return stepOptions.filter((text) => text !== optionText);
            });

            const totalCost = calculateTotalCost(task, newSelectedOptions);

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

const calculateTotalCost = (task, selectedOptions) => {
    let totalCost = task.baseCost || 0;

    selectedOptions.forEach((stepOptions, stepIdx) => {
        stepOptions.forEach((selectedText) => {
            const option = task.steps[stepIdx]?.content.find(
                (opt) => opt.selectedText === selectedText
            );

            if (option.coefficient) {
                totalCost = Math.round(totalCost * option.coefficient);
                
            } else if (option.cost) {
                totalCost += option.cost;
            }
        });
    });

    return totalCost;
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