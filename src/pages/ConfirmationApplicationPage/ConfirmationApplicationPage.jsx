import styles from "./ConfirmationApplicationPage.module.css";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";

import {ReactComponent as Image} from "@assets/images/contacts/illustration.svg";
import { useNavigate } from "react-router";
import { ROUTER } from "../../utils/router";

const ConfirmationApplicationPage = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(`/${ROUTER.INDEX.path}`, { replace: true });
    };

    return (
        <div className={styles.container}>
            <h2>Спасибо за заявку!</h2>
            <div className={styles.containerSuccess}>
                <Image className={styles.imageSuccess}></Image>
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
