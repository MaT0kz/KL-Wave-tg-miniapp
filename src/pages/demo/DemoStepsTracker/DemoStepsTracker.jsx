import styles from './DemoStepsTracker.module.css'

const DemoStep = ({ stepName, number, currentStep, onStepClick }) => {

    return (
        <div 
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
}

const DemoStepsTracker = ({
    currentStep,
    steps,
    onStepClick
}) => {

    const handleStepClick = (number) => {
        onStepClick?.(number)
    }

    return (
        <div className={styles.tracker}>
            {
                steps?.map((step, index) => (
                    <DemoStep
                        key={index + 1}
                        stepName={step}
                        currentStep={currentStep}
                        number={index + 1}
                        onStepClick={handleStepClick}
                    ></DemoStep>
                ))
            }
        </div>
    )
}

export default DemoStepsTracker