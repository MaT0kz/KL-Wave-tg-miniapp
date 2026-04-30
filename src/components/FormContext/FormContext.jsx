import { createContext, useReducer, useContext } from "react";

const initState = {
    isBriefingStarted: false,
    step: 0,
    data: [{}, {}, {}, {}, {}],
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
        case "RESET_STEP":
            return { ...state, step: 0 };
        case "SET_STATE_BREIF":
            return { ...state, isBriefingStarted: action.isBriefingStarted }
        default:
            return state;
    }
};

const FormContext = createContext();

export const FormProvider = ({ children }) => {
    const [formState, dispatch] = useReducer(formReducer, initState);

    return (
        <FormContext.Provider value={{ formState, dispatch }}>
            {children}
        </FormContext.Provider>
    );
};

export const useFormContext = () => {
    const context = useContext(FormContext);
    if (!context) {
        throw new Error("useForm must be used within FormProvider");
    }
    return context;
};