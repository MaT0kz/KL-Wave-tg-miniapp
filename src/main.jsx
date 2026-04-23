import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { BrowserRouter } from "react-router-dom";

// UNCOMMENT IN PROD
//
// import { init, backButton, closingBehavior } from "@tma.js/sdk-react";

// init();

// backButton.mount();

// closingBehavior.mount();
// closingBehavior.disableConfirmation();

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </StrictMode>,
);
