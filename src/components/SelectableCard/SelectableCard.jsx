import styles from './SelectableCard.module.css'
import { ReactComponent as LockIcon } from '@assets/svg/lock.svg'
import { ReactComponent as InfoIcon } from '@assets/svg/info.svg'

const SelectableCard = ({
  title,
  description,
  imageUrl,
  isBased,
  isLocked,
  selectType = 'none', // 'single', 'multiple'
  tipText,
  bannerText,
  coefficient,
  className,
  isSelected,
  onSelect,
  value
}) => {

  const cardClass = [
    styles.card,
    (isLocked || isSelected) ? styles.selected : '',
    isBased ? styles.centered : '',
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

        {imageUrl ? (
          <img src={imageUrl} />
        ) : <></>}

        <div className={styles.cardText}>
          <span className={styles.title}>{title}</span>
          <p className={`${styles.description} ${bannerText && isSelected && description != ''
            || isLocked
            || isSelected && coefficient ?
            styles.margin
            : ''}`}
          >{description}</p>
        </div>

        {isLocked ? (
          <div className={styles.lockedMessage}>
            <p>Уже включено</p>
          </div>
        ) : isSelected && coefficient ? (
          <div className={styles.banner}>
            <p>Коэффициент × {coefficient}</p>
          </div>
        ) : bannerText && isSelected ? (
          <div className={styles.banner}>
            <p>+ {bannerText} ₽</p>
          </div>
        ) : isBased && isSelected ? (
          <div className={styles.lockedMessage}>
            <p>Без доплаты</p>
          </div>
        ) : <></>}
      </div>

      {tipText && isSelected && (
        <div className={styles.tip}>
          <InfoIcon />
          <p>Подходящий формат: <span>{tipText}</span></p>
        </div>
      )}
    </div>
  )
}

export default SelectableCard