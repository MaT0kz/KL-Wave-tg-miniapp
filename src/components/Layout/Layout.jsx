import styles from "./Layout.module.css";
import { ChatbotsPage } from "@pages/main/ChatbotsPage/ChatbotsPage";
import { MiniAppsPage } from "@pages/main/MiniAppsPage/MiniAppsPage";
import { AutomationPage } from "@pages/main/AutomationPage/AutomationPage";
import FooterNavbar from "@components/FooterNavbar/FooterNavbar";
import { useState } from "react";
import { NAVBAR_TITLES } from "../../constants/navbaritems";
import PageSwitcher from "@components/PageSwitcher/PageSwitcher";

export const Layout = () => {
    const [activeTab, setActiveTab] = useState(NAVBAR_TITLES.DEFAULT);

    return (
        <div className={styles.layout}>
            {/* <header className={styles.header}></header> */}
            <PageSwitcher activePage={activeTab} />
            <FooterNavbar activeTab={activeTab} onClick={setActiveTab} />
        </div>
    );
};
