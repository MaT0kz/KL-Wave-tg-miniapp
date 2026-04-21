import styles from "./AppLayout.module.css";
import FooterNavbar from "@components/FooterNavbar/FooterNavbar";
import { Outlet } from "react-router";
// UNCOMMENT IN PROD
// import { useTelegramBackButton } from "../../hooks/useTelegramBackButton";

const AppLayout = () => {
    // useTelegramBackButton();

    return (
        <div className="container">
            <div className={styles.layout}>
                <main className={styles.content}>
                    <Outlet />
                </main>
                <FooterNavbar />
            </div>
        </div>
    );
};

export default AppLayout;
