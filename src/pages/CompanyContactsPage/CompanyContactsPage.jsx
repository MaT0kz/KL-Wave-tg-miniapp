import styles from "./CompanyContactsPage.module.css";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import SectionTitle from "@components/SectionTitle/SectionTitle";
import ContactField from "@components/ContactField/ContactField";

import { ReactComponent as PhoneIcon } from "@assets/images/contacts/phone-icon.svg";
import { ReactComponent as LetterIcon } from "@assets/images/contacts/letter-icon.svg";
import { ReactComponent as MapPinIcon } from "@assets/images/contacts/map-pin-icon.svg";
import mapImage from "@assets/images/contacts/map.png";
import LabelInput from "@components/LabelInput/LabelInput";
import { useNavigate } from "react-router";
import { ROUTER } from "../../utils/router";

const CompanyContactsPage = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(ROUTER.CONTACTS.children.CONTACTS_FORM);
    };

    return (
        <div className={styles.container}>
            <SectionTitle title="Наши контакты" className="title" />
            <div className={styles.containerContats}>
                <LabelInput
                    title="Телефон"
                    icon={<PhoneIcon />}
                    placeholder="+7 (XXX) XXX-XX-XX"
                    inputType="tel"
                    isCopyButton={true}
                    readOnly={true}
                    valueCopy="+7 (XXX) XXX-XX-XX"
                />
                <LabelInput
                    title="Почта"
                    icon={<LetterIcon />}
                    placeholder="klwave@gmail.com"
                    inputType="email"
                    isCopyButton={true}
                    readOnly={true}
                    valueCopy="klwave@gmail.com"
                />
                <div className={styles.containerContats}>
                    <LabelInput
                        title="Адрес"
                        icon={<MapPinIcon />}
                        placeholder="Екатеринбург, пр-кт Ленина, 6а "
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
                Оставить заявку
            </ButtonComponent>
        </div>
    );
};

export default CompanyContactsPage;
