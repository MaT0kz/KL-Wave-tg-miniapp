import styles from "./CostPreviewPage.module.css";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import costPreviewImg from "@assets/images/main/request-preview.svg?react";
import { ROUTER } from "@utils/router";
import { useNavigate } from 'react-router';
import { useCostContext } from "../CostContext";

const CostPreviewPage = () => {

    const navigate = useNavigate()

    const handleCLick = async () => {
        navigate(ROUTER.COST.children.TASK_SELECTION);
    }

    return (
        <div className={styles.costPreview}>
            <div className={`${styles.titleBlock} ${styles.flex}`}>
                <h2>Рассчитать стоимость</h2>
                <p className={styles.titleText}>После прохождения, вы сможете отправить заявку на разработку</p>
            </div>
            <div className={styles.previewContent}>
                <img
                    className={styles.previewImg}
                    src={costPreviewImg}
                    alt="Обложка расчета стоимости"
                />
                <p>Ответьте на несколько вопросов</p>
                <p className={styles.accentText}>Это займет 1–2 минуты</p>
            </div>
            <ButtonComponent
                isWidthGriddy={true}
                isContentCentered={true}
                isSecondStyleUsed={true}
                onClick={handleCLick}
            >
                Рассчитать стоимость
            </ButtonComponent>
        </div>
    );
};

export default CostPreviewPage;