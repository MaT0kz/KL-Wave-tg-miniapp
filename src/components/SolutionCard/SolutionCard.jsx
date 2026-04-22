import { useNavigate } from "react-router";
import styles from "./SolutionCard.module.css";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";

export const SolutionCard = ({
    cardTitle,
    imagePath,
    cardIconsPaths,
    cardText,
    advantageText,
    navigateTo,
}) => {
    const navigate = useNavigate();
    const handleClick = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        navigate(navigateTo);
    };
    return (
        <div className={styles.solutionsCard}>
            <div className={styles.solutionsCard__imageBlock}>
                <img src={imagePath} alt="Изображение к карточке" />
                <div className={styles.solutionsCard__icons}>
                    {cardIconsPaths ? (
                        cardIconsPaths.map((iconPath, i) => (
                            <img key={i} src={iconPath}></img>
                        ))
                    ) : (
                        <div></div>
                    )}
                </div>
            </div>
            <div className={styles.solutionsCard__content}>
                <h3 className={styles.solutionsCard__title}>{cardTitle}</h3>
                <p className={styles.solutionsCard__text}>{cardText}</p>
                <div className={styles.solutionsCard__advantage}>
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M20.0005 7L14.1543 12.9375C14.0493 13.0441 13.9962 13.0976 13.9492 13.1396C13.1899 13.8193 12.0416 13.8193 11.2822 13.1396C11.2352 13.0976 11.1817 13.0442 11.0767 12.9375C10.9716 12.8308 10.9191 12.7774 10.8721 12.7354C10.1127 12.0557 8.96397 12.0557 8.20461 12.7354C8.15771 12.7773 8.10532 12.8305 8.00078 12.9367L4 17M20.0005 7L20 13M20.0005 7H14"
                            stroke="#33C316"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <span>{advantageText}</span>
                </div>
                <ButtonComponent
                    onClick={handleClick}
                    className={styles.solutionsCard__btn}
                    isSecondStyleUsed={true}
                >
                    Смотреть кейсы
                </ButtonComponent>
            </div>
        </div>
    );
};
