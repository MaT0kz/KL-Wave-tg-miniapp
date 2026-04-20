import { ROUTER } from "@constants/router";
import { backButton } from "@tma.js/sdk-react";
import { useCallback, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router";

const useTelegramBackButton = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const pathSegments = useMemo(() => {
        return location.pathname.split("/").filter(Boolean);
    }, [location.pathname]);

    const handleBack = useCallback(() => {
        if (pathSegments.length && pathSegments[-1] === ROUTER.INDEX.path) {
            console.log("Already at root, cannot go back");
            return;
        }

        if (pathSegments.length > 1) {
            navigate(-1);
        } else {
            navigate(ROUTER.INDEX.path);
        }

        console.log("Back click, navigating to:", pathSegments[-2]);
        console.log("Segments", pathSegments);
    }, [navigate, pathSegments]);

    useEffect(() => {
        if (pathSegments.length > 1) {
            backButton.show();
            backButton.onClick(handleBack);
        } else {
            backButton.hide();
        }

        console.log(pathSegments);

        return () => {
            backButton.hide();
            backButton.offClick(handleBack);
        };
    }, [location.pathname, pathSegments, handleBack]);
};

export { useTelegramBackButton };
