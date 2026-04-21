import { useForm } from "react-hook-form";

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
    onClickBack,
    onClickNext,
    isNotOnRequestPage = true,
}) => {
    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
        reset,
    } = useForm({
        defaultValues: {
            name: "",
            companyName: "",
            phone: "",
            additionally: "",
        },
        mode: "onChange",
    });

    const handleformSubmission = (data) => {
        return () => {
            console.log("Form submitted:", data);
            onClickNext();
            reset();
        };
    };

    const handleBack = () => {
        console.log("Назад");
        onClickBack();
    };

    return (
        <div className={styles.container}>
            <SectionTitle title="Заполните данные" className="title" />
            <form
                onSubmit={handleSubmit(handleformSubmission)}
                className={styles.contactsFormUser}
            >
                <LabelInput
                    icon={<UserIcon />}
                    title="Имя"
                    isRequered={true}
                    placeholder="Введите ваше имя"
                    register={register("name", {
                        required: 'Поле "Имя" не заполненно',
                    })}
                    error={errors.name}
                />
                <LabelInput
                    icon={<SuitcaseIcon />}
                    title="Компания"
                    isRequered={true}
                    placeholder="Название компании"
                    register={register("companyName", {
                        required: 'Поле "Компания" не заполненно',
                    })}
                    error={errors.companyName}
                />
                <LabelInput
                    icon={<PhoneIcon />}
                    title="Телефон"
                    isRequered={true}
                    placeholder="+7 (XXX) XXX-XX-XX"
                    register={register("phone", {
                        required: 'Поле "Телефон" не заполненно',
                        pattern: {
                            value: /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/,
                            message:
                                "Введите номер в формате +7 (XXX) XXX-XX-XX",
                        },
                    })}
                    error={errors.phone}
                />
                <LabelTextArea
                    icon={<EditPencilLineIcon />}
                    title="Дополнительно"
                    placeholder="Введите текст здесь..."
                    register={register("additionally", { required: false })}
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
                        type="button"
                        onClick={handleBack}
                    >
                        Назад
                    </ButtonComponent>
                    <ButtonComponent
                        isWidthGriddy={true}
                        isContentCentered={true}
                        isSecondStyleUsed={true}
                        disabled={!isValid}
                        type="button"
                        onClick={handleSubmit(handleformSubmission)}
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
