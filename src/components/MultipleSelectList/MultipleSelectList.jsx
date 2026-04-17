import styles from './MultipleSelectList.module.css'

export const MultipleSelectList = ({ options, listName }) => {
    return (
        <div className={styles.list}>
            {options?.map((optionText, index) => (
                <div
                    key={`${listName}-option-${index}`}
                    className={styles.listOption}
                >
                    <input
                        id={`${listName}-option-${index}`}
                        type="checkbox"
                        name={listName}
                        className={styles.checkboxInput}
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
    'Личный кабинет',
    'Авторизация',
    'Оплата',
    'Интеграция с CRM',
    'Админка',
    'Уведомления',
    'AI-функции'
  ] */