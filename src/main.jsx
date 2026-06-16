import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { FormProvider } from "@components/FormContext/FormContext";
import { CostProvider } from "@pages/cost/CostContext";

// UNCOMMENT IN PROD
//
// import { init, backButton, closingBehavior } from "@tma.js/sdk-react";

// init();

// backButton.mount();

// closingBehavior.mount();
// closingBehavior.disableConfirmation();

createRoot(document.getElementById("root")).render(
        <FormProvider>
            <CostProvider>
                <RouterProvider router={router} />
            </CostProvider>
        </FormProvider>
);
