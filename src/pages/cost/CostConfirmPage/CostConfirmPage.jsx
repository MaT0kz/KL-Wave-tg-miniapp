import styles from './CostConfirmPage.module.css'
import { ReactComponent as TrashIcon } from '@assets/svg/trash.svg'

const CostConfirmPage = ({ stepsCount, totalCost, selectedOptions }) => {

    const handleDeleteOption = () => {

    }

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
                        selectedOptions?.map((option, index) => (
                            <div>
                                <div className={styles.selectedOption}>
                                    <p>{option.name}</p>
                                    <div className={styles.optionInfo}>
                                        <span>{option.coefficient ? `Коэффициент × ${option.coefficient}` : `+ ${option.cost} ₽`}</span>
                                        <button
                                            className={styles.optionDelete}
                                            onClick={handleDeleteOption}
                                        ><TrashIcon /></button>
                                    </div>
                                </div>
                                {
                                    index != selectedOptions.length - 1
                                        ? <div className={styles.separator}></div>
                                        : <></>
                                }
                            </div>

                        ))
                    }
                </div>
            </div>
            <div className={styles.moveBtns}>
                <ButtonComponent
                    isWidthGriddy={true}
                    isContentCentered={true}
                    isSecondStyle={true}
                    onClick={handleClickBack}
                >
                    Назад
                </ButtonComponent>
                <ButtonComponent
                    isWidthGriddy={true}
                    isContentCentered={true}
                    isSecondStyleUsed={true}
                    onClick={handleClickNext}
                >
                    К заявке
                </ButtonComponent>
            </div>
        </div>
    )
}

export default CostConfirmPage