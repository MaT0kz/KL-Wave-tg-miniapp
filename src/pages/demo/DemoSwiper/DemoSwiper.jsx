import styles from './DemoSwiper.module.css'
import { useRef, useState, useEffect } from "react"

import { ReactComponent as LeftHand } from '@assets/svg/swipe-left.svg'
import { ReactComponent as RightHand } from '@assets/svg/swipe-right.svg'
import { ReactComponent as UpHand } from '@assets/svg/swipe-up.svg'
import { ReactComponent as DownHand } from '@assets/svg/swipe-down.svg'

import { ReactComponent as InfoSvg } from '@assets/svg/info.svg'
import { ReactComponent as Cross } from '@assets/svg/cross.svg'

const DemoSwiper = ({ pageImg, swipeDirection, switchStep, demoStep, demoLastStep, demoName }) => {

    const touchRef = useRef(null)
    const [isChanging, setIsChanging] = useState(false)
    const [showTip, setShowTip] = useState(false);


    useEffect(() => {
        const tipKey = `${demoName}DemoTipShown`;
        const hasSeenTip = sessionStorage.getItem(tipKey);

        if (!hasSeenTip) {
            setShowTip(true);
        }
    }, [demoName]);

    const handleCloseTip = () => {
        setShowTip(false);
        const tipKey = `${demoName}DemoTipShown`;
        sessionStorage.setItem(tipKey, 'true');
    };

    const changeStep = (newStep) => {
        setIsChanging(true)
        setTimeout(() => {
            switchStep(newStep)
            setIsChanging(false)
        }, 150)
    }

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

        if (swipeDirection === 'right-left') {
            if (Math.abs(diffX) > Math.abs(diffY)) {
                if (diffX < -50 && demoStep < demoLastStep) {
                    changeStep(demoStep + 1)
                } else if (diffX > 50 && demoStep > 1) {
                    changeStep(demoStep - 1)
                }
            }
        } else if (swipeDirection === 'up-down') {
            if (Math.abs(diffY) > Math.abs(diffX)) {
                if (diffY < -50 && demoStep < demoLastStep) {
                    changeStep(demoStep + 1)
                } else if (diffY > 50 && demoStep > 1) {
                    changeStep(demoStep - 1)
                }
            }
        }

        touchRef.current = null
    }

    return (
        <div
            className={styles.swiper}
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
                                    <p>
                                        {
                                            swipeDirection == 'right-left'
                                                ? 'Листайте экран вправо и влево, чтобы перемещаться к нужному разделу'
                                                : 'Листайте экран вверх и вниз, чтобы перемещаться к нужному разделу'
                                        }
                                    </p>
                                    <div
                                        className={styles.closeTip}
                                        onClick={handleCloseTip}
                                    >
                                        <Cross />
                                    </div>
                                </div>
                            </div>
                            <div className={styles.swipeTipHands}>
                                {swipeDirection === 'right-left' ? (
                                    <>
                                        <LeftHand />
                                        <RightHand />
                                    </>
                                ) : (
                                    <>
                                        <UpHand />
                                        <DownHand />
                                    </>
                                )}
                            </div>
                        </div>
                    </div>) : (<></>)
            }
        </div>
    )
}

export default DemoSwiper