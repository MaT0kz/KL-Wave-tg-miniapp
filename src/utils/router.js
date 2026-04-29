export const ROUTER = {
    // pages
    INDEX: {
        path: "main",
        children: {
            CHAT_BOTS: "chat-bots",
            MINI_APPS: "mini-apps",
            AUTOMATION: "automation",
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
    // getters
    get REQUEST_FORM() {
        return `${this.REQUEST.path}/${this.REQUEST.children.REQUEST_FORM}`;
    },
};
