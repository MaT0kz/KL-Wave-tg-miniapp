import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from 'react-hot-toast';

import styles from "./UserContactsPage.module.css";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import LabelInput from "@components/LabelInput/LabelInput";
import LabelTextArea from "@components/LabelTextArea/LabelTextArea";
import PhoneInput from "@components/PhoneInput/PhoneInput";
import { ROUTER } from "@utils/router";
import { useFormContext } from "@components/FormContext/FormContext";
import { BACKEND_URL } from "@constants/requestForm";
import Modal from "@components/Modal/Modal";
import ConfirmDialog from "@components/ConfirmDialog/ConfirmDialog";
import { usePrompt } from '@hooks/usePrompt';

import { ReactComponent as InfoSvg } from "@assets/images/contacts/info.svg";

const UserContactsPage = ({
    isNotOnRequestPage = true,
    brief
}) => {
    const isBriefAvailable = brief.every(item => item && Object.keys(item).length > 0);
    const navigate = useNavigate();
    const { formState } = useFormContext();

    const [modalActive, setModalActive] = useState(false);
    const [isConfirmedLeave, setIsConfirmedLeave] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const {
        register,
        control,
        handleSubmit,
        watch,
        formState: { errors, isValid },
        reset
    } = useForm({
        defaultValues: {
            name: "",
            phone: "",
            email: "",
            additionally: "",
            includeBrief: isBriefAvailable,
        },
        mode: "onChange",
    });

    const watchedFields = watch();

    const isFormDirty =
        watchedFields.name ||
        watchedFields.phone ||
        watchedFields.email ||
        watchedFields.additionally;

    const blocker = usePrompt(
        isFormDirty && !isConfirmedLeave && !isSubmitting,
        () => setModalActive(true)
    );

    const handleStay = () => {
        setModalActive(false);
        blocker.reset?.();
    };

    const handleLeave = () => {
        setModalActive(false);
        setIsConfirmedLeave(true);
        blocker.proceed();
    };

    const onClickNext = () => {
        navigate(`/${ROUTER.CONFIRMATION.path}`);
    }

    const onClickAccept = () => {
        navigate(`/${ROUTER.ABOUT.path}/${ROUTER.ABOUT.children.PRIVACY_POLICY}`);
    }

    const handleformSubmission = async (data) => {
        setIsSubmitting(true);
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
            setIsSubmitting(false);
            toast.error('Что-то пошло не так, попробуйте отправить позже')
        }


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
        <>
            <div className={styles.container}>
                <div className={styles.containerTitle}>
                    <h2>Создание заявки</h2>
                    <p>Заполните заявку и мы свяжемся с Вами для обсуждения деталей</p>
                </div>
                <form
                    onSubmit={handleSubmit(handleformSubmission)}
                    className={styles.contactsFormUser}
                >
                    <h3>Заполните данные</h3>
                    <LabelInput
                        className={styles.contactsInput}
                        placeholder="Фамилия Имя Отчество"
                        register={register("name", {
                            required: 'Поле "ФИО" не заполнено',
                        })}
                        error={errors.name}
                    />
                    <Controller
                        name="phone"
                        control={control}
                        rules={{
                            required: 'Поле "Телефон" не заполнено',
                            validate: (value) => {
                                const digitsOnly = value.replace(/\D/g, '');
                                if (digitsOnly.length !== 11) {
                                    return 'Введите номер телефона полностью';
                                }
                                return true;
                            }
                        }}
                        render={({ field }) => (
                            <PhoneInput
                                className={styles.contactsInput}
                                placeholder="Телефон"
                                value={field.value}
                                onChange={field.onChange}
                                error={errors.phone}
                            />
                        )}
                    />
                    <LabelInput
                        className={styles.contactsInput}
                        inputType="email"
                        placeholder="Почта"
                        register={register("email", {
                            required: 'Поле "Почта" не заполненно',
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: 'Введите корректный email',
                            },
                        })}
                        error={errors.email}
                    />
                    <LabelTextArea
                        className={styles.contactsInput}
                        placeholder="Опишите задачу, которую нужно решить"
                        register={register("additionally", { required: false })}
                    />
                </form>
                {isNotOnRequestPage ? (
                    <div className={styles.containerButton}>
                        <ButtonComponent
                            isWidthGriddy={true}
                            isContentCentered={true}
                            isSecondStyleUsed={true}
                            disabled={!isValid}
                            type="button"
                            onClick={handleSubmit(handleformSubmission)}
                        >
                            Отправить заявку
                        </ButtonComponent>
                        <div className={styles.confirmWarning}>
                            <InfoSvg></InfoSvg>
                            <p>Отправляя заявку, я подтверждаю свое <a onClick={onClickAccept}>согласие</a> на обработку персональных данных</p>
                        </div>
                    </div>
                ) : (
                    ""
                )}
            </div>

            <Modal active={modalActive} onStay={handleStay}>
                <ConfirmDialog
                    title={'Выйти и остановить заполнение?'}
                    description={'Учтите, что прогресс не сохранится'}
                    onStay={handleStay}
                    onLeave={handleLeave}
                />
            </Modal>
        </>
    );
};

export default UserContactsPage;