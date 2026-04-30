import { useId, useState, useEffect } from "react";
import styles from "./SingleSelectList.module.css";
import LabelTextArea from "@components/LabelTextArea/LabelTextArea";

export const SingleSelectList = ({ options, onSelect, placeholderText, stepData }) => {
    const listId = useId();

    const [textAreaVisible, setTextAreaVisible] = useState(false);
    const [selectedOption, setSelectedOption] = useState('');
    const [textareaText, setTextareaText] = useState('');

    const ALL_OPTIONS = options?.filter(
        opt =>
            opt !== 'Все выше перечисленное' &&
            opt !== 'Другое' &&
            opt !== 'Дополнительно'
    );

    useEffect(() => {
        setTextAreaVisible(false);
        setSelectedOption('');
        setTextareaText('');

        if (stepData && typeof stepData === 'string') {
            const optionExists = options?.some(opt => opt === stepData);

            if (optionExists) {
                setSelectedOption(stepData);

                const isOtherSelected =
                    stepData === 'Другое' || stepData === 'Дополнительно';

                setTextAreaVisible(isOtherSelected);

                if (!isOtherSelected) {
                    onSelect?.(stepData);
                }
            } else {
                setSelectedOption('Другое');
                setTextAreaVisible(true);
                setTextareaText(stepData);
                onSelect?.(stepData);
            }
        }

        if (Array.isArray(stepData)) {
            const isAll =
                ALL_OPTIONS &&
                stepData.length === ALL_OPTIONS.length &&
                ALL_OPTIONS.every(opt => stepData.includes(opt));

            if (isAll) {
                setSelectedOption('Все выше перечисленное');
                onSelect?.(ALL_OPTIONS);
            }
        }
    }, [options, stepData]);

    const handleSelect = (optionText) => {
        const isOtherSelected =
            optionText === 'Другое' || optionText === 'Дополнительно';

        const isAllSelected = optionText === 'Все выше перечисленное';

        setSelectedOption(optionText);

        if (isAllSelected) {
            setTextAreaVisible(false);
            setTextareaText('');
            onSelect?.(ALL_OPTIONS);
            return;
        }

        setTextAreaVisible(isOtherSelected);

        if (!isOtherSelected) {
            setTextareaText('');
            onSelect?.(optionText);
        } else {
            onSelect?.(textareaText || '');
        }
    };

    const handleTextareaChange = (text) => {
        const trimmed = text.trim();
        setTextareaText(trimmed);
        onSelect?.(trimmed);
    };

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