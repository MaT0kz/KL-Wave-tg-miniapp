import styles from './SelectableCard.module.css'
import { ReactComponent as LockIcon } from '@assets/svg/lock.svg'
import { ReactComponent as InfoIcon } from '@assets/svg/info.svg'

const SelectableCard = ({
  title,
  description,
  isLocked,
  selectType = 'none', // 'single', 'multiple'
  tipText,
  bannerText,
  className,
  isSelected,
  onSelect,
  value
}) => {

  const cardClass = [
    styles.card,
    (isLocked || isSelected) ? styles.selected : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const handleSelect = () => {
    if (isLocked) return

    if (onSelect) {
      onSelect({
        value,
        selectType,
      })
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={cardClass} onClick={handleSelect}>
        {isLocked ? (
          <LockIcon />
        ) : selectType === 'single' ? (
          <input
            name="card"
            type="radio"
            className={styles.radioInput}
            checked={isSelected}
            onChange={handleSelect}
          />
        ) : selectType === 'multiple' ? (
          <input
            type="checkbox"
            className={styles.checkboxInput}
            checked={isSelected}
            onChange={handleSelect}
          />
        ) : null}

        <div className={styles.cardText}>
          <span className={styles.title}>{title}</span>
          <p className={`${styles.description} ${bannerText && isSelected || isLocked ? styles.margin : ''}`}>{description}</p>
        </div>

        {isLocked ? (
          <div className={styles.lockedMessage}>
            <p>Уже включено</p>
          </div>
        ) : bannerText && isSelected ? (
          <div className={styles.banner}>
            <p>+ {bannerText} ₽</p>
          </div>
        ) : null}
      </div>

      {tipText && isSelected && (
        <div className={styles.tip}>
          <InfoIcon />
          <p>Подходящий формат: {tipText}</p>
        </div>
      )}
    </div>
  )
}

export default SelectableCard