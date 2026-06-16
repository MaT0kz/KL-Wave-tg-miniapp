import styles from "./CompanyContactsPage.module.css";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";

import { ReactComponent as PhoneIcon } from "@assets/images/contacts/phone-icon.svg";
import { ReactComponent as LetterIcon } from "@assets/images/contacts/letter-icon.svg";
import { ReactComponent as MapPinIcon } from "@assets/images/contacts/map-pin-icon.svg";
import ArrowRightSvg from "@assets/SvgComponents/ArrowRightSvg";

import mapImage from "@assets/images/contacts/map.png";
import LabelInput from "@components/LabelInput/LabelInput";
import { Link, useNavigate } from "react-router";
import { ROUTER } from "../../utils/router";

const CompanyContactsPage = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(ROUTER.CONTACTS.children.CONTACTS_FORM);
    };

    return (
        <div className={styles.container}>
            <div className={styles.containerTitle}>
                <Link to={`/${ROUTER.ABOUT.path}/${ROUTER.ABOUT.children.COMPANY}`}>
                    <div className={styles.arrowLink}>
                        <h2>Информация о компании</h2>
                        <ArrowRightSvg />
                    </div>
                </Link>
                <Link to={`/${ROUTER.ABOUT.path}/${ROUTER.ABOUT.children.FAQ}`}>
                    <div className={styles.arrowLink}>
                        <h2>Вопросы и ответы</h2>
                        <ArrowRightSvg />
                    </div>
                </Link>
            </div>
            <div className={styles.containerContacts}>
                <LabelInput
                    title="Телефон"
                    icon={<PhoneIcon />}
                    placeholder="+7 901 201-08-89"
                    inputType="tel"
                    isCopyButton={true}
                    readOnly={true}
                    valueCopy="+7 901 201-08-89"
                />
                <LabelInput
                    title="Почта"
                    icon={<LetterIcon />}
                    placeholder="george.lapp.java@mail.ru"
                    inputType="email"
                    isCopyButton={true}
                    readOnly={true}
                    valueCopy="george.lapp.java@mail.ru"
                />
                <div className={`${styles.containerContacts} ${styles.location}`}>
                    <LabelInput
                        title="Адрес"
                        icon={<MapPinIcon />}
                        placeholder="г Екатеринбург, ул Машинистов, 3"
                        readOnly={true}
                    />
                    <div className={styles.containerImage}>
                        <img
                            className={styles.image}
                            src={mapImage}
                            alt="Изображение карты"
                        />
                    </div>
                </div>
            </div>
            <ButtonComponent
                isWidthGriddy={true}
                isContentCentered={true}
                isSecondStyleUsed={true}
                onClick={handleClick}
            >
                Оставить заявку на аудит
            </ButtonComponent>
        </div>
    );
};

export default CompanyContactsPage;
