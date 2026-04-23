import styles from "./Tracker.module.css";
import { useEffect, useId, useRef, useState } from "react";

/* .checked - стиль trackerCheckbox, где галочка на трекере
    .current - стиль trackerCheckbox, где точка внутри (когда на текущей странице)
    .checkedLine - ситль trackLine, у предыдущих пройденных путей 
*/

const Tracker = ({ stepsList, currentStep }) => {
    const trackerRef = useRef(null);
    const [trackLineWidth, setTrackLineWidth] = useState(0);
    const trackerId = useId();

    /* рассчет длины линии трека */
    useEffect(() => {
        if (trackerRef.current && stepsList.length != 0) {
            const trackerWidth = trackerRef.current.offsetWidth - 40;
            const stepElSize = 20;
            const lineWidth =
                (trackerWidth - stepElSize * stepsList.length) /
                stepsList.length;
            setTrackLineWidth(lineWidth);
        }
    }, []);

    return (
        <div ref={trackerRef} className={styles.tracker}>
            {stepsList.map((stepText, index) => (
                <div key={index} className={styles.trackerStepEl}>
                    <div
                        style={{ width: `${trackLineWidth}px` }}
                        className={`${styles.trackLine} ${currentStep >= index ? styles.checkedLine : ""}`} /* ${styles.checked-line} */
                    ></div>
                    <div className={styles.trackStep}>
                        <div
                            id={`${trackerId}-step-${index}`}
                            className={`${styles.trackerCheckbox} ${currentStep > index || (index === stepsList.length - 1 && currentStep === index) ? styles.checked : ""} ${currentStep === index ? styles.current : ""}`} /* ${styles.checked} - ${styles.current}*/
                        ></div>
                        <div className={styles.lab} htmlFor={`${trackerId}-step-${index}`}>
                            {stepText}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Tracker;

/* const steps = ['Тип', 'ЦА', 'Функции', 'Сроки', 'Цена'] 
<Tracker stepsList={steps}></Tracker>    */
