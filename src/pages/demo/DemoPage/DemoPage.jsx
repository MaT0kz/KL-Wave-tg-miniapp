import styles from './DemoPage.module.css'
import ButtonComponent from '@components/ButtonComponent/ButtonComponent'
import DemoInfoCard from '@components/DemoInfoCard/DemoInfoCard'
import DemoStepsTracker from '../DemoStepsTracker/DemoStepsTracker'
import DemoSwiper from '../DemoSwiper/DemoSwiper'
import Modal from "@components/Modal/Modal";
import ConfirmDialog from "@components/ConfirmDialog/ConfirmDialog";
import { usePrompt } from '@hooks/usePrompt';
import { useState } from 'react'

const DemoPage = ({
    demoName,
    demoTitle,
    demoStep,
    demoLastStep,
    demoSteps,
    pageImg,
    swipeDirection = 'right-left',
    switchStep,
    chapterCardInfo }) => {

    const [modalActive, setModalActive] = useState(false);
    const [isConfirmedLeave, setIsConfirmedLeave] = useState(false);

    const blocker = usePrompt(
        !isConfirmedLeave, () => setModalActive(true)
    );

    const handleStay = () => {
        setModalActive(false);
        blocker.reset?.();
    };

    const handleLeave = () => {
        setModalActive(false);
        setIsConfirmedLeave(true);
        blocker.proceed();
    };


    return (
        <div className={styles.content}>
            <div className={styles.blockContainer}>
                <div className={styles.header}>
                    <h3>{demoTitle}</h3>
                    <p className={styles.currentStep}>
                        шаг {demoStep} из {demoLastStep}
                    </p>
                </div>
            </div>
            <DemoStepsTracker
                currentStep={demoStep}
                steps={demoSteps}
                onStepClick={(targetStep) => {
                    if (targetStep === demoStep) return
                    else {
                        console.log(targetStep);
                        switchStep(targetStep)
                    }
                }}
            ></DemoStepsTracker>

            <DemoSwiper
                demoName={demoName}
                pageImg={pageImg}
                swipeDirection={swipeDirection}
                switchStep={switchStep}
                demoStep={demoStep}
                demoLastStep={demoLastStep}
            ></DemoSwiper>

            <div className={styles.blockContainer}>
                <DemoInfoCard
                    title={'Что содержит раздел?'}
                    tip={'Нажмите, чтобы увидеть полную информацию об разделе'}
                    description={chapterCardInfo.description}
                    chapterInfo={chapterCardInfo.content}
                >
                </DemoInfoCard>
                <div className={styles.demoBtns}>
                    <ButtonComponent
                        isWidthGriddy={true}
                        isContentCentered={true}
                        onClick={() => switchStep(demoStep - 1)}
                    >
                        Назад
                    </ButtonComponent>
                    <ButtonComponent
                        isWidthGriddy={true}
                        isContentCentered={true}
                        isSecondStyleUsed={true}
                        onClick={() => switchStep(demoStep + 1)}
                    >
                        {
                            demoStep == demoLastStep ? 'Завершить' : 'Далее'
                        }
                    </ButtonComponent>
                </div>
            </div>
            <Modal active={modalActive} onStay={handleStay}>
                <ConfirmDialog
                    title={'Завершить демо?'}
                    description={'Вы недосмотрели демо до конца'}
                    onStay={handleStay}
                    onLeave={handleLeave}
                />
            </Modal>
        </div>
    )
}

export default DemoPage