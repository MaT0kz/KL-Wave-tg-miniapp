import React from "react";
import { NAVBAR_TITLES, navbarItems } from "../../constants/navbaritems";
import styles from "./FooterNavbar.module.css";

const FooterNavbar = React.memo(
    ({ activeTab = NAVBAR_TITLES.DEFAULT, onClick }) => {
        return (
            <footer className={styles.wrapper}>
                <nav>
                    <ul className={styles.navList}>
                        {navbarItems.map((item) => {
                            const clickHandler = () => {
                                onClick(item.id);
                            };
                            return (
                                <li
                                    key={item.id}
                                    className={styles.navListItem}
                                >
                                    <button
                                        className={styles.clickableArea}
                                        onClick={clickHandler}
                                    >
                                        <div
                                            className={`${styles.contentWrapper} ${activeTab === item.id ? styles.active : ""}`}
                                        >
                                            <div className={styles.iconWrapper}>
                                                <item.icon />
                                            </div>
                                            <p className={styles.title}>
                                                {item.title}
                                            </p>
                                        </div>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </footer>
        );
    },
);

export default FooterNavbar;
