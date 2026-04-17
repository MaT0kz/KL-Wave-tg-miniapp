import styles from './SingleSelectList.module.css'

export const SingleSelectList = ({ options, listName }) => {
    return (
        <div className={styles.list}>
            {options?.map((optionText, index) => (
                <div
                    key={`${listName}-option-${index}`}
                    className={styles.listOption}
                >
                    <input
                        id={`${listName}-option-${index}`}
                        type="radio"
                        name={listName}
                        className={styles.radioInput}
                    />
                    <label htmlFor={`${listName}-option-${index}`}>
                        {optionText}
                    </label>
                </div>
            ))}
        </div>
    )
}

/*
const optionsList = [
    'Срочно (до месяца)',
    'Средне (1-3 месяца)',
    'Не спешим (до года)',
    'Другое',
  ]
<SingleSelectList options={optionsList} listName='time'></SingleSelectList>
*/ 