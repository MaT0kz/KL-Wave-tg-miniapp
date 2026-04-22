import { useId, useState, useEffect } from "react";
import styles from "./SingleSelectList.module.css";
import LabelTextArea from "@components/LabelTextArea/LabelTextArea";

export const SingleSelectList = ({ options, onSelect }) => {
    const listId = useId();
    const [textAreaVisible, setTextAreaVisible] = useState(false)
    const [selectedOption, setSelectedOption] = useState('')

    useEffect(() => {
        setTextAreaVisible(false)
        setSelectedOption('')
    }, [options]);

    const handleSelect = (optionText) => {
        setSelectedOption(optionText);
        optionText === 'Другое' ? setTextAreaVisible(true) : setTextAreaVisible(false) 

        onSelect?.(optionText);
    }

    return (
        <div className={styles.list}>
            {options?.map((optionText, index) => (
                <div key={`${listId}-list-${index}`} className={styles.listOption}>
                    <input
                        id={`${listId}-option-${index}`}
                        type="radio"
                        className={styles.radioInput}
                        checked={selectedOption === optionText}
                        onChange={() => handleSelect(optionText)}
                    />
                    <label htmlFor={`${listId}-option-${index}`}>
                        {optionText}
                    </label>
                </div>
            ))}
            {textAreaVisible && <LabelTextArea placeholder="Введите текст здесь..."></LabelTextArea>
            }
        </div>
    );
};
