import { useId } from "react";
import styles from "./LabelTextArea.module.css";
import Star from "@assets/SvgComponents/Star";

/**
 * Компонент Label + textarea (LabelTextArea)
 *
 * @param {Object} props - Свойства компонента
 * @param {boolean} props.title - Название поля
 * @param {boolean} props.icon - Иконка рядом с названием поля
 * @param {boolean} props.placeholder - Placeholder поля ввода
 * @param {boolean} [props.isRequered=false] - Обязательно ли поле
 * @param {boolean} [props.isError=false] - Есть ли ошибка в заполнении поля
 * @param {boolean} [props.onChange] - Функция, срабатывающая при изменении текста в textarea
 * @param {boolean} [props.onBlur] - Функция, срабатывающая при потере фокуса на textarea
 * @param {boolean} [props.value] - Устанавливаемое значение
 * @param {object} props.register - Объект регистрации из react-hook-form
 * @param {object} props.error - Объект ошибки из react-hook-form
 */
const LabelTextArea = ({
    title,
    icon,
    placeholder,
    isRequered = false,
    className = "",
    value,
    onChange,
    onBlur,
    register,
    error
}) => {
    const id = useId();
    return (
        <div className={`${className} ${styles.wrapper}`}>
            <label htmlFor={id} className={styles.label}>
                <div className={styles.iconWrapper}>{icon}</div>
                <div className={styles.titleWrapper}>
                    <p className={styles.title}>{title}</p>
                    {isRequered ? <Star /> : ""}
                </div>
            </label>
            <textarea
                id={id}
                type="text"
                className={`${error ? styles.textareaError : ""} ${styles.textarea}`}
                value={value}
                placeholder={placeholder}
                onChange={onChange}
                onBlur={onBlur}
                {...register}
            />
        </div>
    );
};

export default LabelTextArea;
