import ConfirmationApplicationPage from "@pages/ConfirmationApplicationPage/ConfirmationApplicationPage";
import UserContactsPage from "@pages/UserContactsPage/UserContactsPage";
import { useReducer } from "react";
import { useNavigate } from "react-router";

const initState = {
    step: 0,
    data: [{}, {}, {}, {}, {}],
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

const ContactsPageForm = () => {
    const navigate = useNavigate();

    const [formState, dispatch] = useReducer(formReducer, initState);

    const handleClickBack = () => {
        navigate(-1);
    };

    const handleClickNext = () => {
        dispatch({ type: "SET_STEP", step: formState.step + 1 });
    };

    switch (formState.step) {
        case 0:
            return (
                <UserContactsPage
                    onClickBack={handleClickBack}
                    onClickNext={handleClickNext}
                    brief={formState.data}
                />
            );
        default:
            return <ConfirmationApplicationPage />;
    }
};

export default ContactsPageForm;
