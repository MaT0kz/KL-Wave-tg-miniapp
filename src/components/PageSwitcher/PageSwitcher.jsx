import RequestPage from "@pages/RequestPage/RequestPage";
import { NAVBAR_TITLES } from "../../constants/navbaritems";
import CompanyContactsPage from "@pages/CompanyContactsPage/CompanyContactsPage";
import MainPage from "@pages/MainPage/MainPage";

const PageSwitcher = ({ activePage = NAVBAR_TITLES.DEFAULT }) => {
    switch (activePage) {
        case NAVBAR_TITLES.REQUEST:
            return <RequestPage />;
        case NAVBAR_TITLES.CONTACTS:
            return <CompanyContactsPage />;
        default:
            return <MainPage />;
    }
};

export default PageSwitcher;
