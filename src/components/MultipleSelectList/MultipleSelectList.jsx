import { useId, useState, useEffect } from "react";
import styles from "./MultipleSelectList.module.css";
import LabelTextArea from "@components/LabelTextArea/LabelTextArea";

export const MultipleSelectList = ({ options, onChange, placeholderText }) => {
    const listId = useId();
    const [selectedOptions, setSelectedOptions] = useState([])
    const [textAreaVisible, setTextAreaVisible] = useState(false)
    const [textareaText, setTextareaText] = useState('')

    const handleSelect = (value) => {

        const isOtherSelected = value === 'Другое' || value === 'Дополнительно'

        if (isOtherSelected) {
            if (textAreaVisible) {
                setSelectedOptions(selectedOptions.filter((option) => option !== textareaText))
                setTextAreaVisible(false)

            } else { setTextAreaVisible(true) }

            setTextareaText('')
            return
        }

        setSelectedOptions((selectedOptions) => {
            return selectedOptions.includes(value)
                ? selectedOptions.filter((option) => option !== value)
                : [...selectedOptions, value]
        })
    }

    const handleTextareaChange = (text) => { 
        setTextareaText(text.trim())
    }

    const hangleTextareaBlur = () => {
        if (textareaText) {
            setSelectedOptions([...selectedOptions, textareaText])
        }
    }

    useEffect(() => {
        onChange?.(selectedOptions)
    }, [selectedOptions, onChange])

    return (
        <div className={styles.list}>
            {options?.map((optionText, index) => (
                <div key={index} className={styles.listOption}>
                    <input
                        id={`${listId}-option-${index}`}
                        type="checkbox"
                        className={styles.checkboxInput}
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
                    placeholder={placeholderText}
                    value={textareaText}
                    onChange={(e) => handleTextareaChange(e.target.value)}
                    onBlur={hangleTextareaBlur}
                    isRequered={false}
                ></LabelTextArea>
            }
        </div>
    );
};
