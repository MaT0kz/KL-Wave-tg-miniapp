import AppLayout from "@components/AppLayout/AppLayout";
import MainPage from "@pages/MainPage/MainPage";
import CompanyContactsPage from "@pages/CompanyContactsPage/CompanyContactsPage";
import { ROUTER } from "./utils/router";
import { ChatbotsPage } from "@pages/main/ChatbotsPage/ChatbotsPage";
import { MiniAppsPage } from "@pages/main/MiniAppsPage/MiniAppsPage";
import { AutomationPage } from "@pages/main/AutomationPage/AutomationPage";
import MainPageLayout from "@pages/MainPage/MainPageLayout";
import { Route, Routes, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import RequestPage from "@pages/RequestPage/RequestPage";
import RequestPageForm from "@pages/RequestPageForm/RequestPageForm";
import RequestPageLayout from "@pages/RequestPage/RequestPageLayout";
import ContactsPageLayout from "@pages/ContactsPage/ContactsPageLayout";
import ContactsPageForm from "@pages/ContactsPageForm/ContactsPageForm";
import ConfirmationPageLayout from "@pages/ConfirmationApplicationPage/ConfirmationPageLayout";
import ConfirmationApplicationPage from "@pages/ConfirmationApplicationPage/ConfirmationApplicationPage";
import { FormProvider } from "@components/FormContext/FormContext";

function App() {
    const navigate = useNavigate();

    useEffect(() => {
        navigate(ROUTER.INDEX.path);
    }, []);

    return (
        <FormProvider>
            <Routes>
                <Route element={<AppLayout />}>
                    <Route path={ROUTER.INDEX.path} element={<MainPageLayout />}>
                        <Route index element={<MainPage />} />
                        <Route
                            path={ROUTER.INDEX.children.CHAT_BOTS}
                            element={<ChatbotsPage />}
                        />
                        <Route
                            path={ROUTER.INDEX.children.MINI_APPS}
                            element={<MiniAppsPage />}
                        />
                        <Route
                            path={ROUTER.INDEX.children.AUTOMATION}
                            element={<AutomationPage />}
                        />
                    </Route>

                    <Route
                        path={ROUTER.REQUEST.path}
                        element={<RequestPageLayout />}
                    >
                        <Route index element={<RequestPage />} />
                        <Route
                            path={ROUTER.REQUEST.children.REQUEST_FORM}
                            element={<RequestPageForm />}
                        />
                    </Route>

                    <Route
                        path={ROUTER.CONTACTS.path}
                        element={<ContactsPageLayout />}
                    >
                        <Route index element={<CompanyContactsPage />} />
                        <Route
                            path={ROUTER.CONTACTS.children.CONTACTS_FORM}
                            element={<ContactsPageForm />}
                        />
                    </Route>

                    <Route
                        path={ROUTER.CONFIRMATION.path}
                        element={<ConfirmationPageLayout />}
                    >
                        <Route index element={<ConfirmationApplicationPage />} />
                    </Route>
                </Route>
            </Routes>
        </FormProvider>
    );
}

export default App;
