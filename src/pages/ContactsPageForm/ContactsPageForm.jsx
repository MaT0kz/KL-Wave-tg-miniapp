import ConfirmationApplicationPage from "@pages/ConfirmationApplicationPage/ConfirmationApplicationPage";
import UserContactsPage from "@pages/UserContactsPage/UserContactsPage";
import { useReducer } from "react";
import { useNavigate } from "react-router";
import { useForm } from "@components/FormContext/FormContext";

const ContactsPageForm = () => {
    const navigate = useNavigate();

    const { formState, dispatch } = useForm();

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
