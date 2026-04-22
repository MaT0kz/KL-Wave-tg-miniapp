import { ReactComponent as homeIcon } from "@assets/svg/home.svg";
import { ReactComponent as requestIcon } from "@assets/svg/request.svg";
import { ReactComponent as contactsIcon } from "@assets/svg/contacts.svg";
import { ROUTER } from "../utils/router";

export const NAVBAR_TITLES = {
    DEFAULT: "default",
    REQUEST: "request",
    CONTACTS: "contacts",
};

export const navbarItems = [
    {
        id: NAVBAR_TITLES.DEFAULT,
        title: "Главная",
        icon: homeIcon,
        link: ROUTER.INDEX.path,
    },
    {
        id: NAVBAR_TITLES.REQUEST,
        title: "Заявка",
        icon: requestIcon,
        link: ROUTER.REQUEST.path,
    },
    {
        id: NAVBAR_TITLES.CONTACTS,
        title: "Контакты",
        icon: contactsIcon,
        link: ROUTER.CONTACTS.path,
    },
];
