

const CostFormSwitcher = ({ step, lastStep, switchStep }) => {
    if (step == 0)
        return (
            <div>CostTasksPage</div>
        )
    else if (step > 0 && step <= lastStep)
        return (
            <div>CostPage</div>
        )

    else
        return (
            <div>some EndPage</div>
        )
}


const CostPageForm = () => {

    const [ costStep, setCostStep] = useState(0)

    const switchCostStep = (targetStep) => {
        setCostStep(targetStep)
    }

    return (
        <CostFormSwitcher
            costStep={costStep}
            switchStep={switchCostStep}
        ></CostFormSwitcher>
    )
}

export default CostPageForm