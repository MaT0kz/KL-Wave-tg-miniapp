import styles from './CasesPage.module.css'
import { useNavigate } from 'react-router';
import { ROUTER } from "../../utils/router";
import Card from '@components/Card/Card'
import { ReactComponent as CaseIcon } from "@assets/svg/cases.svg";
import ButtonComponent from '@components/ButtonComponent/ButtonComponent';

const CasesPage = () => {
    const navigate = useNavigate();

    const handleHomeClick = () => {
        navigate(`/${ROUTER.INDEX.path}`, { replace: true });
    };

    const handleCaseClick = (casePath) => {
        navigate(ROUTER.CASES.children[casePath]);
    }

    return (
        <div className={`${styles.container} ${styles.flex}`}>
            <div className={`${styles.casesList} ${styles.flex}`}>
                <h2>Наши кейсы</h2>
                <Card
                    className={styles.caseCard}
                    icon={<CaseIcon />}
                    title={'Аналитическая система для ТРЦ «Золотой»'}
                    fullWidth={true}
                    variant={'outlined'}
                    isCaseCard={true}
                ></Card>
                <Card
                    className={styles.caseCard}
                    icon={<CaseIcon />}
                    title={'Мини-приложение для логистической компании'}
                    fullWidth={true}
                    variant={'outlined'}
                    isCaseCard={true}
                ></Card>
                <Card
                    className={styles.caseCard}
                    icon={<CaseIcon />}
                    title={'Биометрические модули'}
                    fullWidth={true}
                    variant={'outlined'}
                    isCaseCard={true}
                ></Card>
            </div>
            <ButtonComponent
                isWidthGriddy={true}
                isContentCentered={true}
                onClick={handleHomeClick}
            >
                На главную
            </ButtonComponent>
        </div>
    )
}

export default CasesPage