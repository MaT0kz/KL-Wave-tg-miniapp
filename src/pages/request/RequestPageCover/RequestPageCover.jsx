import SectionTitle from "@components/SectionTitle/SectionTitle";
import styles from "./RequestPageCover.module.css";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";

const RequestPageCover = ({
    requestTitle,
    previewImg,
    messageText,
    additionalText = "",
    buttonText,
    onClick,
}) => {
    return (
        <div className={styles.requestPreview}>
            <SectionTitle title={requestTitle}></SectionTitle>
            <div className={styles.previewContent}>
                <img
                    className={styles.previewImg}
                    src={previewImg}
                    alt="Обложка заявки"
                />
                <p>{messageText}</p>
                {additionalText != "" ? (
                    <p className={styles.accentText}>{additionalText}</p>
                ) : (
                    <></>
                )}
            </div>
            <ButtonComponent
                isWidthGriddy={true}
                isContentCentered={true}
                isSecondStyleUsed={true}
                onClick={onClick}
            >
                {buttonText}
            </ButtonComponent>
        </div>
    );
};

export default RequestPageCover;

{
    /*
    import requestPreview from '@assets/images/main/request-preview.svg?react';
    import requestFinal from '@assets/images/main/request-final.svg?react';

    <RequestPageCover
        requestTitle={'Создадим ваш проект вместе!'}
        previewImg={requestPreview}
        messageText={'Ответьте на 5 вопросов'}
        additionalText={'Это займет 1–2 минуты'}
        buttonText={'Начать'}
    ></RequestPageCover> 
    
    <RequestPageCover
          requestTitle={'Благодарим Вас!'}
          previewImg={requestFinal}
          messageText={'Мы изучим ваш запрос и свяжемся с вами в ближайшее время!'}
          buttonText={'На главную'}
        ></RequestPageCover>
    
    */
}
