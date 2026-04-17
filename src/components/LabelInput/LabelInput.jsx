import { useId } from "react";
import styles from "./LabelInput.module.css";
import Star from "../../assets/SvgComponents/Star";
import { ReactComponent as CopyIcon } from "@assets/images/contacts/copy-icon.svg";

/**
 * Компонент Label + input (LabelInput)
 *
 * @param {Object} props - Свойства компонента
 * @param {string} props.title - Название поля
 * @param {ReactComponent} props.icon - Иконка рядом с названием поля
 * @param {string} props.inputType - Тип поля ввода
 * @param {string} props.placeholder - Placeholder поля ввода
 * @param {boolean} [props.isCopyButton=false] - Показана ли иконка копирования
 * @param {boolean} [props.isRequered=false] - Обязательно ли поле
 * @param {boolean} [props.isError=false] - Есть ли ошибка в заполнении поля
 * @param {boolean} [props.readOnly=false] - Поле только для чтения
 */
const LabelInput = ({
    title,
    icon,
    inputType = "text",
    placeholder,
    isCopyButton = false,
    isRequered = false,
    isError = false,
    className = "",
    readOnly = false,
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
            <div className={styles.inputWrapper}>
                <input
                    id={id}
                    type={inputType}
                    className={`${isError ? styles.inputError : ""} ${styles.input}`}
                    placeholder={placeholder}
                    required={isRequered}
                    readOnly={readOnly}
                />
                {isCopyButton && (
                    <button className={styles.copyIconWrapper}>
                        <CopyIcon className={styles.copyIcon} />
                    </button>
                )}
            </div>
        </div>
    );
};

export default LabelInput;
