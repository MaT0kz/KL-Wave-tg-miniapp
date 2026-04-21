import styles from "./СompanyСontactsPage.module.css";
import ButtonComponent from "@components/ButtonComponent/ButtonComponent";
import SectionTitle from "@components/SectionTitle/SectionTitle";
import ContactField from "@components/ContactField/ContactField";

import { ReactComponent as PhoneIcon } from '@assets/images/contacts/phone-icon.svg'
import { ReactComponent as LetterIcon } from '@assets/images/contacts/letter-icon.svg'
import { ReactComponent as MapPinIcon } from '@assets/images/contacts/map-pin-icon.svg'
import mapImage from '@assets/images/contacts/map.png'

export const СompanyСontactsPage = () => {

  return (
    <div className={styles.container}>
      <SectionTitle title="Наши контакты" className="title" />
      <div className={styles.containerContats}>
        <ContactField placeholder="+7 (XXX) XXX-XX-XX" icon={<PhoneIcon />} title="Телефон" isCopyButton={true} />
        <ContactField placeholder="klwave@gmail.com" icon={<LetterIcon />} title="Почта" isCopyButton={true} />
        <div className={styles.containerContats}>
          <ContactField placeholder="Екатеринбург, пр-кт Ленина, 6а " icon={<MapPinIcon />} title="Адрес" />
          <div className={styles.containerImage}>
            <img
              className={styles.image}
              src={mapImage}
              alt="Изображение карты"
            />
          </div>
        </div>
      </div>
      <ButtonComponent isWidthGriddy={true} isContentCentered={true}>
        Оставить заявку
      </ButtonComponent>
    </div>
  );
}