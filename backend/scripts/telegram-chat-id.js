/**
 * Показывает chat_id для TELEGRAM_CHAT_ID в .env.
 *
 * 1. Напишите боту в Telegram команду /start (или любое сообщение).
 * 2. Запустите: npm run telegram:chat-id
 */
require("../src/config/env");
const { telegramBotToken } = require("../src/config/env");

async function main() {
  if (!telegramBotToken) {
    console.error("Задайте TELEGRAM_BOT_TOKEN в backend/.env");
    process.exit(1);
  }

  const url = `https://api.telegram.org/bot${telegramBotToken}/getUpdates`;
  const response = await fetch(url);
  const data = await response.json();

  if (!data.ok) {
    console.error(data.description || "Ошибка getUpdates");
    process.exit(1);
  }

  if (!data.result?.length) {
    console.log(
      "Сообщений пока нет. Откройте бота в Telegram, нажмите Start и снова запустите npm run telegram:chat-id",
    );
    process.exit(0);
  }

  const seen = new Set();

  for (const update of data.result) {
    const chat = update.message?.chat || update.edited_message?.chat;

    if (!chat?.id || seen.has(chat.id)) {
      continue;
    }

    seen.add(chat.id);

    const name = [chat.first_name, chat.last_name].filter(Boolean).join(" ");
    console.log(
      `chat_id: ${chat.id}  (${chat.type}${name ? ", " + name : ""}${chat.username ? ", @" + chat.username : ""})`,
    );
  }

  console.log("\nДобавьте в backend/.env, например:\nTELEGRAM_CHAT_ID=<ваш chat_id>");
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
