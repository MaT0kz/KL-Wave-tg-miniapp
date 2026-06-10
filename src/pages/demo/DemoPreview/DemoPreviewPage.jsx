import styles from './DemoPreviewPage.module.css'
import { Link } from 'react-router';
import { useNavigate } from 'react-router';
import { ReactComponent as Back_Arrow } from '@assets/images/cases/Back_Arrow.svg'
import { ReactComponent as Triangle_Warning } from '@assets/images/cases/Triangle_Warning.svg'
import Card from '@components/Card/Card';
import ButtonComponent from '@components/ButtonComponent/ButtonComponent';

const DemoPreviewPage = ({ startDemo, mainTitle, description, warningText, demoPreviewImg }) => {

    const navigate = useNavigate()
    
    return (
        <div className={styles.content}>
            <div className={styles.contentBlock}>
                <div className={styles.mainTitle}>
                    <Link onClick={() => navigate(-1)}>
                        <Back_Arrow />
                    </Link>
                    <h2>Демонстрация решения</h2>
                </div>
            </div>
            <div className={styles.contentBlock}>
                <h4>{mainTitle}</h4>
                <p className={styles.description}>{description}</p>
                <img src={demoPreviewImg} />
                <Card
                    icon={<Triangle_Warning />}
                    title={'Предупреждение'}
                    description={warningText}
                    isIconWithTitle={true}
                    variant={'warning'}
                ></Card>
            </div>
            <ButtonComponent
                isSecondStyleUsed={true}
                isContentCentered={true}
                isWidthGriddy={true}
                onClick={startDemo}
            >
                Запустить демо
            </ButtonComponent>
        </div>
    )
}

export default DemoPreviewPage