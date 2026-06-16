import styles from "./MainPage.module.css";
import { ReactComponent as MainImage } from "@assets/svg/main-img.svg";
import { ReactComponent as Logo } from "@assets/svg/logo.svg";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import { ROUTER } from "../../utils/router";
import { useNavigate } from "react-router";

const MainPage = () => {
    const navigate = useNavigate();

    const handleMainButtonClick = (url) => {
        return () => {
            navigate(`/${url}`); /* , { replace: true } */
        };
    };
    return (
        <div className={`${styles.wrapper} ${styles.flex}`}>
            <div className={`${styles.container} ${styles.flex}`}>
                <div className={`${styles.logoWrapper} ${styles.flex}`}>
                    <Logo className={styles.logo} />
                    <div className={`${styles.titleBlock} ${styles.flex}`}>
                        <h2>Автоматизация для вас</h2>
                        <p className={styles.titleText}>Находим болевые точки, автоматизируем процессы и экономим деньги</p>
                    </div>
                </div>
                <div className={styles.imageContainer}>
                    <MainImage alt="Автоматизация" />
                </div>
                <div className={`${styles.buttonsWrapper} ${styles.flex}`}>
                    <ButtonComponent
                        isContentCentered={true}
                        isSecondStyleUsed={true}
                        isWidthGriddy={true}
                        onClick={handleMainButtonClick(ROUTER.CASES.path)}
                    >
                        Смотреть кейсы
                    </ButtonComponent>
                    <ButtonComponent
                        isContentCentered={true}
                        isWidthGriddy={true}
                        onClick={handleMainButtonClick(`${ROUTER.ABOUT.path}/${ROUTER.ABOUT.children.COMPANY}`)}
                    >
                        Подробнее о нас
                    </ButtonComponent>
                </div>
            </div>
        </div>
    );
};

export default MainPage;
