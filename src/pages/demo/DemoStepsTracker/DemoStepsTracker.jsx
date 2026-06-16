import styles from './DemoStepsTracker.module.css'
import { useEffect, useRef, forwardRef } from 'react'

const DemoStep = forwardRef(({ stepName, number, currentStep, onStepClick }, ref) => {

    return (
        <div 
            ref={ref}
            className={[
                styles.trackerStepBlock,
                currentStep == number ? styles.active : '',
            ].join(' ')}
            onClick={() => onStepClick(number)}
        >
            <div className={styles.trackerStepNumber}>{number}</div>
            <p className={styles.trackerStepName}>{stepName}</p>
        </div>
    )
})

const DemoStepsTracker = ({
    currentStep,
    steps,
    onStepClick
}) => {

    const trackerRef = useRef(null)
    const stepRefs = useRef({})

    useEffect(() => {
        if (!trackerRef.current || !stepRefs.current[currentStep]) return

        const activeStep = stepRefs.current[currentStep]
        const tracker = trackerRef.current
        
        const stepOffset = activeStep.offsetLeft
        const trackerWidth = tracker.offsetWidth
        
        tracker.scrollTo({
            left: stepOffset - trackerWidth / 2 + activeStep.offsetWidth / 2,
            behavior: 'smooth'
        })
    }, [currentStep])

    const handleStepClick = (number) => {
        onStepClick?.(number)
    }

    return (
        <div className={styles.tracker} ref={trackerRef}>
            {
                steps?.map((step, index) => (
                    <DemoStep
                        key={index + 1}
                        stepName={step}
                        currentStep={currentStep}
                        number={index + 1}
                        onStepClick={handleStepClick}
                        ref={(el) => stepRefs.current[index + 1] = el}
                    />
                ))
            }
        </div>
    )
}

export default DemoStepsTracker