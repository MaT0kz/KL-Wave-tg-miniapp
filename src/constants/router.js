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
        children: {},
    },
    CONTACTS: {
        path: "contacts",
        children: {},
    },
    // getters
    get CHAT_BOTS() {
        return `${this.INDEX.path}/${this.INDEX.children.CHAT_BOTS}`;
    },
    get MINI_APPS() {
        return `${this.INDEX.path}/${this.INDEX.children.MINI_APPS}`;
    },
    get AUTOMATION() {
        return `${this.INDEX.path}/${this.INDEX.children.AUTOMATION}`;
    },
};
