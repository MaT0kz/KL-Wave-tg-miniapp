import requestPreview from "@assets/images/main/request-preview.svg?react";
import { ROUTER } from "../../utils/router";
import RequestPageCover from "@pages/request/RequestPageCover/RequestPageCover";
import { useNavigate } from "react-router";

const RequestPage = () => {
    const navigate = useNavigate();

    const handleCLick = () => {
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
