import { useId } from "react";
import { IMaskInput } from "react-imask";
import styles from "./PhoneInput.module.css";
import Star from "../../assets/SvgComponents/Star";
import { ReactComponent as CopyIcon } from "@assets/images/contacts/copy-icon.svg";

const PhoneInput = ({
    title,
    icon,
    placeholder,
    isCopyButton = false,
    isRequered = false,
    className = "",
    value,
    onChange,
    error
}) => {
    const id = useId();

    return (
        <div className={`${className} ${styles.wrapper}`}>
            <label htmlFor={id} className={styles.label}>
                <div className={styles.iconWrapper}>{icon}</div>
                <div className={styles.titleWrapper}>
                    <p className={styles.title}>{title}</p>
                    {isRequered && <Star />}
                </div>
            </label>

            <div className={styles.inputWrapper}>
                <IMaskInput
                    id={id}
                    mask="+7 (000) 000-00-00"
                    placeholder={placeholder}
                    value={value}
                    unmask={false}
                    onAccept={(value) => onChange(value)}
                    className={`${error ? styles.inputError : ""} ${styles.input}`}
                />

                {isCopyButton && (
                    <button type="button" className={styles.copyIconWrapper}>
                        <CopyIcon className={styles.copyIcon} />
                    </button>
                )}
            </div>

            {error && (
                <p className={styles.errorMessage}>
                    {error.message}
                </p>
            )}
        </div>
    );
};

export default PhoneInput;