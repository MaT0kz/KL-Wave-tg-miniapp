import { popup } from "@tma.js/sdk-react";
import { useCallback, useRef, useState } from "react";

const useTelegramPopup = () => {
    const [isOpen, setIsOpen] = useState(false);
    const handlersRef = useRef({});

    const openPopup = useCallback(async ({ title, message, buttons }) => {
        const sdkButtons = buttons.map(({ id, type, text, onClick }) => {
            if (onClick) handlersRef.current[id] = onClick;
            return { id, type, text };
        });

        setIsOpen(true);

        try {
            const clickedId = await popup.show({
                ...(title && { title }),
                message,
                buttons: sdkButtons,
            });

            if (clickedId !== null && handlersRef.current[clickedId]) {
                handlersRef.current[clickedId]();
            }
        } finally {
            handlersRef.current = {};
            setIsOpen(false);
        }
    }, []);

    return { openPopup, isOpen };
};

export { useTelegramPopup };
