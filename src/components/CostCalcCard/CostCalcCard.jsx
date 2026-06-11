import styles from "./CostCalcCard.module.css";
import { useState } from "react";
import { ReactComponent as Check } from '@assets/svg/check.svg'

const CostCalcCard = ({
    currentCost,
    baseCost,
    includedOptions,
    selectedOptions,
    defaultOpen = false,
    isOpen: controlledOpen,
    onToggle,
    className = "",
}) => {
    const isControlled = controlledOpen !== undefined;
    const [ internalOpen, setInternalOpen ] = useState(defaultOpen);
    const isOpen = isControlled ? controlledOpen : internalOpen;

    const toggle = () => {
        if (!isControlled) setInternalOpen((v) => !v);
        onToggle?.(!isOpen);
    };

    const cardClass = [
        styles.card,
        className,
        isOpen ? styles.open : "",
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={styles.cardBlock}>
            <div className={cardClass}>
                <button
                    onClick={toggle}
                    aria-expanded={isOpen}
                    className={[
                        styles.header,
                        isOpen ? styles.headerOpen : "",
                    ]
                        .filter(Boolean)
                        .join(" ")}
                >
                    <div className={styles.headerContent}>
                        <div className={styles.headerLeft}>
                            <p className={styles.title}>Предварительная стоимость</p>
                        </div>
                        <span
                            className={[
                                styles.chevron,
                                isOpen ? styles.chevronOpen : "",
                            ]
                                .filter(Boolean)
                                .join(" ")}
                        >
                            <svg width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.1084 9.30843L13.9635 17.4533L5.81862 9.30843" stroke="#0553DB" stroke-width="2.32711" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </span>
                    </div>
                    <div className={styles.costBlock}>
                        <span className={styles.currentCost}>≈ {currentCost} ₽</span>
                        <span className={styles.baseCost}>Начальная стоимость - {baseCost} ₽</span>
                    </div>
                </button>

                <div
                    className={[styles.bodyWrapper, isOpen ? styles.open : ""]
                        .filter(Boolean)
                        .join(" ")}
                >
                    <div className={styles.bodyInner}>
                        <div className={styles.body}>
                            {
                                includedOptions ?
                                    (
                                        <div className={styles.includedOptions}>
                                            <span>Что включено?</span>
                                            {includedOptions.map((optionText, index) => (
                                                <div key={index} className={styles.includedOption}>
                                                    <Check />
                                                    <p>{optionText}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )
                                    : <></>
                            }
                            {
                                selectedOptions ?
                                    (
                                        <div className={styles.selectedOptions}>
                                            <span>Выбранные дополнительные опции</span>
                                            {selectedOptions.map((optionText, index) => (
                                                <div key={index} className={styles.selectedOption}>
                                                    <Check />
                                                    <p>{optionText}</p>
                                                </div>
                                            ))}
                                        </div>
                                    )
                                    : <></>
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CostCalcCard;