import styles from "./ConfirmDialog.module.css";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";

const ConfirmDialog = ({title, onStay, onLeave}) => {
    return (
        <div className={styles.content}>
            <h1 className={styles.title}>{title}</h1>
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