import { useId } from "react";
import styles from "./LabelInput.module.css";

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
                    {isRequered ? (
                        <svg
                            width="7"
                            height="7"
                            viewBox="0 0 7 7"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M2.56783 6.54557L2.65874 4.04557L0.545099 5.38647L-0.000355065 4.43193L2.22692 3.27284L-0.000355065 2.11375L0.545099 1.1592L2.65874 2.50011L2.56783 0.000110626H3.65874L3.56783 2.50011L5.68146 1.1592L6.22692 2.11375L3.99965 3.27284L6.22692 4.43193L5.68146 5.38647L3.56783 4.04557L3.65874 6.54557H2.56783Z"
                                fill="#F42D4B"
                            />
                        </svg>
                    ) : (
                        ""
                    )}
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
