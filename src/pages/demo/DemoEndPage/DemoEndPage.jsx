import styles from './DemoEndPage.module.css'
import { ReactComponent as Back_Arrow } from '@assets/images/cases/Back_Arrow.svg'
import { Link } from 'react-router';
import ButtonComponent from '@components/ButtonComponent/ButtonComponent';

const DemoEndPage = ({ text, demoEndImage, startAgain }) => {

    return (
        <div className={styles.content}>
            <div className={styles.mainTitle}>
                <Link onClick={() => navigate(-1)}>
                    <Back_Arrow />
                </Link>
                <h2>Демо завершено</h2>
            </div>
            <p className={styles.titleText}>{text}</p>
            <img src={demoEndImage} />
            <ButtonComponent
                isContentCentered={true}
                isWidthGriddy={true}
                isSecondStyleUsed={true}
            >
                Перейти к расчету стоимости
            </ButtonComponent>
            <ButtonComponent
                isContentCentered={true}
                isWidthGriddy={true}
                onClick={startAgain}
            >
                Пройти демо заново
            </ButtonComponent>
        </div>
    )
}

export default DemoEndPage