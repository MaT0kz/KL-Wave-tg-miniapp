import { useId, useState, useEffect } from "react";
import styles from "./SingleSelectList.module.css";
import LabelTextArea from "@components/LabelTextArea/LabelTextArea";

export const SingleSelectList = ({ options, onSelect }) => {
    const listId = useId();
    const [textAreaVisible, setTextAreaVisible] = useState(false)
    const [selectedOption, setSelectedOption] = useState('')
    const [textareaText, setTextareaText] = useState('')

    useEffect(() => {
        setTextAreaVisible(false)
        setSelectedOption('')
    }, [options]);

    const handleSelect = (optionText) => {
        const isOtherSelected = optionText === 'Другое'

        setSelectedOption(optionText);
        setTextAreaVisible(isOtherSelected);

        if (!isOtherSelected) {
            setTextareaText('')
            onSelect?.(optionText)
        }
    };

    const handleTextareaChange = (text) => {
        setTextareaText(text);
        onSelect?.(text);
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
            {textAreaVisible
                &&
                <LabelTextArea
                    placeholder="Введите текст здесь..."
                    value={textareaText}
                    onChange={(e) => handleTextareaChange(e.target.value)}
                    isRequered={true}
                ></LabelTextArea>
            }
        </div>
    );
};
