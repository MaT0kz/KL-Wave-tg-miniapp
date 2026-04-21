import { useId } from "react";
import styles from "./MultipleSelectList.module.css";

export const MultipleSelectList = ({ options, listName = "list" }) => {
    const listId = useId();

    return (
        <div className={styles.list}>
            {options?.map((optionText, index) => (
                <div key={index} className={styles.listOption}>
                    <input
                        id={`${listId}-option-${index}`}
                        type="checkbox"
                        name={listName}
                        className={styles.checkboxInput}
                    />
                    <label htmlFor={`${listId}-option-${index}`}>
                        {optionText}
                    </label>
                </div>
            ))}
        </div>
    );
};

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
