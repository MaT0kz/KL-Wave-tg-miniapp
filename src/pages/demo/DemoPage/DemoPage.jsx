import styles from './DemoPage.module.css'
import ButtonComponent from '@components/ButtonComponent/ButtonComponent'
import { useRef } from "react"
import DemoInfoCard from '@components/DemoInfoCard/DemoInfoCard'

const DemoPage = ({ demoName, demoStep, demoLastStep, pageImg, switchNext, switchBack, chapterCardDescr, chapterCardInfo}) => {

    return (
        <div className={styles.content}>
                <div className={styles.header}>
                <h3>{demoName}</h3>
                <p className={styles.currentStep}>
                    шаг {demoStep} из {demoLastStep}
                </p>
            </div>
            <img className={styles.demoImg} src={pageImg} />
            <DemoInfoCard
                title={'Что содержит раздел?'}
                tip={'Нажмите, чтобы увидеть полную информацию об разделе'}
                description={chapterCardDescr}
                chapterInfo={chapterCardInfo}
            >
            </DemoInfoCard>
            <div className={styles.demoBtns}>
                <ButtonComponent
                    isWidthGriddy={true}
                    isContentCentered={true}
                    onClick={switchBack}
                >
                    Назад
                </ButtonComponent>
                <ButtonComponent
                    isWidthGriddy={true}
                    isContentCentered={true}
                    isSecondStyleUsed={true}
                    onClick={switchNext}
                >
                    {
                        demoStep == demoLastStep ? 'Завершить' : 'Далее'
                    }
                </ButtonComponent>
            </div>
        </div>
    )
}

export default DemoPage