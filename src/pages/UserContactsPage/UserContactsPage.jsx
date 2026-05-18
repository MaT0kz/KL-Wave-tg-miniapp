import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import styles from "./UserContactsPage.module.css";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import SectionTitle from "@components/SectionTitle/SectionTitle";
import LabelInput from "@components/LabelInput/LabelInput";
import LabelTextArea from "@components/LabelTextArea/LabelTextArea";
import ToggleSwitch from "@components/ToggleSwitch/ToggleSwitch";
import PhoneInput from "@components/PhoneInput/PhoneInput";
import { ROUTER } from "@utils/router";
import { useFormContext } from "@components/FormContext/FormContext";
import { BACKEND_URL } from "@constants/requestForm";
import toast from 'react-hot-toast';

import { ReactComponent as PhoneIcon } from "@assets/images/contacts/phone-icon.svg";
import { ReactComponent as UserIcon } from "@assets/images/contacts/user-icon.svg";
import { ReactComponent as SuitcaseIcon } from "@assets/images/contacts/suitcase-icon.svg";
import { ReactComponent as EditPencilLineIcon } from "@assets/images/contacts/edit-pencil-line-icon.svg";

const UserContactsPage = ({
    isNotOnRequestPage = true,
    brief
}) => {
    const isBriefAvailable = brief.every(item => item && Object.keys(item).length > 0);
    const navigate = useNavigate();
    const { formState } = useFormContext();

    const {
        register,
        control,
        handleSubmit,
        formState: { errors, isValid },
        reset
    } = useForm({
        defaultValues: {
            name: "",
            companyName: "",
            phone: "",
            additionally: "",
            includeBrief: isBriefAvailable,
        },
        mode: "onChange",
    });

    const onClickNext = () => {
        navigate(`/${ROUTER.CONFIRMATION.path}`);
    }

    const handleformSubmission = async (data) => {
        const { includeBrief, ...rest } = data;
        const preparedData = {
            ...rest,
            ...(includeBrief && { brief })
        };

        console.log(preparedData);

        /* симуляция отправки данных формы...*/
        try {
            const response = await fetch(`${BACKEND_URL}/api/send`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(preparedData)
            });

            if (response.ok) {
                let payload = null;

                try {
                    payload = await response.json();
                } catch {
                    payload = null;
                }

                if (payload?.yougile && !payload.yougile.crmTaskCreated) {
                    console.warn("[api/send] YouGile:", payload.yougile);
                    const hint =
                        payload.yougile.crmError ||
                        (payload.yougile.crmSkipped === "missing_crm_column_id"
                            ? "на сервере не задан YOUGILE_CRM_COLUMN_ID"
                            : payload.yougile.crmSkipped || "CRM не обновлён");
                    toast.error(`Заявка принята. YouGile: ${hint}`.slice(0, 220));
                }

                onClickNext();
                reset();
            } else throw new Error(`${response.status}`)

        } catch (err) {
            console.log(err);
            toast.error('Что-то пошло не так, попробуйте отправить позже')
        }


    };

    const handleBack = () => {
        navigate(-1);
    };

    const handleToggleChange = (e, field) => {
        if (!formState.isBriefingStarted) {
            navigate(`/${ROUTER.REQUEST.path}`);
        } else if (!isBriefAvailable) {
            console.log(brief)
            navigate(`/${ROUTER.REQUEST.path}/${ROUTER.REQUEST.children.REQUEST_FORM}`);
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
                        required: 'Поле "Телефон" не заполнено'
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