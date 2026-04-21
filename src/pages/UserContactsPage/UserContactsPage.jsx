import styles from "./UserContactsPage.module.css";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import SectionTitle from "@components/SectionTitle/SectionTitle";
import LabelInput from "@components/LabelInput/LabelInput";
import LabelTextArea from "@components/LabelTextArea/LabelTextArea";
import ToggleSwitch from "@components/ToggleSwitch/ToggleSwitch";

import { ReactComponent as PhoneIcon } from "@assets/images/contacts/phone-icon.svg";
import { ReactComponent as UserIcon } from "@assets/images/contacts/user-icon.svg";
import { ReactComponent as SuitcaseIcon } from "@assets/images/contacts/suitcase-icon.svg";
import { ReactComponent as EditPencilLineIcon } from "@assets/images/contacts/edit-pencil-line-icon.svg";

const UserContactsPage = ({
    isNotOnRequestPage = true,
    onClickBack,
    onClickNext,
}) => {
    return (
        <div className={styles.container}>
            <SectionTitle title="Заполните данные" className={styles.title} />
            <form className={styles.contactsFormUser}>
                <LabelInput
                    icon={<UserIcon />}
                    title="Имя"
                    isRequered={true}
                    placeholder="Введите ваше имя"
                />
                <LabelInput
                    icon={<SuitcaseIcon />}
                    title="Компания"
                    isRequered={true}
                    placeholder="Название компании"
                />
                <LabelInput
                    icon={<PhoneIcon />}
                    title="Телефон"
                    isRequered={true}
                    placeholder="+7 (XXX) XXX-XX-XX"
                />
                <LabelTextArea
                    icon={<EditPencilLineIcon />}
                    title="Дополнительно"
                    placeholder="Введите текст здесь..."
                />
                <div className={styles.containerBrief}>
                    <span className={styles.labelBrief}>
                        Добавить итоги брифа?
                    </span>
                    <ToggleSwitch />
                </div>
            </form>
            {isNotOnRequestPage ? (
                <div className={styles.containerButton}>
                    <ButtonComponent
                        isWidthGriddy={true}
                        isContentCentered={true}
                        onClick={onClickBack}
                    >
                        Назад
                    </ButtonComponent>
                    <ButtonComponent
                        isWidthGriddy={true}
                        isContentCentered={true}
                        isSecondStyleUsed={true}
                        disabled={false}
                        onClick={onClickNext}
                    >
                        Отправить
                    </ButtonComponent>
                </div>
            ) : (
                ""
            )}
        </div>
    );
};

export default UserContactsPage;
