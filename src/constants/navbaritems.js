import { ReactComponent as homeIcon } from "@assets/svg/home.svg";
import { ReactComponent as caseIcon } from "@assets/svg/cases.svg";
import { ReactComponent as calculateIcon } from "@assets/svg/calculate.svg";
import { ReactComponent as contactsIcon } from "@assets/svg/contacts.svg";
import { ROUTER } from "../utils/router";

export const NAVBAR_TITLES = {
    DEFAULT: "default",
    CALCULATE: "calculate",
    CASES: "cases",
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
        id: NAVBAR_TITLES.CASES,
        title: "Кейсы",
        icon: caseIcon,
        link: ROUTER.CASES.path,
    },
    {
        id: NAVBAR_TITLES.CALCULATE,
        title: "Расчет",
        icon: calculateIcon,
        link: ROUTER.REQUEST.path,
    },
    {
        id: NAVBAR_TITLES.CONTACTS,
        title: "Контакты",
        icon: contactsIcon,
        link: ROUTER.CONTACTS.path,
    },
];
