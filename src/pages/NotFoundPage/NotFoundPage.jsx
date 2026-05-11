import styles from './NotFoundPage.module.css'
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import { useNavigate } from "react-router";
import { ROUTER } from "../../utils/router";
import tumbleweedImage from "@assets/images/contacts/tumbleweed.png";

const NotFoundPage = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/${ROUTER.INDEX.path}`, { replace: true });
    };

    return (
        <div className={styles.notFoundPage}>
            <div className={styles.messageContainer}>
                <h1 className={styles.errorCode}>404</h1>
                <p className={styles.textMessage}>
                    Упс, страница не найдена
                </p>
            </div>
            <img
                className={styles.imageError}
                src={tumbleweedImage}
                alt="Изображение ошибки"
            />
            <ButtonComponent
                isWidthGriddy={true}
                isContentCentered={true}
                isSecondStyleUsed={true}
                onClick={handleClick}
            >
                Вернуться на главную
            </ButtonComponent>

        </div>
    )
}

export default NotFoundPage