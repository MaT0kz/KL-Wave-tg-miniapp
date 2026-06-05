import styles from './ZolotoyDemo.module.css'

import DemoPreviewPage from '../DemoPreview/DemoPreviewPage'
import DemoPage from '../DemoPage/DemoPage'
import DemoEndPage from '../DemoEndPage/DemoEndPage'

import zolotoyDemoImg from '@assets/images/demo/demo-preview.png'
import zolotoyEndImg from '@assets/images/demo/zolotoy-demo-end.png'
import img1 from '@assets/images/demo/zolotoy/1.png'
import img2 from '@assets/images/demo/zolotoy/2.png'
import img3 from '@assets/images/demo/zolotoy/3.png'
import img4 from '@assets/images/demo/zolotoy/4.png'
import img5 from '@assets/images/demo/zolotoy/5.png'
import img6 from '@assets/images/demo/zolotoy/6.png'
import img7 from '@assets/images/demo/zolotoy/7.png'
import img8 from '@assets/images/demo/zolotoy/8.png'
import img9 from '@assets/images/demo/zolotoy/9.png'

import { zolotoyDemoData } from '../demoContentData/demoData'

import { useState } from 'react'

const demoImagesUrls = [ '', img1, img2, img3, img4, img5, img6, img7, img8, img9 ]

const DemoPageSwitcher = ({ step, lastStep, switchNext, switchBack, startAgain }) => {
    if (step == 0)
        return (
            <DemoPreviewPage
                mainTitle={'Аналитическая система для ТРЦ «Золотой»'}
                description={'Демо показывает принцип работы системы: как команда контролирует бюджет, акты КС-2, оплаты, подрядчиков и отклонения по строительным блокам'}
                warningText={'Демо представлено в обезличенном формате. Реальные данные заказчика не раскрываются: финансовые показатели, документы, подрядчики и внутренние сведения скрыты или заменены на примерные значения.'}
                demoPreviewImg={zolotoyDemoImg}
                startDemo={switchNext}
            ></DemoPreviewPage>
        )
    else if (step > 0 && step <= lastStep)
        return (
            <DemoPage
                demoName={'Демо аналитической системы'}
                switchNext={switchNext}
                switchBack={switchBack}
                demoStep={step}
                demoLastStep={lastStep}
                pageImg={demoImagesUrls[step]}
                chapterCardDescr={zolotoyDemoData[step].description}
                chapterCardInfo={zolotoyDemoData[step].content}
            ></DemoPage>
        )

    else
        return (
            <DemoEndPage
                text={'Вы успешно прошли интерактивный обзор!'}
                demoEndImage={zolotoyEndImg}
                startAgain={startAgain}
            ></DemoEndPage>
        )


}


const ZolotoyDemo = () => {
    const [demoStep, setDemoStep] = useState(0)

    const moveNextStep = () => {
        setDemoStep(demoStep + 1)
    }

    const movePreviousStep = () => {
        setDemoStep(demoStep - 1)
    }

    const handleStartAgainClick = () => {
        setDemoStep(0)
    }

    return (
        <DemoPageSwitcher
            step={demoStep}
            lastStep={zolotoyDemoData.length - 1}
            switchNext={moveNextStep}
            switchBack={movePreviousStep}
            startAgain={handleStartAgainClick}
        ></DemoPageSwitcher>
    )
}   

export default ZolotoyDemo