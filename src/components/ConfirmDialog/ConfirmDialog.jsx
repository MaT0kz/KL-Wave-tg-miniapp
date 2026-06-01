import styles from "./ConfirmDialog.module.css";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";

const ConfirmDialog = ({ title, description, onStay, onLeave }) => {
    return (
        <div className={styles.content}>
            <div className={styles.contentText}>
                <h1 className={styles.title}>{title}</h1>
                <p className={styles.description}>{description}</p>
            </div>
            <div className={styles.sectionButton}>
                <ButtonComponent
                    isWidthGriddy={true}
                    isContentCentered={true}
                    type="button"
                    onClick={onStay}
                >
                    Остаться
                </ButtonComponent>
                <ButtonComponent
                    isWidthGriddy={true}
                    isContentCentered={true}
                    isSecondStyleUsed={true}
                    type="button"
                    onClick={onLeave}
                >
                    Выйти
                </ButtonComponent>
            </div>
        </div>
    );
};

export default ConfirmDialog;