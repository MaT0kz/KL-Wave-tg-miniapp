import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

import styles from "./UserContactsPage.module.css";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import SectionTitle from "@components/SectionTitle/SectionTitle";
import LabelInput from "@components/LabelInput/LabelInput";
import LabelTextArea from "@components/LabelTextArea/LabelTextArea";
import ToggleSwitch from "@components/ToggleSwitch/ToggleSwitch";
import PhoneInput from "@components/PhoneInput/PhoneInput";
import { ROUTER } from "@utils/router";
import { useFormContext } from "@components/FormContext/FormContext";
import { useTelegramPopup } from "@hooks/useTelegramPopup";

import { ReactComponent as PhoneIcon } from "@assets/images/contacts/phone-icon.svg";
import { ReactComponent as UserIcon } from "@assets/images/contacts/user-icon.svg";
import { ReactComponent as SuitcaseIcon } from "@assets/images/contacts/suitcase-icon.svg";
import { ReactComponent as EditPencilLineIcon } from "@assets/images/contacts/edit-pencil-line-icon.svg";

const UserContactsPage = ({ isNotOnRequestPage = true }) => {
    const navigate = useNavigate();
    const { formState } = useFormContext();
    const brief = formState.data;
    console.log(brief);
    const isBriefAvailable = brief.every(
        (item) => item && Object.keys(item).length > 0,
    );
    const { openPopup } = useTelegramPopup();

    const {
        register,
        control,
        handleSubmit,
        setValue,
        formState: { errors, isValid },
        reset,
    } = useForm({
        defaultValues: {
            name: "",
            companyName: "",
            phone: "",
            additionally: "",
            includeBrief: false,
        },
        mode: "onChange",
    });

    useEffect(() => {
        setValue("includeBrief", isBriefAvailable);
    }, [isBriefAvailable, setValue]);

    const submitForm = (data) => {
        const preparedData = {
            ...data,
            ...(isBriefAvailable && { brief }),
        };

        console.log(preparedData);

        navigate(`/${ROUTER.CONFIRMATION.path}`);
        reset();
    };

    const handleformSubmission = (data) => {
        if (!isBriefAvailable) {
            openPopup({
                title: "Бриф не заполнен",
                message: "Добавьте бриф, чтобы мы лучше поняли ваш проект.",
                buttons: [
                    {
                        id: "go-to-brief",
                        type: "default",
                        text: "Перейти к брифу",
                        onClick: () => navigate(`/${ROUTER.REQUEST_FORM}`),
                    },
                    {
                        id: "cancel",
                        type: "destructive",
                        text: "Отмена",
                    },
                ],
            });
            return;
        }

        submitForm(data);
    };

    const handleBack = () => {
        navigate(-1);
    };

    const handleToggleChange = (e, field) => {
        if (field.value) return;

        if (!formState.isBriefingStarted) {
            navigate(`/${ROUTER.REQUEST.path}`);
        } else if (!isBriefAvailable) {
            console.log(brief);
            navigate(
                `/${ROUTER.REQUEST.path}/${ROUTER.REQUEST.children.REQUEST_FORM}`,
            );
        } else {
            field.onChange(e);
        }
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
                <Controller
                    name="phone"
                    control={control}
                    rules={{
                        required: 'Поле "Телефон" не заполнено',
                    }}
                    render={({ field }) => (
                        <PhoneInput
                            icon={<PhoneIcon />}
                            title="Телефон"
                            isRequered={true}
                            placeholder="+7 (XXX) XXX-XX-XX"
                            value={field.value}
                            onChange={field.onChange}
                            error={errors.phone}
                        />
                    )}
                />
                <LabelTextArea
                    icon={<EditPencilLineIcon />}
                    title="Дополнительно"
                    placeholder="Какой тип продукта нужен?"
                    register={register("additionally", { required: false })}
                />
                <div className={styles.containerBrief}>
                    <span className={styles.labelBrief}>
                        Добавить итоги брифа?
                    </span>
                    <Controller
                        name="includeBrief"
                        control={control}
                        render={({ field }) => (
                            <ToggleSwitch
                                checked={field.value}
                                onChange={(e) => handleToggleChange(e, field)}
                            />
                        )}
                    />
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
