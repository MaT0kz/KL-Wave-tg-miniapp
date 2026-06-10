import styles from './CostTasksPage.module.css'
import SelectableCard from "@components/SelectableCard/SelectableCard"
import NumericTracker from "@components/NumericTracker/NumericTracker"
import CostCalcCard from '@components/CostCalcCard/CostCalcCard'

const CostTasksPage = () => {

    return (
        <div className={styles.content}>
            <NumericTracker
                stepsCount={7}
                currentStep={2}
            ></NumericTracker>
            <h3 className={styles.title}>Какая у вас задача?</h3>
            <div>
                <SelectableCard
                    selectType={'multiple'}
                    title={'Заявки, заказы и записи'}
                    description={'Клиенты заполняют форму, а вы получаете заявки'}
                ></SelectableCard>
            </div>
            <CostCalcCard
                title={'Предварительная стоимость'} 
                currentCost={'705 000'}
                baseCost={'Начальная стоимость - 500 000 ₽'}
                includedOptions={['Базовый сценарий', 'Форма заявки', 'Базовый дизайн']}
                selectedOptions={['Онлайн-оплата']}
            >
            </CostCalcCard>
            <div>
                <ButtonComponent
                    isWidthGriddy={true}
                    isContentCentered={true}
                    isSecondStyle={true}
                    onClick={handleClickBack}
                    /* disabled={formState.step === 0} */
                >
                    Назад
                </ButtonComponent>
                <ButtonComponent
                    isWidthGriddy={true}
                    isContentCentered={true}
                    isSecondStyleUsed={true}
                    onClick={handleClickNext}
                    /* disabled={isAnswerEmpty(answer) && formState.step < MAX_STEPS_COUNT} */
                >
                    Далее
                </ButtonComponent>
            </div>
        </div>
    )
}

export default CostTasksPage