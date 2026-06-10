import styles from './NumericTracker.module.css'
import { useEffect, useId, useRef, useState } from "react";

const NumericTracker = ({ stepsCount, currentStep }) => {

    const trackerRef = useRef(null);
    const [trackLineWidth, setTrackLineWidth] = useState(0);
    const trackerId = useId();

    /* рассчет длины линии трека */
    useEffect(() => {
        if (trackerRef.current && stepsCount != 0) {

            const trackerWidth = trackerRef.current.clientWidth;
            console.log(trackerWidth);
            const stepElSize = 32;
            const lineWidth = (trackerWidth - stepElSize * stepsCount) / (stepsCount - 1);
            setTrackLineWidth(lineWidth);
        }
    }, []);

    return (
        <div ref={trackerRef} className={styles.tracker}>
            {
                Array.from({ length: stepsCount }).map((_, index) => (

                    <div key={index} className={styles.trackerStepEl}>
                        <div
                            style={{ width: `${trackLineWidth}px` }}
                            className={`${styles.trackLine} ${currentStep >= index ? styles.checkedLine : ""}`}
                        ></div>
                        <div className={styles.trackStep}>
                            <div
                                id={`${trackerId}-step-${index}`}
                                className={`${styles.trackerStep} ${currentStep > index || (index === stepsCount - 1 && currentStep === index) ? styles.checked : ""} ${currentStep === index ? styles.current : ""}`}
                            >
                                {index + 1}
                            </div>
                        </div>
                    </div>

                ))}
        </div>
    );
}

export default NumericTracker