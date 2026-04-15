import { useId } from "react";
import styles from "./ToggleSwitch.module.css";

/**
 * Компонент переключателя (Toggle Switch)
 *
 * @param {Object} props - Свойства компонента
 * @param {boolean} props.checked - Состояние переключателя (вкл/выкл)
 * @param {function} props.onChange - Callback при изменении состояния
 * @param {boolean} [props.disabled=false] - Блокировка переключателя
 */
const ToggleSwitch = ({ checked, onChange, disabled = false }) => {
    const id = useId();
    return (
        <label htmlFor={id} className={styles.label}>
            <input
                id={id}
                onChange={onChange}
                type="checkbox"
                checked={checked}
                hidden
                disabled={disabled}
            />
            <span className={styles.wrapper}></span>
        </label>
    );
};

export default ToggleSwitch;
