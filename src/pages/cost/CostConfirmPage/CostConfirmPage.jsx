import styles from './CostConfirmPage.module.css'
import { ReactComponent as TrashIcon } from '@assets/svg/trash.svg'
import { ReactComponent as LockIcon } from '@assets/svg/lock.svg'
import NumericTracker from '@components/NumericTracker/NumericTracker'

const CostConfirmPage = ({
    taskInfo,
    buttons,
    stepsCount,
    baseCost,
    handleDeleteOption,
    totalCost,
    selectedOptions
}) => {

    const allOptions = taskInfo.steps.flatMap((step) => step.content);

    const selectedItems = selectedOptions.map((selectedText) => {
        const option = allOptions.find(
            (opt) => opt.selectedText === selectedText
        );

        return {
            name: selectedText,
            cost: option?.cost ?? 0,
            coefficient: option?.coefficient ?? null
        };
    });
    

    console.log(selectedOptions, selectedItems);

    return (
        <div className={styles.content}>
            <div className={styles.requestInfo}>
                <NumericTracker
                    stepsCount={stepsCount}
                    currentStep={stepsCount}
                ></NumericTracker>
                <div className={styles.totalCost}>
                    <h2>Итого</h2>
                    <span>≈ {totalCost} ₽</span>
                </div>
                <h3 className={styles.title}>Что вошло в расчет?</h3>
                <div className={styles.allSelectedOptions}>
                    <>
                        <div className={styles.selectedOption}>
                            <p>{taskInfo.task.name}</p>
                            <div className={styles.optionInfo}>
                                <span>≈ {taskInfo.baseCost}</span>
                                <LockIcon />
                            </div>
                        </div> 
                        <div className={styles.separator}></div>
                    </>
                    {
                        selectedItems?.map((option, index) => (
                            <>
                                <div className={styles.selectedOption}>
                                    <p>{option.name}</p>
                                    <div className={styles.optionInfo}>
                                        <span>{option.coefficient ? `Коэффициент × ${option.coefficient}` : `+ ${option.cost} ₽`}</span>
                                        <button
                                            className={styles.optionDelete}
                                            onClick={() => handleDeleteOption(option.name)}
                                        ><TrashIcon /></button>
                                    </div>
                                </div>
                                {
                                    index != selectedOptions.length - 1
                                        ? <div className={styles.separator}></div>
                                        : <></>
                                }
                            </>

                        ))
                    }
                </div>
            </div>
            {buttons}
        </div>
    )
}

export default CostConfirmPage