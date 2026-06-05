import styles from './DemoPage.module.css'
import ButtonComponent from '@components/ButtonComponent/ButtonComponent'
import { useRef, useState, useEffect } from "react"
import DemoInfoCard from '@components/DemoInfoCard/DemoInfoCard'
import DemoStepsTracker from '../DemoStepsTracker/DemoStepsTracker'
import { ReactComponent as LeftHand } from '@assets/svg/swipe-left.svg'
import { ReactComponent as RightHand } from '@assets/svg/swipe-right.svg'
import { ReactComponent as InfoSvg } from '@assets/svg/info.svg'
import { ReactComponent as Cross } from '@assets/svg/cross.svg'

const DemoPage = ({
    demoName,
    demoStep,
    demoLastStep,
    demoSteps,
    pageImg,
    switchStep,
    chapterCardInfo }) => {

    const touchRef = useRef(null)
    const [isChanging, setIsChanging] = useState(false)
    const [showTip, setShowTip] = useState(false);

    useEffect(() => {
        const hasSeenTip = sessionStorage.getItem('swipeTipShown');

        if (!hasSeenTip) {
            setShowTip(true);
        }
    }, []);

    const handleCloseTip = () => {
        setShowTip(false);
        sessionStorage.setItem('swipeTipShown', 'true');
    };


    const handleTouchStart = (e) => {
        touchRef.current = {
            startX: e.touches[0].clientX,
            startY: e.touches[0].clientY
        }
    }

    const handleTouchEnd = (e) => {
        if (!touchRef.current) return

        const endX = e.changedTouches[0].clientX
        const endY = e.changedTouches[0].clientY

        const diffX = endX - touchRef.current.startX
        const diffY = endY - touchRef.current.startY

        if (Math.abs(diffX) > Math.abs(diffY)) {

            if (diffX < -50 && demoStep < demoLastStep) {
                setIsChanging(true)
                setTimeout(() => {
                    switchStep(demoStep + 1)
                    setIsChanging(false)
                }, 150)

            } else if (diffX > 50 && demoStep > 1) {
                setIsChanging(true)
                setTimeout(() => {
                    switchStep(demoStep - 1)
                    setIsChanging(false)
                }, 150)
            }
        }

        touchRef.current = null
    }

    return (
        <div className={styles.content}>
            <div className={styles.blockContainer}>
                <div className={styles.header}>
                    <h3>{demoName}</h3>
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
            <div
                className={styles.swipper}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                <img
                    className={styles.demoImg}
                    src={pageImg}
                    style={{ opacity: isChanging ? 0.8 : 1 }} />

                {
                    showTip ? (
                    <div className={styles.swipeTipLayout}>
                        <div className={styles.swipeTipBlock}>
                            <div className={styles.swipeTipCard}>
                                <InfoSvg />
                                <div className={styles.swipeTipInfo}>
                                    <span>Подсказка:</span>
                                    <p>Листайте экран вправо и влево, чтобы перемещаться к нужному разделу</p>
                                    <div
                                        className={styles.closeTip}
                                        onClick={handleCloseTip}
                                    >
                                        <Cross />
                                    </div>
                                </div>
                            </div>
                            <div className={styles.swipeTipHands}>
                                <LeftHand />
                                <RightHand />
                            </div>
                        </div>
                    </div>) : (<></>)
                }

            </div>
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
        </div>
    )
}

export default DemoPage