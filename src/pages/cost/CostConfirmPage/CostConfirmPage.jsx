import styles from './CostConfirmPage.module.css'
import { ReactComponent as TrashIcon } from '@assets/svg/trash.svg'
import { ReactComponent as LockIcon } from '@assets/svg/lock.svg'
import NumericTracker from '@components/NumericTracker/NumericTracker'
import Counter from '@components/Counter/Counter'
import { useCostContext } from '@pages/cost/CostContext'

const CostConfirmPage = ({
    taskInfo,
    buttons,
    stepsCount,
    handleDeleteOption,
    totalCost,
    selectedOptions
}) => {

    const { costState, dispatch } = useCostContext();
    const taskIndex = costState.selectedTask;
    const taskState = costState.tasksStates[taskIndex];

    const handleIncrease = () => {
        dispatch({
            type: "CHANGE_QUANTITY",
            taskIndex,
            delta: +1,
        });
    };

    const handleDecrease = () => {
        dispatch({
            type: "CHANGE_QUANTITY",
            taskIndex,
            delta: -1,
        });
    };

    const lockedOptions = []
    const allOptions = taskInfo.steps.flatMap((step) => step.content);

    const selectedItems = selectedOptions.map((selectedText) => {
        const option = allOptions.find(
            (opt) => opt.selectedText === selectedText
        );

        if (option && option.lockable === true) {
            lockedOptions.push(option)
            return null
        }

        return {
            name: selectedText,
            cost: option?.cost ?? 0,
            coefficient: option?.coefficient ?? null,
            image: option?.imageUrl ?? ''
        };
    }).filter(item => item !== null);

    console.log(selectedItems);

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
                    {
                        lockedOptions.length != 0 ?
                            lockedOptions.map((option => (
                                <>
                                    <div className={styles.lockedWithImage}>
                                        <div className={styles.selectedOption}>
                                            <p>{option.model}</p>
                                            <div className={styles.optionInfo}>
                                                <span>{`≈ ${option.cost} ₽`}</span>
                                                <LockIcon />
                                            </div>
                                        </div>
                                        <img src={option.imageUrl} />
                                    </div>
                                    <div className={styles.separator}></div>
                                </>
                            )))
                            :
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
                    }
                    {
                        taskState.quantity == 1 && lockedOptions.length == 0 ?
                            (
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
                                            index != selectedItems.length - 1
                                                ? <div className={styles.separator}></div>
                                                : <></>
                                        }
                                    </>

                                ))
                            )
                            :
                            <div className={styles.lockedWithImage}>
                                <div className={styles.selectedOption}>
                                    <p>{taskState.quantity} устройств</p>
                                    <div className={styles.optionInfo}>
                                        <span>множитель × {taskState.quantity}</span>
                                    </div>
                                </div>
                                <Counter
                                    value={taskState.quantity}
                                    onMinusClick={handleDecrease}
                                    onPlusClick={handleIncrease}
                                ></Counter>
                            </div>
                    }
                </div>
            </div>
            {buttons}
        </div>
    )
}

export default CostConfirmPage