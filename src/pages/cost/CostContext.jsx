import { createContext, useReducer, useContext, useEffect } from "react";
import costPagesContent from "@constants/costForm";
import { BACKEND_URL } from "@constants/requestForm";

const getInitialTaskState = (taskIndex) => {
    const task = costPagesContent.tasks[taskIndex];
    if (!task) return { selectedOptions: [], totalCost: 0 };

    const baseOptions = task.task.baseOptions;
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

const hasActiveCounterOption = (task, selectedOptions) => {
    for (let stepIdx = 0; stepIdx < selectedOptions.length; stepIdx++) {
        for (const selectedText of selectedOptions[stepIdx]) {
            const option = task.steps[stepIdx]?.content.find(
                (opt) => opt.selectedText === selectedText,
            );
            if (option?.mode === "counter") {
                return true;
            }
        }
    }
    return false;
};

const calculateTotalCost = (task, selectedOptions, quantity, hasCounterOption) => {
    let totalCost = task.baseCost || 0;
    let multiplier = 1;

    selectedOptions.forEach((stepOptions, stepIdx) => {
        stepOptions.forEach((selectedText) => {
            const option = task.steps[stepIdx]?.content.find(
                (opt) => opt.selectedText === selectedText,
            );

            if (!option || option.mode === "counter") {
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
                    currentStepOptions = currentStepOptions.filter((i) => i !== option);
                } else {
                    currentStepOptions.push(option);
                }
            }

            const task = costPagesContent.tasks[taskIndex];
            const newSelectedOptions = [...taskState.selectedOptions];
            newSelectedOptions[stepIndex] = currentStepOptions;

            const selectedOptionData = task.steps[stepIndex]?.content.find(
                (opt) => opt.selectedText === option,
            );
            const isCounterOption = selectedOptionData?.mode === "counter";
            const newQuantity = isCounterOption ? taskState.quantity : 1;
            const counterActive = hasActiveCounterOption(task, newSelectedOptions);
            const totalCost = calculateTotalCost(
                task,
                newSelectedOptions,
                newQuantity,
                counterActive,
            );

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

            const counterActive = hasActiveCounterOption(task, newSelectedOptions);
            const totalCost = calculateTotalCost(
                task,
                newSelectedOptions,
                taskState.quantity,
                counterActive,
            );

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
                    (opt) => opt.mode === "counter",
                );
                if (hasCounter) {
                    stepWithCounter = i;
                    break;
                }
            }

            const currentStepOptions = taskState.selectedOptions[stepWithCounter];

            const isCounterSelected = currentStepOptions?.some((selectedText) => {
                const option = task.steps[stepWithCounter]?.content.find(
                    (opt) => opt.selectedText === selectedText,
                );
                return option?.mode === "counter";
            });

            if (!isCounterSelected) {
                return state;
            }

            const counterOption = task.steps[stepWithCounter]?.content.find(
                (opt) => opt.mode === "counter",
            );

            const maxQuantity = counterOption?.tipValue || 100;
            const nextQuantity = Math.max(1, Math.min(maxQuantity, taskState.quantity + delta));
            const totalCost = calculateTotalCost(
                task,
                taskState.selectedOptions,
                nextQuantity,
                true,
            );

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

        case "SET_TOTAL_COST": {
            const { taskIndex, totalCost } = action;
            const taskState = state.tasksStates[taskIndex];

            return {
                ...state,
                tasksStates: {
                    ...state.tasksStates,
                    [taskIndex]: {
                        ...taskState,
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

const CostContext = createContext();

export const CostProvider = ({ children }) => {
    const [costState, dispatch] = useReducer(costReducer, initState);
    const taskIndex = costState.selectedTask;
    const taskState = taskIndex != null ? costState.tasksStates[taskIndex] : null;
    const optionsKey = taskState ? JSON.stringify(taskState.selectedOptions) : "";
    const quantity = taskState?.quantity ?? 1;

    useEffect(() => {
        if (taskIndex == null || !taskState) {
            return undefined;
        }

        const controller = new AbortController();
        const payload = {
            taskIndex,
            selectedOptions: taskState.selectedOptions,
            quantity: taskState.quantity,
        };

        (async () => {
            try {
                const url = `${BACKEND_URL}/calculatedCost?costJson=${encodeURIComponent(JSON.stringify(payload))}`;
                const response = await fetch(url, { signal: controller.signal });

                if (!response.ok) {
                    return;
                }

                const data = await response.json();

                if (typeof data.calculatedCost === "number" && Number.isFinite(data.calculatedCost)) {
                    dispatch({
                        type: "SET_TOTAL_COST",
                        taskIndex,
                        totalCost: data.calculatedCost,
                    });
                }
            } catch (err) {
                if (err.name !== "AbortError") {
                    console.error("[CostContext] calculatedCost", err);
                }
            }
        })();

        return () => controller.abort();
    }, [taskIndex, optionsKey, quantity]);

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
