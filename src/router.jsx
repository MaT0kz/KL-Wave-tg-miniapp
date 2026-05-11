import {
    createBrowserRouter,
} from "react-router-dom";

import AppLayout from "@components/AppLayout/AppLayout";

import MainPage from "@pages/MainPage/MainPage";
import NotFoundPage from "@pages/NotFoundPage/NotFoundPage";
import CompanyContactsPage from "@pages/CompanyContactsPage/CompanyContactsPage";

import { ROUTER } from "./utils/router";

import { ChatbotsPage } from "@pages/main/ChatbotsPage/ChatbotsPage";
import { MiniAppsPage } from "@pages/main/MiniAppsPage/MiniAppsPage";
import { AutomationPage } from "@pages/main/AutomationPage/AutomationPage";

import MainPageLayout from "@pages/MainPage/MainPageLayout";

import RequestPage from "@pages/RequestPage/RequestPage";
import RequestPageForm from "@pages/RequestPageForm/RequestPageForm";
import RequestPageLayout from "@pages/RequestPage/RequestPageLayout";

import ContactsPageLayout from "@pages/ContactsPage/ContactsPageLayout";
import ContactsPageForm from "@pages/ContactsPageForm/ContactsPageForm";

import ConfirmationPageLayout from "@pages/ConfirmationApplicationPage/ConfirmationPageLayout";
import ConfirmationApplicationPage from "@pages/ConfirmationApplicationPage/ConfirmationApplicationPage";

export const router = createBrowserRouter([
    {
        element: <AppLayout />,

        children: [
            {
                path: ROUTER.INDEX.path,
                element: <MainPageLayout />,

                children: [
                    {
                        index: true,
                        element: <MainPage />,
                    },
                    {
                        path: ROUTER.INDEX.children.CHAT_BOTS,
                        element: <ChatbotsPage />,
                    },
                    {
                        path: ROUTER.INDEX.children.MINI_APPS,
                        element: <MiniAppsPage />,
                    },
                    {
                        path: ROUTER.INDEX.children.AUTOMATION,
                        element: <AutomationPage />,
                    },
                ],
            },

            {
                path: ROUTER.REQUEST.path,
                element: <RequestPageLayout />,

                children: [
                    {
                        index: true,
                        element: <RequestPage />,
                    },
                    {
                        path: ROUTER.REQUEST.children.REQUEST_FORM,
                        element: <RequestPageForm />,
                    },
                ],
            },

            {
                path: ROUTER.CONTACTS.path,
                element: <ContactsPageLayout />,

                children: [
                    {
                        index: true,
                        element: <CompanyContactsPage />,
                    },
                    {
                        path: ROUTER.CONTACTS.children.CONTACTS_FORM,
                        element: <ContactsPageForm />,
                    },
                ],
            },

            {
                path: ROUTER.CONFIRMATION.path,
                element: <ConfirmationPageLayout />,

                children: [
                    {
                        index: true,
                        element: <ConfirmationApplicationPage />,
                    },
                ],
            },

            {
                path: "*",
                element: <NotFoundPage />,
            },
        ],
    },
]);