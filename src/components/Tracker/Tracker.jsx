import styles from './Tracker.module.css'
import { useEffect, useRef, useState } from 'react';


/* .checked - состояние trackerCheckbox, где галочка на трекере
    .current - состояние trackerCheckbox, где точка внутри (когда на текущей странице)
    .checked-line - состояние trackLine, у предыдущих пройденных путей 
*/


export const Tracker = ({ stepsList, trackerName, stepElSize }) => {
    const trackerRef = useRef(null);
    const [trackLineWidth, setTrackLineWidth] = useState(0);

    useEffect(() => {
        if (trackerRef.current && stepsList.length != 0) {
            const trackerWidth = trackerRef.current.offsetWidth;
            const stepElSize = 20
            const lineWidth = (trackerWidth - stepElSize * stepsList.length) / stepsList.length
            setTrackLineWidth(lineWidth)
        }
    }, [])

    return (
        <div ref={trackerRef} className={styles.tracker}>
            {stepsList.map((stepText, index) => (
                <div key={`${trackerName}-step-${index}`} className={styles.trackerStepEl}>
                    <div
                        style={{ width: `${trackLineWidth}px` }}
                        className={styles.trackLine} /* ${styles.checked-line} */
                    ></div>
                    <div className={styles.trackStep}>
                        <div
                            id={`${trackerName}-step-${index}`}
                            className={`${styles.trackerCheckbox }`} /* ${styles.checked} - ${styles.current}*/ 
                        >
                        </div>
                        <label htmlFor={`${trackerName}-step-${index}`}>
                            {stepText}
                        </label>
                    </div>

                </div>
            ))}
        </div>
    )
}


/* const steps = ['Тип', 'ЦА', 'Функции', 'Сроки', 'Цена'] 
<Tracker stepsList={steps}></Tracker>    */