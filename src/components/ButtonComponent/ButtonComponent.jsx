import ArrowLeftSvg from "../../assets/SvgComponents/ArrowLeftSvg";
import ArrowRightSvg from "../../assets/SvgComponents/ArrowRightSvg";
import { BUTTON_ARROW_ORIENTATION } from "../../constants/buttonArrowOrientation";
import styles from "./ButtonComponent.module.css";

/**
 * Компонент Кнопки (ButtonComponent)
 *
 * @param {Object} props - Свойства компонента
 * @param {string} props.arrowOrientation - Ориентация стрелки, если не предоставлено, то её не будет
 * @param {boolean} [props.isWidthGriddy=false] - Занимает ли кнопка всю ширину родителя
 * @param {boolean} [props.isContentCentered=false] - Нужно ли отцетровать дочерние элементы
 * @param {boolean} [props.isSecondStyleUsed=false] - Используется ли второй стиль кнопки
 * @param {function} props.onClick - Callback при нажатии
 * @param {boolean} [props.disabled=false] - Блокировка кнопки
 */
const ButtonComponent = ({
    children,
    arrowOrientation = null,
    isWidthGriddy = false,
    isContentCentered = false,
    isSecondStyleUsed = false,
    onClick,
    className = "",
    disabled = false,
}) => {
    return (
        <button
            className={`${className} ${isSecondStyleUsed ? styles.secondStyle : ""} ${styles.wrapper}`}
            style={{
                width: isWidthGriddy ? "100%" : "",
                justifyContent: isContentCentered ? "center" : "",
            }}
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
