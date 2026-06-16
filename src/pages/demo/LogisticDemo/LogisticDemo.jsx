import DemoPreviewPage from '../DemoPreview/DemoPreviewPage'
import DemoPage from '../DemoPage/DemoPage'
import DemoEndPage from '../DemoEndPage/DemoEndPage'

import logisticDemoImg from '@assets/images/demo/demo-preview2.png'
import logisticEndImg from '@assets/images/demo/zolotoy-demo-end.png'
import img1 from '@assets/images/demo/logistic/1.png'
import img2 from '@assets/images/demo/logistic/2.png'
import img3 from '@assets/images/demo/logistic/3.png'
import img4 from '@assets/images/demo/logistic/4.png'
import img5 from '@assets/images/demo/logistic/5.png'
import img6 from '@assets/images/demo/logistic/6.png'
import img7 from '@assets/images/demo/logistic/7.png'


import { logisticDemoData } from '../demoContentData/demoData'

import { useState } from 'react'

const demoImagesUrls = ['', img1, img2, img3, img4, img5, img6, img7]

const DemoPageSwitcher = ({ step, lastStep, switchStep, startAgain }) => {
    if (step == 0)
        return (
            <DemoPreviewPage
                mainTitle={'Мини-приложение для логистической компании'}
                description={'Демо показывает мини-приложение, в котором клиент проходит путь от выбора услуги до отправки заявки.'}
                warningText={'Демо представлено в обезличенном формате. Реальные данные заказчика не раскрываются'}
                demoPreviewImg={logisticDemoImg}
                startDemo={() => switchStep(1)}
            ></DemoPreviewPage>
        )
    else if (step > 0 && step <= lastStep)
        return (
            <DemoPage
                demoName={'analysis'}
                demoTitle={'Демо мини-приложения'}
                switchStep={switchStep}
                demoStep={step}
                demoLastStep={lastStep}
                demoSteps={logisticDemoData[0].steps}
                pageImg={demoImagesUrls[step]}
                chapterCardInfo={logisticDemoData[step]}
                swipeDirection='up-down'
            ></DemoPage>
        )

    else
        return (
            <DemoEndPage
                text={'Вы успешно прошли интерактивный обзор!'}
                demoEndImage={logisticEndImg}
                startAgain={startAgain}
            ></DemoEndPage>
        )


}


const LogisticDemo = () => {
    const [demoStep, setDemoStep] = useState(0)

    const switchDemoStep = (targetStep) => {
        setDemoStep(targetStep)
    }

    const handleStartAgainClick = () => {
        setDemoStep(0)
    }

    return (
        <DemoPageSwitcher
            step={demoStep}
            lastStep={logisticDemoData.length - 1}
            switchStep={switchDemoStep}
            startAgain={handleStartAgainClick}
        ></DemoPageSwitcher>
    )
}

export default LogisticDemo