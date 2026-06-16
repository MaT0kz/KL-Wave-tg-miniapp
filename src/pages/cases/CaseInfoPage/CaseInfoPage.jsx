import styles from './CaseInfoPage.module.css'
import Card from '@components/Card/Card'
import AccordionCard from '@components/AccordionCard/AccordionCard'
import { ReactComponent as Back_Arrow } from '@assets/images/cases/Back_Arrow.svg'
import { ReactComponent as Triangle_Warning } from '@assets/images/cases/Triangle_Warning.svg'
import { ReactComponent as Circle_Check } from '@assets/images/cases/Circle_Check.svg'
import { ReactComponent as Trending_Up } from '@assets/images/cases/Trending_Up.svg'
import { Link, useNavigate } from 'react-router'
import ButtonComponent from '@components/ButtonComponent/ButtonComponent'
import { ROUTER } from '@utils/router'

const CaseInfoPage = ({
    caseTitle,
    caseImage,
    caseDescr,
    pathCardsTexts,
    forWhoCardInfo,
    buttonVariant = 'demo', /* 'calc' */
    demoPathName = '',
    children
}) => {

    const navigate = useNavigate()

    const handleWatchDemo = (demoPathName) => {
        navigate(`/${ROUTER.CASES.path}/${ROUTER.CASES[demoPathName]}`)
    }

    const handleCalcCost = () => {
        navigate(`/${ROUTER.COST.path}`)
    }

    return (
        <div className={styles.container}>
            <div className={styles.title}>
                <Link to={'..'}>
                    <Back_Arrow />
                </Link>
                <h3>{caseTitle}</h3>
            </div>
            <div className={styles.description}>
                <p>{caseDescr}</p>
                {caseImage}
            </div>
            {pathCardsTexts ? (
                <div className={styles.pathCards}>
                    <h3>От проблемы к результату</h3>
                    <AccordionCard
                        icon={<Triangle_Warning />}
                        title={'Проблема'}
                        variant={'danger'}
                        fullWidth={true}
                    >
                        {pathCardsTexts.danger.map(text => (
                            <p>{text}</p>
                        ))}
                    </AccordionCard>
                    <AccordionCard
                        icon={<Circle_Check />}
                        title={'Решение'}
                        fullWidth={true}
                    >
                        {pathCardsTexts.solution.map(text => (
                            <p>{text}</p>
                        ))}
                    </AccordionCard>
                    <AccordionCard
                        icon={<Trending_Up />}
                        title={'Результат'}
                        fullWidth={true}
                    >
                        {pathCardsTexts.result.map(text => (
                            <p>{text}</p>
                        ))}
                    </AccordionCard>
                </div>
            ) :
                (<></>)
            }
            {forWhoCardInfo ? (
                <div className={styles.forWhoCards}>
                    <h3>Кому подходит такое решение</h3>
                    {
                        forWhoCardInfo.map(item => (
                            <Card
                                icon={item.icon}
                                title={item.title}
                                description={item.description}
                                fullWidth={true}
                                className={styles.forWhoCard}
                            ></Card>
                        ))
                    }
                </div>
            ) :
                (<></>)
            }
            {
                buttonVariant == 'demo' ? (
                    <ButtonComponent
                        className={styles.fixedBtn}
                        isContentCentered={true}
                        isSecondStyleUsed={true}
                        isWidthGriddy={true}
                        onClick={() => handleWatchDemo(demoPathName)}
                    >
                        Смотреть демо
                    </ButtonComponent>
                ) : buttonVariant == 'calc' ?
                    (
                        <ButtonComponent
                            className={styles.fixedBtn}
                            isContentCentered={true}
                            isSecondStyleUsed={true}
                            isWidthGriddy={true}
                            onClick={() => handleCalcCost()}
                        >
                            Узнать стоимость
                        </ButtonComponent>
                    ) : <></>
            }
            {children}
        </div>
    )
}

export default CaseInfoPage