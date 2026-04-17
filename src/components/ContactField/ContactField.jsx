import styles from "./ContactField.module.css";
import { ReactComponent as CopyIcon } from '@assets/images/contacts/copy-icon.svg'

const ContactField = ({
    title,
    icon,
    placeholder,
    className = "",
    isCopyButton = false
}) => {
    return (
        <div className={`${className} ${styles.wrapper}`}>
            <label className={styles.label}>
                <div className={styles.iconWrapper}>{icon}</div>
                <h3 className={styles.title}>{title}</h3>
            </label>
            <div className={`${styles.input}`}>
                <span className={`${styles.placeholder}`}>{placeholder}</span>
                {isCopyButton && (
                    <button><CopyIcon className={`${styles.copyIcon}`} /></button>
                )}
            </div>
        </div>
    );
};

export default ContactField;

