/**
 * Тест: одна сделка в колонке YOUGILE_CRM_COLUMN_ID.
 * Запуск: npm run yougile:test-crm
 */
require("../src/config/env");
const { getYougileApiKey, getYougileBaseUrl } = require("../src/integrations/yougileAuth");
const { createYougileLeadTask } = require("../src/integrations/yougileCrmTask");

async function main() {
  const result = await createYougileLeadTask({
    user: {
      name: "Тест KL Wave",
      companyName: "—",
      phone: "—",
      additionally: "",
    },
    description: `Проверка npm run yougile:test-crm (${new Date().toISOString()})`,
    contactId: 0,
  });

  if (!result.created) {
    throw new Error(result.skippedReason || "задача не создана");
  }

  console.log("OK, taskId:", result.taskId);
  console.log("API:", getYougileBaseUrl());
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
