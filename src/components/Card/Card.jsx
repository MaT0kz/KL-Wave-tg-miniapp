import ButtonComponent from '@components/ButtonComponent/ButtonComponent';
import styles from './Card.module.css'
import { ROUTER } from "../../utils/router";
import { useNavigate } from 'react-router';

/**
 * @param {ReactNode} icon - иконка слева (любой ReactNode; цвет наследуется от варианта)
 * @param {number} step - номер шага (рисует синий круг с цифрой, заменяет icon)
 * @param {string} title - заголовок карточки
 * @param {string} description - текст описания
 * @param {'default'|'outlined'|'danger'} variant - цветовой вариант: светло-синий, белый с синей рамкой, белый с красной рамкой
 * @param {boolean} fullWidth - занимает всю ширину родителя
 * @param {boolean} isCaseCard - является ли карточкой кейса с кнопками
 * @param {string} routerChildrenName - имя в router дя перехода по нему при клике на кнопку
 * @param {string} className - дополнительный CSS-класс
 */

const Card = ({
    icon,
    step,
    title,
    description,
    variant = "default",
    fullWidth = false,
    isCaseCard = false,
    routerChildrenName = "",
    className = "",
}) => {

    const wrapperClass = [
        styles.card,
        styles[variant],
        fullWidth ? styles.fullWidth : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");
    const badge =
        step != null ? (
            <span className={styles.stepBadge}>{step}</span>
        ) : icon ? (
            <span className={styles.iconWrapper}>{icon}</span>
        ) : null;

    const navigate = useNavigate();

    const handleNavigate = () => {
        if (routerChildrenName) { 
            navigate(ROUTER.CASES.children[routerChildrenName]);
        }
    }

    return (
        <div className={wrapperClass}>
            {badge && <div className={styles.badgeArea}>{badge}</div>}
            <div className={styles.content}>
                {title && <p className={styles.title}>{title}</p>}
                {
                    isCaseCard ? (
                        <div className={styles.buttons}>
                            <ButtonComponent
                                className={styles.button}
                                isSecondStyleUsed={true}
                                onClick={handleNavigate}
                            >
                                Подробнее
                            </ButtonComponent>
                            <a href={ROUTER.REQUEST.path}>
                                Узнать стоимость
                            </a>
                        </div>
                    )
                        :
                        description && (
                            <p className={styles.description}>{description}</p>
                        )
                }


            </div>
        </div>
    );
}

export default Card