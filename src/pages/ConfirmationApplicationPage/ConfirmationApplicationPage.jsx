import styles from "./ConfirmationApplicationPage.module.css";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import SectionTitle from "@components/SectionTitle/SectionTitle";

import illustrationImage from "@assets/images/contacts/illustration.png";
import { useNavigate } from "react-router";
import { ROUTER } from "../../utils/router";

const ConfirmationApplicationPage = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/${ROUTER.INDEX.path}`, { replace: true });
    };

    return (
        <div className={styles.container}>
            <SectionTitle title="Благодарим Вас!" className="title" />
            <div className={styles.containerSuccess}>
                <img
                    className={styles.imageSuccess}
                    src={illustrationImage}
                    alt="Изображение об успешной отправке"
                />
                <p className={styles.textSuccessMessage}>
                    Мы изучим ваш запрос и свяжемся с вами в ближайшее время!
                </p>
            </div>

            <ButtonComponent
                isWidthGriddy={true}
                isContentCentered={true}
                isSecondStyleUsed={true}
                onClick={handleClick}
            >
                На главную
            </ButtonComponent>
        </div>
    );
};

export default ConfirmationApplicationPage;
