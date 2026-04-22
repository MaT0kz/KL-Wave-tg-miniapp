import { useId, useState, useEffect } from "react";
import styles from "./MultipleSelectList.module.css";

export const MultipleSelectList = ({ options, onChange }) => {
    const listId = useId();
    const [selectedOptions, setSelectedOptions] = useState([])

    const handleSelect = (value) => {
        setSelectedOptions((options) => {
            const selected = options.includes(value)
                ? options.filter((option) => option !== value)
                : [...options, value]

            return selected;
        })
    }

    useEffect(() => {
        onChange?.(selectedOptions);
    }, [selectedOptions, onChange]);

    return (
        <div className={styles.list}>
            {options?.map((optionText, index) => (
                <div key={index} className={styles.listOption}>
                    <input
                        id={`${listId}-option-${index}`}
                        type="checkbox"
                        className={styles.checkboxInput}
                        checked={selectedOptions.includes(optionText)}
                        onChange={() => handleSelect(optionText)}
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
