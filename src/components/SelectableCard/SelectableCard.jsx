import styles from './SelectableCard.module.css'
import { ReactComponent as LockIcon } from '@assets/svg/lock.svg'
import { ReactComponent as InfoIcon } from '@assets/svg/info.svg'
import { useState } from 'react'

const SelectableCard = ({
    title,
    description,
    isLocked,
    selectType = 'none' || 'single' || 'multiple',
    tipText,
    bannerText,
    className,
    onSelect
}) => {

    const [isSelected, setIsSelected] = useState(false)

    const cardClass = [
        styles.card,
        isLocked || isSelected ? styles.selected : '',
        className,
    ]
        .filter(Boolean)
        .join(" ");

    const handleSelect = () => {
        setIsSelected(isSelected ? false : true)
    }

    return (
        <div
            className={styles.wrapper}
            onClick={handleSelect}>
            <div className={`${cardClass}`}>
                {
                    isLocked ?
                        <LockIcon />
                        : selectType === 'single' ?
                            <input
                                type="radio"
                                className={styles.radioInput}
                                checked={isSelected}
                                onChange={() => onSelect(optionText)}
                            />
                            : selectType === 'multiple' ?
                                <input
                                    type="checkbox"
                                    className={styles.checkboxInput}
                                    checked={isSelected}
                                    onChange={() => onSelect(optionText)}
                                />
                                : <></>
                }
                <div className={styles.cardText}>
                    <span className={styles.title}>{title}</span>
                    <p className={styles.description}>{description}</p>
                </div>
                {
                    isLocked ?
                        <div className={styles.lockedMessage}>
                            <p>Уже включено</p>
                        </div>
                        :
                        bannerText && <div className={styles.banner}>
                            <p>{bannerText}</p>
                        </div>
                }
            </div>
            {
                tipText ?
                    <div className={styles.tip}>
                        <InfoIcon />
                        <p>Подходящий формат: {tipText}</p>
                    </div>
                    :
                    <></>
            }
        </div>
    )
}

export default SelectableCard