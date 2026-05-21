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
    CASES: {
        path: "cases",
        children: {
            ANALYSIS: "analysis-zolotoy",
            LOGISTIC: "logistic-app",
            BIOMETRICS: "biometrics",
        },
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