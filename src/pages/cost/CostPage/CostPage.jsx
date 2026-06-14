import styles from './CostPage.module.css'
import NumericTracker from "@components/NumericTracker/NumericTracker"
import CostCalcCard from "@components/CostCalcCard/CostCalcCard"
import SelectableCard from "@components/SelectableCard/SelectableCard"

const CostPage = ({
    quantity,
    stepsCount,
    currentStep,
    question,
    cardsContent,
    handleChangeQuantity,
    handleSelectOption,
    buttons,

    baseCost,
    currentCost,
    baseOptions,
    selectedOptions,
}) => {

    return (
        <div className={styles.content}>
            <NumericTracker
                stepsCount={stepsCount}
                currentStep={currentStep}
            ></NumericTracker>
            <div className={styles.stepBody}>
                <h3 className={styles.title}>{question}</h3>
                <div className={styles.selectableCards}>
                    {cardsContent?.map((card, index) => {
                        const isSelected = selectedOptions.includes(card.selectedText);

                        return (
                            <SelectableCard
                                key={index}
                                selectType={card.selectType}
                                title={card.title}
                                imageUrl={card.imageUrl ? card.imageUrl : ''}
                                description={card.description ? card.description : ''}
                                isBased={card.isBased ? true : false}
                                isLocked={card.status === 'locked'}
                                isCounter={card.mode ? card.mode == 'counter' ? true : false : false}
                                tipText={card.tipText}
                                tipValue={card.tipValue}
                                coefficient={card.coefficient ? card.coefficient : null}
                                bannerText={card.bannerCostText}
                                value={card.selectedText}
                                isSelected={isSelected}
                                onSelect={({ value, selectType }) => {
                                    handleSelectOption?.(value, selectType, card.cost);
                                }}
                            />
                        );
                    })}
                </div>
                <CostCalcCard
                    currentCost={currentCost}
                    cardText={quantity > 1
                        ? `Это стоимость за ${quantity} ${['модуль', 'модуля', 'модулей'][
                        quantity % 10 === 1 && quantity % 100 !== 11 ? 0 :
                            quantity % 10 >= 2 && quantity % 10 <= 4 && (quantity % 100 < 10 || quantity % 100 > 20) ? 1 : 2
                        ]}`
                        : `Начальная стоимость - ${baseCost} ₽`
                    }
                    baseOptions={baseOptions}
                    selectedOptions={selectedOptions}
                >
                </CostCalcCard>
            </div>
            {buttons}
        </div>
    )
}

export default CostPage