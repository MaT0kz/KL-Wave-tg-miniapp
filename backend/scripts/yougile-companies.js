/**
 * Выводит компании аккаунта (логин/пароль из .env) — нужен UUID для YOUGILE_COMPANY_ID.
 * Запуск: npm run yougile:companies
 *
 * Ссылка вида https://ru.yougile.com/team/e3d770cf2ccb/... может содержать короткий id;
 * для API нужен полный id из этого списка или из навигатора (Ctrl+Alt+Q в YouGile).
 */
require("../src/config/env");
const {
  fetchYougileCompaniesList,
  fetchYougileApiKeyForCompany,
} = require("../src/integrations/yougileAuth");

async function main() {
  const companies = await fetchYougileCompaniesList();

  if (!companies.length) {
    console.log(
      "Список компаний пуст или формат ответа изменился. Смотрите https://ru.yougile.com/api-v2",
    );
    return;
  }

  console.log("\nКомпании (скопируйте id нужной в YOUGILE_COMPANY_ID):\n");

  for (const c of companies) {
    const id = c.id || c.companyId;
    const name = c.name || c.title || c.domain || "";
    console.log(`- id: ${id}  ${name ? `(${name})` : ""}`);
  }

  const arg = process.argv[2];

  if (arg && /^[0-9a-f-]{36}$/i.test(arg)) {
    const key = await fetchYougileApiKeyForCompany(arg);
    console.log("\nКлюч для этой компании (добавьте в .env):\n");
    console.log(`YOUGILE_COMPANY_ID=${arg}`);
    console.log(`YOUGILE_API_KEY=${key}\n`);
  } else if (arg) {
    console.log(
      "\nЧтобы сразу получить ключ, передайте UUID компании:\n  npm run yougile:companies -- <company-uuid>\n",
    );
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
