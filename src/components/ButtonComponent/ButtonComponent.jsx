import ArrowLeftSvg from "../../assets/Svg/ArrowLeftSvg";
import ArrowRightSvg from "../../assets/Svg/ArrowRightSvg";
import { BUTTON_ARROW_ORIENTATION } from "../../constants/buttonArrowOrientation";
import styles from "./ButtonComponent.module.css";

/**
 * Компонент Кнопки (ButtonComponent)
 *
 * @param {Object} props - Свойства компонента
 * @param {string} props.arrowOrientation - Ориентация стрелки, если не предоставлено, то её не будет
 * @param {boolean} [props.isWidthGriddy=false] - Занимает ли кнопка всю ширину родителя
 * @param {boolean} [props.isSecondStyle=false] - Активен ли второй стиль для кнопки
 * @param {function} props.onClick - Callback при нажатии
 * @param {boolean} [props.disabled=false] - Блокировка кнопки
 */
const ButtonComponent = ({
    children,
    arrowOrientation = null,
    isWidthGriddy = false,
    isSecondStyle = false,
    onClick,
    className = "",
    disabled = false,
}) => {
    return (
        <button
            className={`${className} ${isWidthGriddy ? styles.griddyWidth : ""} ${isSecondStyle ? styles.secondStyle : ""} ${styles.wrapper}`}
            onClick={onClick}
            disabled={disabled}
        >
            {arrowOrientation === BUTTON_ARROW_ORIENTATION.LEFT ? (
                <ArrowLeftSvg />
            ) : (
                ""
            )}
            <p className={styles.textContent}>{children}</p>
            {arrowOrientation === BUTTON_ARROW_ORIENTATION.RIGHT ? (
                <ArrowRightSvg />
            ) : (
                ""
            )}
        </button>
    );
};

export default ButtonComponent;
