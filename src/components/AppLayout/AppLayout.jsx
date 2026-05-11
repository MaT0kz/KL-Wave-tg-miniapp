import styles from "./AppLayout.module.css";
import FooterNavbar from "@components/FooterNavbar/FooterNavbar";
import { Outlet } from "react-router";
import NoInternetPage from "@pages/NoInternetPage/NoInternetPage";
// UNCOMMENT IN PROD
// import { useTelegramBackButton } from "../../hooks/useTelegramBackButton";

const AppLayout = () => {
    // useTelegramBackButton();

    return (
        <div className={styles.layout}>
            <main className={styles.content}>
                <NoInternetPage>
                    <Outlet />
                </NoInternetPage>
            </main>
            <FooterNavbar />
        </div>
    );
};

export default AppLayout;
