import styles from './DemoPage.module.css'
import ButtonComponent from '@components/ButtonComponent/ButtonComponent'
import { useRef } from "react"
import DemoInfoCard from '@components/DemoInfoCard/DemoInfoCard'

const DemoPage = ({ demoName, demoStep, demoLastStep, pageImg, swichStepFunc }) => {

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
                chapterInfo={[
                    {
                        title: 'Основные разделы', text: 'Навигация по системе и список блоков с количеством подрядчиков и актов'
                    }
                ]}
            >
            </DemoInfoCard>
            <div className={styles.demoBtns}>
                <ButtonComponent
                    isWidthGriddy={true}
                    isContentCentered={true}
                >
                    Назад
                </ButtonComponent>
                <ButtonComponent
                    isWidthGriddy={true}
                    isContentCentered={true}
                    isSecondStyleUsed={true}
                    onClick={swichStepFunc}
                >
                    Далее
                </ButtonComponent>
            </div>
        </div>
    )
}

export default DemoPage