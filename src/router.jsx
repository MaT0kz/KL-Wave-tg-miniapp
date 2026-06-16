import {
    createBrowserRouter,
} from "react-router-dom";

import AppLayout from "@components/AppLayout/AppLayout";

import MainPage from "@pages/MainPage/MainPage";
import NotFoundPage from "@pages/NotFoundPage/NotFoundPage";
import CompanyContactsPage from "@pages/CompanyContactsPage/CompanyContactsPage";

import { ROUTER } from "./utils/router";

import MainPageLayout from "@pages/MainPage/MainPageLayout";

import RequestPage from "@pages/RequestPage/RequestPage";
import RequestPageForm from "@pages/RequestPageForm/RequestPageForm";
import RequestPageLayout from "@pages/RequestPage/RequestPageLayout";

import ContactsPageLayout from "@pages/ContactsPage/ContactsPageLayout";
import ContactsPageForm from "@pages/ContactsPageForm/ContactsPageForm";

import ConfirmationPageLayout from "@pages/ConfirmationApplicationPage/ConfirmationPageLayout";
import ConfirmationApplicationPage from "@pages/ConfirmationApplicationPage/ConfirmationApplicationPage";

import CasesPageLayout from "@pages/CasesPage/CasesPageLayout";
import CasesPage from "@pages/CasesPage/CasesPage";
import ZolotoyCasePage from "@pages/cases/ZolotoyCasePage/ZolotoyCasePage";
import LogisticCasePage from "@pages/cases/LogisticCasePage/LogisticCasePage";
import BiometricsCasePage from "@pages/cases/BiometricsCasePage/BiometricsCasePage";
import AboutUsPageLayout from "@pages/AboutUsPage/AboutUsPageLayout";
import AboutCompanyPage from "@pages/about/AboutCompanyPage/AboutCompanyPage";
import PrivacyPolicyPage from "@pages/about/PrivacyPolicyPage/PrivacyPolicyPage";
import FAQPage from "@pages/about/FAQPage/FAQPage";

import ZolotoyDemo from "@pages/demo/ZolotoyDemo/ZolotoyDemo";
import LogisticDemo from "@pages/demo/LogisticDemo/LogisticDemo";

import CostPageLayout from "@pages/cost/CostPageLayout";
import CostPreviewPage from "@pages/cost/CostPreviewPage/CostPreviewPage";
import CostTasksPage from "@pages/cost/CostTasksPage/CostTasksPage";
import CostPageForm from "@pages/cost/CostPageForm/CostPageForm";
import CostContactForm from "@pages/cost/CostContactForm/CostContactForm";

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
                ],
            },

            {
                path: ROUTER.CASES.path,
                element: <CasesPageLayout />,
                children: [
                    {
                        index: true,
                        element: <CasesPage />,
                    },
                    {
                        path: ROUTER.CASES.ANALYSIS,
                        element: <ZolotoyCasePage />,
                    },
                    {
                        path: ROUTER.CASES.ZOLOTOY_DEMO,
                        element: <ZolotoyDemo />,
                    },
                    {
                        path: ROUTER.CASES.LOGISTIC,
                        element: <LogisticCasePage />,
                    },
                    {
                        path: ROUTER.CASES.LOGISTIC_DEMO,
                        element: <LogisticDemo />,
                    },
                    {
                        path: ROUTER.CASES.BIOMETRICS,
                        element: <BiometricsCasePage />,
                    },
                ],
            },

            {
                path: ROUTER.COST.path,
                element: <CostPageLayout />,
                children: [
                    {
                        index: true,
                        element: <CostPreviewPage />,
                    },
                    {
                        path: ROUTER.COST.children.TASK_SELECTION,
                        element: <CostTasksPage />,
                    },
                    {
                        path: ROUTER.COST.children.TASK_FORM,
                        element: <CostPageForm />,
                    },
                    {
                        path: ROUTER.COST.children.CONTACTS_FORM,
                        element: <CostContactForm />,
                    }
                ]
            },

            {
                path: ROUTER.ABOUT.path,
                element: <AboutUsPageLayout />,

                children: [
                    {
                        path: ROUTER.ABOUT.children.COMPANY,
                        element: <AboutCompanyPage />,
                    },
                    {
                        path: ROUTER.ABOUT.children.PRIVACY_POLICY,
                        element: <PrivacyPolicyPage />,
                    },
                    {
                        path: ROUTER.ABOUT.children.FAQ,
                        element: <FAQPage />,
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