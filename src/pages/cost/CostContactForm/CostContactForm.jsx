import styles from './CostContactForm.module.css'
import { ReactComponent as Back_Arrow } from '@assets/images/cases/Back_Arrow.svg'
import { ReactComponent as InfoSvg } from "@assets/images/contacts/info.svg";
import { useForm, Controller } from "react-hook-form";
import { useNavigate, Navigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";

import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import LabelInput from "@components/LabelInput/LabelInput";
import LabelTextArea from "@components/LabelTextArea/LabelTextArea";
import PhoneInput from "@components/PhoneInput/PhoneInput";
import { ROUTER } from "@utils/router";
import { BACKEND_URL } from "@constants/requestForm";
import costPagesContent from "@constants/costForm";
import Modal from "@components/Modal/Modal";
import ConfirmDialog from "@components/ConfirmDialog/ConfirmDialog";
import { usePrompt } from '@hooks/usePrompt';
import { useCostContext } from '../CostContext';


const CostContactForm = ({ }) => {

    const navigate = useNavigate();
    const { costState, dispatch } = useCostContext();
    const [modalActive, setModalActive] = useState(false);
    const [isConfirmedLeave, setIsConfirmedLeave] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const taskIndex = costState.selectedTask;
    const task = taskIndex != null ? costPagesContent.tasks[taskIndex] : undefined;
    const taskState = taskIndex != null ? costState.tasksStates[taskIndex] : undefined;
    const isTaskReady = taskIndex != null && Boolean(task) && Boolean(taskState);

    const handleResetState = () => {
        dispatch({ type: "RESET_CALCULATION" });
    }

    const {
        register,
        control,
        handleSubmit,
        watch,
        formState: { errors, isValid },
    } = useForm({
        defaultValues: {
            name: "",
            phone: "",
            email: "",
            additionally: "",
        },
        mode: "onChange",
    });

    const watchedFields = watch();

    const isFormDirty =
        watchedFields.name !== "" ||
        watchedFields.phone !== "" ||
        watchedFields.email !== "" ||
        watchedFields.additionally !== ""

    const blocker = usePrompt(
        isFormDirty && !isConfirmedLeave && !isSubmitting && !isValid,
        () => setModalActive(true)
    );

    if (!isTaskReady) {
        return (
            <Navigate
                to={`/${ROUTER.COST.path}/${ROUTER.COST.children.TASK_SELECTION}`}
                replace
            />
        );
    }

    const handleStay = () => {
        setModalActive(false);
        blocker.reset?.();
    };

    const handleLeave = () => {
        setModalActive(false);
        setIsConfirmedLeave(true);
        blocker.proceed();
        handleResetState()
    };

    const onClickAccept = () => {
        navigate(`/${ROUTER.ABOUT.path}/${ROUTER.ABOUT.children.PRIVACY_POLICY}`);
    }

    const handleformSubmission = async (data) => {
        setIsSubmitting(true);

        const selectedOptions = taskState.selectedOptions.flat().filter(Boolean);
        const costLines = [
            `Калькулятор: ${task.task.name}`,
            `Предварительная стоимость: ≈ ${taskState.totalCost} ₽`,
            selectedOptions.length
                ? `Выбранные опции: ${selectedOptions.join(", ")}`
                : null,
            taskState.quantity > 1 ? `Количество: ${taskState.quantity}` : null,
            data.additionally ? `Комментарий: ${data.additionally}` : null,
        ].filter(Boolean);

        const payload = {
            name: data.name,
            email: data.email,
            phone: data.phone,
            additionally: costLines.join("\n"),
            calculatorBrief: {
                taskIndex,
                selectedOptions: taskState.selectedOptions,
                quantity: taskState.quantity,
                calculatedCost: taskState.totalCost,
            },
        };

        try {
            const response = await fetch(`${BACKEND_URL}/api/send`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                throw new Error(String(response.status));
            }

            let result = null;

            try {
                result = await response.json();
            } catch {
                result = null;
            }

            if (result?.yougile && !result.yougile.crmTaskCreated) {
                const hint =
                    result.yougile.crmError ||
                    (result.yougile.crmSkipped === "missing_crm_column_id"
                        ? "на сервере не задан YOUGILE_CRM_COLUMN_ID"
                        : result.yougile.crmSkipped || "CRM не обновлён");
                toast.error(`Заявка принята. YouGile: ${hint}`.slice(0, 220));
            }

            navigate(`/${ROUTER.INDEX.path}`);
            handleResetState();
        } catch (err) {
            console.error("[CostContactForm]", err);
            toast.error("Что-то пошло не так, попробуйте отправить позже");
            setIsSubmitting(false);
        }
    };

    const onClickBack = (e) => {
        e.preventDefault();
        if (isFormDirty && !isConfirmedLeave && !isSubmitting) {
            setModalActive(true);
        } else {
            navigate(-1);
        }
    }

    return (
        <>
            <div className={styles.container}>
                <div className={styles.formDescription}>
                    <div className={styles.title}>
                        <button onClick={onClickBack}>
                            <Back_Arrow />
                        </button>
                        <h2>Следующий шаг</h2>
                    </div>
                    <div className={styles.description}>
                        <p>Вы заполняете заявку</p>
                        <p>Мы получаем ваш запрос, уточняем детали проекта, подготавливаем рекомендации и сообщаем точную стоимость</p>
                    </div>
                </div>
                <form
                    onSubmit={handleSubmit(handleformSubmission)}
                    className={styles.contactsFormUser}
                >
                    <h3>Заполните данные</h3>
                    <LabelInput
                        className={styles.contactsInput}
                        placeholder="Ваше имя"
                        register={register("name", {
                            required: 'Поле "Имя" не заполнено',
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
                        placeholder="Дополнительно..."
                        register={register("additionally", { required: false })}
                    />
                </form>
                    <div className={styles.containerButton}>
                        <ButtonComponent
                            isWidthGriddy={true}
                            isContentCentered={true}
                            isSecondStyleUsed={true}
                            disabled={!isValid || isSubmitting}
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
    )
}

export default CostContactForm