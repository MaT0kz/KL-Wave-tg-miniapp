import CaseInfoPage from "../CaseInfoPage/CaseInfoPage"
import styles from "./BiometricsCasePage.module.css"

import { ReactComponent as ModelP } from '@assets/images/cases/biometrics-modelP.svg'
import { ReactComponent as ModelC } from '@assets/images/cases/biometrics-modelC.svg'
import { ReactComponent as ModelM } from '@assets/images/cases/biometrics-modelM.svg'

import CaseContentBlock from "../CaseContentBlock/CaseContentBlock"

const caseAdvantages1 = [
    'Автоматическая проверка личности через государственную систему (ЕСИА) без ручной сверки документов',
    'Снижение рисков утечки персональных данных',
    'Стабильно работает при разном уровне освещения: от полной темноты до яркого света'
]

const caseAdvantages2 = [
    'Авторизация водителей',
    'Контроль и ограничение рабочего времени',
    'Передача информации в интеллектуальную транспортную систему (ИТС)',
]

const caseAdvantages3 = [
    'Снижение риска неправомерных действий',
    'Удобство входа во внутренние системы',
    'Идентификация через планшеты, ноутбуки и компьютеры',
]

const BiometricsCasePage = () => {

    return (
        <CaseInfoPage
            caseTitle={'Биометрические модули'}
            caseDescr={'KLWave разрабатывает биометрические модули, которые помогают компаниям подтверждать личность человека без паролей, пропусков и ручной проверки. Решения подходят для офисов, транспорта, корпоративных систем и других сценариев, где важно понимать, кто получает доступ и имеет ли он на это право.'}
            buttonVariant={'calc'}
        >
            <div className={styles.content}> 
                <CaseContentBlock
                    title={'Что такое биометрический модуль'}
                    description={'Проще говоря, модуль отвечает на вопрос: “Можно ли этому человеку дать доступ?”'}
                    forWhoText={'Вместо карточек, паролей, пропусков или ручной проверки устройство проводит биометрическую идентификацию и передаёт результат проверки в нужный сценарий: вход в помещение, доступ к транспорту или вход в информационную систему.'}
                ></CaseContentBlock>
                <CaseContentBlock
                    title={'Model P — контроль доступа'}
                    image={<ModelP />}
                    description={'Model P помогает автоматизировать идентификацию людей при входе в офисы, здания, сервисные зоны или при удалённой проверке личности.'}
                    forWhoText={'Модуль подходит для компаний, которым важно быстро и безопасно подтверждать личность клиента или сотрудника без оператора и лишней ручной проверки.'}
                    advantagesItems={caseAdvantages1}
                >
                </CaseContentBlock>
                <CaseContentBlock
                    title={'Model C — транспорт'}
                    image={<ModelC />}
                    description={'Model C устанавливается в транспортное средство и помогает контролировать, кто находится за рулём.'}
                    forWhoText={'Модуль подходит для транспортных компаний, автопарков, логистики, общественного и коммерческого транспорта.'}
                    advantagesItems={caseAdvantages2}
                >
                </CaseContentBlock>
                <CaseContentBlock
                    title={'Model M — вход в системы'}
                    image={<ModelM />}
                    description={'Model M помогает сотрудникам безопасно входить в корпоративные программы, ноутбуки, планшеты и компьютеры без использования логина и пароля.'}
                    forWhoText={'Модуль подходит компаниям, где важно контролировать доступ к внутренним системам и фиксировать события входа.'}
                    advantagesItems={caseAdvantages3}
                >
                </CaseContentBlock>
            </div>
        </CaseInfoPage>
    )
}

export default BiometricsCasePage