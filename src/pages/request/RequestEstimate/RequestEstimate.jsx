import styles from './RequestEstimate.module.css'

export const RequestEstimate = ({ estimateOptionsNames, calculatedCost, answers }) => {

    return (
        <div className={styles.list}>
            <div className={styles.optionsList}>
                {
                    estimateOptionsNames.map((option, index) => (
                        <div key={index} className={styles.optionsListEl}>
                            <p>{option.name}:</p>
                            {Array.isArray(answers[index]) ? 
                                <p className={styles.valueText}>{answers[index].join(', ')}</p>
                                :
                                <p className={styles.valueText}>{answers[index]}</p>
                            }
                        </div>
                    ))
                }
                <div className={styles.optionsListEl} style={{ alignItems: 'center' }}>
                    <p>Стоимость:</p>
                    <span className={styles.costEl}>
                        ≈{calculatedCost}
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 19V5H15C15.7956 5 16.5587 5.31607 17.1213 5.87868C17.6839 6.44129 18 7.20435 18 8C18 8.79565 17.6839 9.55871 17.1213 10.1213C16.5587 10.6839 15.7956 11 15 11H7" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M15 15H7" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>

                    </span>
                </div>

            </div>
        </div>
    )
}