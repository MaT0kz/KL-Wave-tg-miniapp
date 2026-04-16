import styles from './RequestPage.module.css'
import SectionTitle from '@components/SectionTitle/SectionTitle'
import ButtonComponent from "@components/ButtonComponent/ButtonComponent"

export const RequestPage = ({ questionText, children, buttonText }) => {
    return (
        <div className={styles.requestPage}>
            <></>
            <div className={styles.questionContent}>
                <SectionTitle title={questionText}></SectionTitle>
                {children}
            </div>
            <ButtonComponent className='dark-font'>{buttonText}</ButtonComponent>
        </div>
    )
}


/* const optionsList = [
    'Сайт',
    'Веб-сервис',
    'Мобильное приложение',
    'Telegram Mini App',
    'Другое',
]

<RequestPage
    questionText='Что нужно сделать?'
    buttonText='Далее'
>
    <SingleSelectList listName='product' options={optionsList}></SingleSelectList>
</RequestPage> */
