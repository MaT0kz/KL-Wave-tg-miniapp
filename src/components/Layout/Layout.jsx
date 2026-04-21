import styles from "./Layout.module.css";
import { UserСontactsPage } from "@pages/UserСontactsPage/UserСontactsPage";
import { СompanyСontactsPage } from "@pages/СompanyСontactsPage/СompanyСontactsPage";
import { ConfirmationApplicationPage } from "@pages/ConfirmationApplicationPage/ConfirmationApplicationPage";

export const Layout = () => {

  return (
    <div className={styles.layout}>
      <header className={styles.header}></header>
      <main className={styles.content}>
        <ConfirmationApplicationPage />
      </main>
      <footer className={styles.footer}></footer>
    </div>
  );
};