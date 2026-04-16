import SectionTitle from "@components/SectionTitle/SectionTitle"
import styles from './RequestPreview.module.css'
import ButtonComponent from "@components/ButtonComponent/ButtonComponent"

export const RequestPreview = ({ requestTitle, previewImg, questionsCountMessage, requiredTimeMessage, buttonText }) => {
    return (
        <div className={styles.requestPreview}>
            <SectionTitle title={requestTitle}></SectionTitle>
            <div className={styles.previewContent}>
                <img className={styles.previewImg} src={previewImg} alt="Обложка заявки" />
                <p>{questionsCountMessage}</p>
                <p className={styles.accentText}>{requiredTimeMessage}</p>
            </div>
            <ButtonComponent>{buttonText}</ButtonComponent>
        </div>
    )
} 

{/* <RequestPreview 
        requestTitle={'Создадим ваш проект вместе!'}
        previewImg={requestPreview}
        questionsCountMessage={'Ответьте на 5 вопросов'}
        requiredTimeMessage={'Это займет 1–2 минуты'}
        buttonText={'Начать'}
></RequestPreview> */}