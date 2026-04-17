import { useId } from "react";
import styles from "./LabelInput.module.css";
import Star from "../../assets/SvgComponents/Star";

/**
 * Компонент Label + input (LabelInput)
 *
 * @param {Object} props - Свойства компонента
 * @param {boolean} props.title - Название поля
 * @param {boolean} props.icon - Иконка рядом с названием поля
 * @param {boolean} props.placeholder - Placeholder поля ввода
 * @param {boolean} [props.isRequered=false] - Обязательно ли поле
 * @param {boolean} [props.isError=false] - Есть ли ошибка в заполнении поля
 */
const LabelInput = ({
    title,
    icon,
    placeholder,
    isRequered = false,
    isError = false,
    className = "",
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
            <input
                id={id}
                type="text"
                className={`${isError ? styles.inputError : ""} ${styles.input}`}
                placeholder={placeholder}
                required={isRequered}
            />
        </div>
    );
};

export default LabelInput;
