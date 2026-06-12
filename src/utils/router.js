export const ROUTER = {
    // pages
    INDEX: {
        path: "/",
        children: {
            CHAT_BOTS: "chat-bots",
            MINI_APPS: "mini-apps",
            AUTOMATION: "automation",
        },
    },
    ABOUT: {
        path: "about-us",
        children: {
            COMPANY: "company",
            PRIVACY_POLICY: "privacy-policy",
            FAQ: "faq",
        }
    },
    CASES: {
        path: "cases",
        ANALYSIS: "analysis-zolotoy",
        LOGISTIC: "logistic-app",
        BIOMETRICS: "biometrics",
        ZOLOTOY_DEMO: "analysis-zolotoy/demo",
        LOGISTIC_DEMO: "logistic/demo",
    },
    COST: {
        path: "cost-calc",
        children: {
            TASK_SELECTION: "tasks",
            TASK_FORM: "form",
            CONTACTS_FORM: "contacts-form",
        }
    },
    REQUEST: {
        path: "request",
        children: {
            REQUEST_FORM: "request-form",
        },
    },
    CONTACTS: {
        path: "contacts",
        children: {
            CONTACTS_FORM: "contacts-form",
        },
    },
    CONFIRMATION: {
        path: "confirmation",
    },
    NOTFOUND: {
        path: "*"
    },
    // getters
    get REQUEST_FORM() {
        return `${this.REQUEST.path}/${this.REQUEST.children.REQUEST_FORM}`;
    },
};