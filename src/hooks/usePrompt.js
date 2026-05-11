import { useRef, useEffect } from "react";
import { useBlocker } from "react-router-dom";

export const usePrompt = (when, onBlock) => {
    const blocker = useBlocker(when);

    const alreadyHandled = useRef(false);

    useEffect(() => {
        if (blocker.state === "blocked" && !alreadyHandled.current) {
            alreadyHandled.current = true;
            onBlock?.();
        }

        if (blocker.state === "unblocked") {
            alreadyHandled.current = false;
        }
    }, [blocker.state, onBlock]);

    return blocker;
};