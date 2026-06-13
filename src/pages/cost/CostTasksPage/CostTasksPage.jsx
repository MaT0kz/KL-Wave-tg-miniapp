import styles from './CostTasksPage.module.css'
import SelectableCard from "@components/SelectableCard/SelectableCard"
import NumericTracker from "@components/NumericTracker/NumericTracker"
import CostCalcCard from '@components/CostCalcCard/CostCalcCard'
import ButtonComponent from '@components/ButtonComponent/ButtonComponent'
import { useCostContext } from '../CostContext'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { ROUTER } from '@utils/router'
import costPagesContent from '@constants/costForm'

const CostTasksPage = () => {

    const navigate = useNavigate();
    const { dispatch, costState } = useCostContext();
    const [selectedTaskIndex, setSelectedTaskIndex] = useState(null);

    const handleSelectTask = (index) => {
        setSelectedTaskIndex(index);
        dispatch({
            type: "START_CALCULATION",
            taskIndex: index
        });
    };

    const handleNext = () => {
        if (selectedTaskIndex !== null) {
            navigate(`/${ROUTER.COST.path}/${ROUTER.COST.children.TASK_FORM}`);
        }
    };

    const handleBack = () => {
        navigate(`/${ROUTER.COST.path}`);
    };

    const currentTotalCost = selectedTaskIndex !== null
        ? costState.tasksStates[selectedTaskIndex]?.totalCost || 0
        : 0;

    return (
        <div className={styles.content}>
            <NumericTracker stepsCount={2} currentStep={1} />
            <div className={styles.stepBody}>
                <h3 className={styles.title}>Какая у вас задача?</h3>
                <div className={styles.selectableCards}>
                    {costPagesContent.tasks.map((task, index) => (
                        <SelectableCard
                            key={index}
                            selectType={'single'}
                            title={task.task.title}
                            description={task.task.description}
                            tipText={task.task.tip}
                            isSelected={selectedTaskIndex === index}
                            onSelect={() => handleSelectTask(index)}
                        />
                    ))}
                </div>
                <CostCalcCard
                    title={'Предварительная стоимость'}
                    currentCost={currentTotalCost}
                    baseOptions={selectedTaskIndex !== null
                        ? costState.tasksStates[selectedTaskIndex].baseOptions
                        : []}
                    baseCost={selectedTaskIndex !== null
                        ? `${costPagesContent.tasks[selectedTaskIndex].baseCost.toLocaleString()}`
                        : 'Выберите вариант из списка, чтобы начать детальный расчет'
                    }
                />
            </div>
            <div className={styles.moveBtns}>
                <ButtonComponent
                    isWidthGriddy={true}
                    isContentCentered={true}
                    isSecondStyle={true}
                    onClick={handleBack}
                >
                    Назад
                </ButtonComponent>
                <ButtonComponent
                    isWidthGriddy={true}
                    isContentCentered={true}
                    isSecondStyleUsed={true}
                    onClick={handleNext}
                    disabled={selectedTaskIndex === null}
                >
                    Далее
                </ButtonComponent>
            </div>
        </div>
    )
}

export default CostTasksPage