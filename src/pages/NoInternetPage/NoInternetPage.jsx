import styles from './NoInternetPage.module.css'
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import noInternetImage from "@assets/images/contacts/no-internet.png?inline";
import { useState, useEffect } from "react";

const NoInternetPage = ({ children }) => {
    const [isOnline, setOnline] = useState(true);

    useEffect(() => {
        setOnline(navigator.onLine);

        const handleOnline  = () => setOnline(true);
        const handleOffline = () => setOnline(false);

        window.addEventListener("online", handleOnline);
        window.addEventListener("offline", handleOffline);

        return () => {
            window.removeEventListener("online", handleOnline);
            window.removeEventListener("offline", handleOffline);
        };
    }, []);

    const handleRefresh = () => {
        if (isOnline) {
            window.location.reload();
        }
    };

    if(isOnline){
        return(
            children
        )
    } else {
        return(
            <div className={styles.noInternetPage}>
                <div className={styles.messageContainer}>
                    <h1 className={styles.errorMessage}>НЕТ ПОДКЛЮЧЕНИЯ</h1>
                    <p className={styles.textMessage}>
                        Проверьте интернет-соединение
                    </p>
                </div>
                <img
                    className={styles.imageError}
                    src={noInternetImage}
                    alt="Изображение ошибки"
                />
                <ButtonComponent
                    isWidthGriddy={true}
                    isContentCentered={true}
                    isSecondStyleUsed={true}
                    onClick={handleRefresh}
                >
                    Обновить страницу
                </ButtonComponent>

            </div>
        )
    }
}

export default NoInternetPage