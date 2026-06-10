import { useState } from "react";
import styles from "./DemoInfoCard.module.css";

const DemoInfoCard = ({
    title,
    tip,
    description,
    chapterInfo,
    defaultOpen = false,
    isOpen: controlledOpen,
    onToggle,
    className = "",
}) => {
    const isControlled = controlledOpen !== undefined;
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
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
                            <p className={styles.title}>{title}</p>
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
                    {
                        isOpen ? (<span className={styles.tip}>{description}</span>)
                            : (<span className={styles.tip}>{tip}</span>)
                    }
                </button>

                <div
                    className={[styles.bodyWrapper, isOpen ? styles.open : ""]
                        .filter(Boolean)
                        .join(" ")}
                >
                    <div className={styles.bodyInner}>
                        <div className={styles.body}>
                            {
                                chapterInfo?.map((info, index) => (
                                    <div key={index} className={styles.chapterCard}>
                                        <div className={styles.chapterTitle}>
                                            <div>{index + 1}</div>
                                            <h3>{info.title}</h3>
                                        </div>
                                        <p>{info.text}</p>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DemoInfoCard;