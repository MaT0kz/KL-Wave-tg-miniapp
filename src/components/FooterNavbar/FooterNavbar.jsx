import React from "react";
import { NAVBAR_TITLES, navbarItems } from "../../constants/navbaritems";
import styles from "./FooterNavbar.module.css";
import { Link, NavLink } from "react-router";


const FooterNavbar = React.memo(() => {
    return (
        <footer className={styles.wrapper}>
            <nav>
                <ul className={styles.navList}>
                    {navbarItems.map((item) => {
                        return (
                            <li key={item.id} className={styles.navListItem}>
                                <NavLink
                                    className={({ isActive }) =>
                                        `${styles.clickableArea} ${isActive ? styles.clickableAreaActive : ""}`
                                    }
                                    to={item.link}
                                >
                                    <div className={`${styles.contentWrapper}`}>
                                        <div className={styles.iconWrapper}>
                                            <item.icon />
                                        </div>
                                        <p className={styles.title}>
                                            {item.title}
                                        </p>
                                    </div>
                                </NavLink>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </footer>
    );
});

export default FooterNavbar;
