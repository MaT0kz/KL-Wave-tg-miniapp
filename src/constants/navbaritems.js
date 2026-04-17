import { ReactComponent as homeIcon } from "@assets/svg/home.svg";
import { ReactComponent as requestIcon } from "@assets/svg/request.svg";
import { ReactComponent as contactsIcon } from "@assets/svg/contacts.svg";

export const NAVBAR_TITLES = {
    DEFAULT: "default",
    REQUEST: "request",
    CONTACTS: "contacts",
};

export const navbarItems = [
    { id: NAVBAR_TITLES.DEFAULT, title: "Главная", icon: homeIcon },
    { id: NAVBAR_TITLES.REQUEST, title: "Заявка", icon: requestIcon },
    { id: NAVBAR_TITLES.CONTACTS, title: "Контакты", icon: contactsIcon },
];
