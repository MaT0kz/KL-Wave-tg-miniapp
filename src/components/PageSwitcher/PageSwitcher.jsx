import RequestPage from "@pages/RequestPage/RequestPage";
import { NAVBAR_TITLES } from "../../constants/navbaritems";
import ContactsPage from "@pages/ContactsPage/ContactsPage";
import MainPage from "@pages/MainPage/MainPage";
import { AutomationPage } from "@pages/main/AutomationPage/AutomationPage";
import SectionTitle from "@components/SectionTitle/SectionTitle";

const PageSwitcher = ({ activePage = NAVBAR_TITLES.DEFAULT }) => {
    switch (activePage) {
        case NAVBAR_TITLES.REQUEST:
            return <RequestPage />;
        case NAVBAR_TITLES.CONTACTS:
            return <ContactsPage />;
        default:
            // return <MainPage />;
            return <AutomationPage />;
    }
};

export default PageSwitcher;
