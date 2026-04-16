import styles from "./Layout.module.css";
import { ChatbotsPage } from "@pages/main/ChatbotsPage/ChatbotsPage";
import { MiniAppsPage } from "@pages/main/MiniAppsPage/MiniAppsPage";
import { AutomationPage } from "@pages/main/AutomationPage/AutomationPage";

export const Layout = () => {

  return (
    <div className={styles.layout}>
      <header className={styles.header}></header>
      <main className={styles.content}>
        <AutomationPage />
      </main>
      <footer className={styles.footer}></footer>
    </div>
  );
};