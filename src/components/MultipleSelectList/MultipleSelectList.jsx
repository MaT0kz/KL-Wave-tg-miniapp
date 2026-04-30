import { useId, useState, useEffect } from "react";
import styles from "./MultipleSelectList.module.css";
import LabelTextArea from "@components/LabelTextArea/LabelTextArea";

export const MultipleSelectList = ({ options, onChange, placeholderText, stepData }) => {
    const listId = useId();
    const [selectedOptions, setSelectedOptions] = useState([]);
    const [textAreaVisible, setTextAreaVisible] = useState(false);
    const [textareaText, setTextareaText] = useState('');

    useEffect(() => {
        setSelectedOptions([]);
        setTextAreaVisible(false);
        setTextareaText('');

        if (stepData && Array.isArray(stepData) && stepData.length > 0) {
            const standardOptions = stepData.filter(item => 
                options?.some(opt => opt === item)
            );
            const customOptions = stepData.filter(item => 
                !options?.some(opt => opt === item)
            );

            const restoredOptions = [...standardOptions];
            if (customOptions.length > 0) {
                restoredOptions.push('Другое');
                setTextAreaVisible(true);
                setTextareaText(customOptions[customOptions.length - 1]);
            }
            
            setSelectedOptions(restoredOptions);
        }
    }, [options, stepData]);

    const handleSelect = (value) => {
        const isOtherSelected = value === 'Другое' || value === 'Дополнительно';

        if (isOtherSelected) {
            if (textAreaVisible) {
                setSelectedOptions(prev => prev.filter(opt => opt !== 'Другое'));
                setTextAreaVisible(false);
                setTextareaText('');
            } else {
                setSelectedOptions(prev => [...prev, 'Другое']);
                setTextAreaVisible(true);
            }
            return;
        }

        setSelectedOptions((prev) => {
            return prev.includes(value)
                ? prev.filter((option) => option !== value)
                : [...prev, value];
        });
    };

    const handleTextareaChange = (text) => {
        setTextareaText(text.trim());
    };

    useEffect(() => {
        const isOtherSelected = selectedOptions.includes('Другое');
        
        if (isOtherSelected && !textareaText) {
            onChange?.([]);
            return;
        }

        const finalOptions = selectedOptions
            .map(opt => opt === 'Другое' ? textareaText : opt)
            .filter(opt => opt !== null && opt !== '');

        onChange?.(finalOptions);
    }, [selectedOptions, textareaText, onChange]);

    const isOtherChecked = selectedOptions.includes('Другое');

    return (
        <div className={styles.list}>
            {options?.map((optionText, index) => (
                <div key={index} className={styles.listOption}>
                    <input
                        id={`${listId}-option-${index}`}
                        type="checkbox"
                        className={styles.checkboxInput}
                        checked={
                            optionText === 'Другое' || optionText === 'Дополнительно'
                                ? isOtherChecked
                                : selectedOptions.includes(optionText)
                        }
                        onChange={() => handleSelect(optionText)}
                    />
                    <label htmlFor={`${listId}-option-${index}`}>
                        {optionText}
                    </label>
                </div>
            ))}
            {textAreaVisible && (
                <LabelTextArea
                    placeholder={placeholderText}
                    value={textareaText}
                    onChange={(e) => handleTextareaChange(e.target.value)}
                    isRequered={false}
                />
            )}
        </div>
    );
};