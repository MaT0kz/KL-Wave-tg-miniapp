const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");

/** `backend/.env` рядом с этим файлом — не зависит от каталога, из которого запустили `node`. */
const backendEnvPath = path.join(__dirname, "..", "..", ".env");
const cwdEnvPath = path.resolve(process.cwd(), ".env");

if (fs.existsSync(backendEnvPath)) {
  dotenv.config({ path: backendEnvPath });
} else {
  dotenv.config({ path: cwdEnvPath });
}

const DEFAULT_TELEGRAM_ORIGINS = [
  "https://web.telegram.org",
  "https://webk.telegram.org",
  "https://webz.telegram.org",
];

function parseOrigins(value) {
  if (!value) {
    return DEFAULT_TELEGRAM_ORIGINS;
  }

  return value
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

module.exports = {
  port: Number(process.env.PORT || 3000),
  nodeEnv: process.env.NODE_ENV || "development",
  databaseUrl:
    process.env.DATABASE_URL ||
    "postgresql://postgres:postgres@localhost:5432/kl_wave_miniapp",
  corsOrigins: parseOrigins(process.env.CORS_ORIGINS),
  /** Токен бота @BotFather; без него Telegram-уведомления пропускаются. */
  telegramBotToken: process.env.TELEGRAM_BOT_TOKEN || "",
  /** Числовой id чата (или @channelusername в некоторых случаях). */
  telegramChatId: process.env.TELEGRAM_CHAT_ID || "",
  /** База API, по умолчанию облако YouGile (не localhost:8001). */
  yougileApiUrl: (process.env.YOUGILE_API_URL || "https://yougile.com").trim(),
  yougileLogin: (process.env.YOUGILE_LOGIN || "").trim(),
  yougilePassword: (process.env.YOUGILE_PASSWORD || "").trim(),
  yougileCompanyId: (process.env.YOUGILE_COMPANY_ID || "").trim(),
  /** Готовый ключ (если уже получен через auth/keys — предпочтительно для продакшена). */
  yougileApiKey: (process.env.YOUGILE_API_KEY || "").trim(),
  /**
   * Id задачи, в чат которой слать заявки (навигатор объектов → задача → id).
   * Сообщения видны в чате этой задачи в YouGile (аналог «входящих»).
   */
  yougileInboxTaskId: (process.env.YOUGILE_INBOX_TASK_ID || "").trim(),
  /** Колонка доски / воронки: новая задача-лид (навигатор объектов → id колонки). */
  yougileCrmColumnId: (process.env.YOUGILE_CRM_COLUMN_ID || "").trim(),
  /**
   * Необязательно: для `npm run yougile:columns` без аргумента — сузить вывод до одной доски.
   * На отправку лидов не влияет.
   */
  yougileBoardId: (process.env.YOUGILE_BOARD_ID || "").trim(),
};
