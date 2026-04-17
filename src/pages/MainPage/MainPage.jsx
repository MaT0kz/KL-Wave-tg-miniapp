import styles from "./MainPage.module.css";
import { ReactComponent as Logo } from "@assets/svg/logo.svg";
import SectionTitle from "@components/SectionTitle/SectionTitle";
import mainImage from "@assets/images/main/mainImage.png";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import { BUTTON_ARROW_ORIENTATION } from "../../constants/buttonArrowOrientation";

const MainPage = () => {
    return (
        <div className={`${styles.wrapper} ${styles.flex}`}>
            <div className={`${styles.container} ${styles.flex}`}>
                <div className={`${styles.logoWrapper} ${styles.flex}`}>
                    <Logo className={styles.logo} />
                    <SectionTitle title="Автоматизация для вас" />
                </div>
                <div className={styles.imageContainer}>
                    <img src={mainImage} alt="Автоматизация" />
                </div>
                <div className={`${styles.buttonsWrapper} ${styles.flex}`}>
                    <ButtonComponent
                        arrowOrientation={BUTTON_ARROW_ORIENTATION.RIGHT}
                        isSecondStyleUsed={true}
                        isWidthGriddy={true}
                    >
                        Рассчитать стоимость
                    </ButtonComponent>
                    <ButtonComponent
                        arrowOrientation={BUTTON_ARROW_ORIENTATION.RIGHT}
                        isWidthGriddy={true}
                    >
                        Связаться с нами
                    </ButtonComponent>
                </div>
            </div>
            <div className={styles.container}></div>
        </div>
    );
};

export default MainPage;
