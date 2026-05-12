import styles from "./AppLayout.module.css";
import FooterNavbar from "@components/FooterNavbar/FooterNavbar";
import { Outlet } from "react-router";
import NoInternetPage from "@pages/NoInternetPage/NoInternetPage";
import notifyStyles from "@constants/notifyToastStyles";
import { Toaster } from 'react-hot-toast';
// UNCOMMENT IN PROD
// import { useTelegramBackButton } from "../../hooks/useTelegramBackButton";

const AppLayout = () => {
    // useTelegramBackButton();

    return (
        <div className={styles.layout}>
            <Toaster toastOptions={notifyStyles}/>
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
