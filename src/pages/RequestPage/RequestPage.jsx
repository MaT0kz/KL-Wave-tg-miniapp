import requestPreview from "@assets/images/main/request-preview.svg?react";
import { ROUTER } from "../../utils/router";
import RequestPageCover from "@pages/request/RequestPageCover/RequestPageCover";
import { useNavigate, Navigate } from "react-router";
import { useFormContext } from "@components/FormContext/FormContext";
import { BACKEND_URL } from "@constants/requestForm";
import toast from "react-hot-toast";

const RequestPage = () => {
    const navigate = useNavigate();
    const { formState, dispatch } = useFormContext();

    if (formState.isBriefingStarted) {
        return <Navigate to={ROUTER.REQUEST.children.REQUEST_FORM} replace />;
    }

    const handleCLick = async () => {
        try {
            const response = await fetch(`${BACKEND_URL}/api/get`)

            if (response.ok) {
                /* получение списка вопросов тут? */ 
                dispatch({ type: "SET_STATE_BREIF", isBriefingStarted: true });
                navigate(ROUTER.REQUEST.children.REQUEST_FORM);

            } else throw new Error(`${response.status}`)

        } catch (err) {
            console.log(err);
            toast.error('Что-то пошло не так, попробуйте позже')
        }
    }

    return (
        <RequestPageCover
            requestTitle={"Создадим ваш проект вместе!"}
            previewImg={requestPreview}
            messageText={"Ответьте на 5 вопросов"}
            additionalText={"Это займет 1–2 минуты"}
            buttonText={"Начать"}
            onClick={handleCLick}
        ></RequestPageCover>
    );
};

export default RequestPage;
