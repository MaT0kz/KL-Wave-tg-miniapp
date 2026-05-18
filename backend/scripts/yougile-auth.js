/**
 * Получить API-ключ YouGile и вывести в консоль (для копирования в YOUGILE_API_KEY).
 * Запуск: npm run yougile:auth
 */
require("../src/config/env");
const { fetchYougileApiKey } = require("../src/integrations/yougileAuth");

fetchYougileApiKey()
  .then((key) => {
    console.log("\nДобавьте в backend/.env:\n");
    console.log(`YOUGILE_API_KEY=${key}\n`);
  })
  .catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
