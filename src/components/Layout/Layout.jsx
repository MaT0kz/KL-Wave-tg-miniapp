import styles from "./Layout.module.css";
import FooterNavbar from "@components/FooterNavbar/FooterNavbar";
import { useState } from "react";
import { NAVBAR_TITLES } from "../../constants/navbaritems";
import PageSwitcher from "@components/PageSwitcher/PageSwitcher";

export const Layout = () => {
    const [activeTab, setActiveTab] = useState(NAVBAR_TITLES.DEFAULT);

    return (
        <div className={styles.layout}>
            <main className={styles.content}>
                <PageSwitcher activePage={activeTab} />
            </main>
            <FooterNavbar activeTab={activeTab} onClick={setActiveTab} />
        </div>
    );
};
