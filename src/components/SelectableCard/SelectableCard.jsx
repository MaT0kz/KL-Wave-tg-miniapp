import styles from './SelectableCard.module.css'
import { ReactComponent as LockIcon } from '@assets/svg/lock.svg'
import { ReactComponent as InfoIcon } from '@assets/svg/info.svg'
import Counter from '@components/Counter/Counter'
import { useCostContext } from '@pages/cost/CostContext'

const SelectableCard = ({
  title,
  description,
  imageUrl,
  isBased,
  isLocked,
  isCounter,
  selectType = 'none', // 'single', 'multiple'
  tipText,
  tipValue,
  bannerText,
  coefficient,
  className,
  isSelected,
  onSelect,
  value
}) => {


  const { costState, dispatch } = useCostContext();
  const taskIndex = costState.selectedTask;

  const taskState = taskIndex != null ? costState.tasksStates[taskIndex] : undefined;

  const handleIncrease = () => {
    dispatch({
      type: "CHANGE_QUANTITY",
      taskIndex,
      delta: +1,
    });
  };

  const handleDecrease = () => {
    dispatch({
      type: "CHANGE_QUANTITY",
      taskIndex,
      delta: -1,
    });
  };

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
          {
            isCounter ?
              (<Counter
                isActive={isSelected}
                value={taskState?.quantity ?? 1}
                onMinusClick={handleDecrease}
                onPlusClick={handleIncrease}
              ></Counter>)
              : <></>
          }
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
            <p>{bannerText}</p>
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
          <p>{tipText} <span>{tipValue}</span></p>
        </div>
      )}
    </div>
  )
}

export default SelectableCard