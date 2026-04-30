import requestPreview from "@assets/images/main/request-preview.svg?react";
import { ROUTER } from "../../utils/router";
import RequestPageCover from "@pages/request/RequestPageCover/RequestPageCover";
import { useNavigate, Navigate } from "react-router";
import { useFormContext } from "@components/FormContext/FormContext";

const RequestPage = () => {
    const navigate = useNavigate();
    const { formState, dispatch } = useFormContext();

    if (formState.isBriefingStarted) {
        return <Navigate to={ROUTER.REQUEST.children.REQUEST_FORM} replace />;
    }

    const handleCLick = () => {
        dispatch({ type: "SET_STATE_BREIF", isBriefingStarted: true });
        navigate(ROUTER.REQUEST.children.REQUEST_FORM);
    };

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
