/**
 * Список досок и колонок (id для YOUGILE_CRM_COLUMN_ID).
 * Запуск: npm run yougile:columns
 * Только колонки одной доски: npm run yougile:columns -- <board-uuid>
 *
 * Нужны YOUGILE_API_KEY и YOUGILE_API_URL (если ru.yougile.com).
 */
require("../src/config/env");
const { getYougileApiKey, getYougileBaseUrl } = require("../src/integrations/yougileAuth");
const { yougileBoardId } = require("../src/config/env");

/**
 * @param {string} url
 * @param {Record<string, string>} headers
 */
async function fetchJson(url, headers) {
  const response = await fetch(url, { headers });
  const text = await response.text();
  let data;

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(`Ответ не JSON (${response.status}): ${text.slice(0, 400)}`);
  }

  if (!response.ok) {
    const detail = typeof data === "object" ? JSON.stringify(data) : text;
    throw new Error(`HTTP ${response.status} ${url}\n${detail}`);
  }

  return data;
}

/**
 * @param {string} pathWithQuery
 * @param {Record<string, string>} headers
 */
async function fetchAllPages(pathWithQuery, headers) {
  const base = getYougileBaseUrl();
  const limit = 1000;
  /** @type {unknown[]} */
  const out = [];
  let offset = 0;
  let pages = 0;
  const maxPages = 50;

  for (;;) {
    if (++pages > maxPages) {
      throw new Error(`Слишком много страниц (${maxPages}) для ${pathWithQuery}`);
    }

    const sep = pathWithQuery.includes("?") ? "&" : "?";
    const url = `${base}${pathWithQuery}${sep}limit=${limit}&offset=${offset}`;
    const data = await fetchJson(url, headers);
    const chunk = Array.isArray(data.content) ? data.content : [];

    out.push(...chunk);

    const next = data.paging && data.paging.next === true;

    if (!next || chunk.length === 0) {
      break;
    }

    offset += limit;
  }

  return out;
}

async function printColumnsForBoard(boardId, boardTitle, headers) {
  const base = getYougileBaseUrl();
  const columns = await fetchAllPages(
    `/api-v2/columns?boardId=${encodeURIComponent(boardId)}`,
    headers,
  );

  console.log(`\nДоска: ${boardTitle || "(без названия)"}`);
  console.log(`boardId: ${boardId}\n`);

  if (!columns.length) {
    console.log("  (колонок нет или нет доступа)\n");
    return;
  }

  for (const c of columns) {
    if (c.deleted) continue;
    const id = c.id;
    const title = c.title || "";
    console.log(`  columnId: ${id}  —  ${title}`);
  }

  console.log("");
}

async function main() {
  const key = await getYougileApiKey();

  if (!key) {
    throw new Error(
      "Задайте YOUGILE_API_KEY в .env (или YOUGILE_LOGIN + YOUGILE_PASSWORD + YOUGILE_COMPANY_ID).",
    );
  }

  const headers = {
    Authorization: `Bearer ${key}`,
    Accept: "application/json",
  };

  const argBoard = process.argv[2] || yougileBoardId;

  if (argBoard) {
    console.log("Запрос колонок к YouGile API…");
    await printColumnsForBoard(argBoard, "(выбранная доска)", headers);
    console.log("Скопируйте columnId в YOUGILE_CRM_COLUMN_ID в .env\n");
    return;
  }

  console.log("Запрос досок и колонок к YouGile API (может занять до минуты)…");
  const boards = await fetchAllPages("/api-v2/boards", headers);

  if (!boards.length) {
    console.log("Список досок пуст. Проверьте ключ и YOUGILE_API_URL.");
    return;
  }

  console.log("\nДоски и колонки (YOUGILE_CRM_COLUMN_ID = id колонки):\n");

  for (const b of boards) {
    if (b.deleted) continue;
    await printColumnsForBoard(b.id, b.title, headers);
  }

  console.log(
    "Чтобы только одна доска: npm run yougile:columns -- <boardId>\n" +
      "или YOUGILE_BOARD_ID в .env\n",
  );
}

main().catch((err) => {
  console.error(err.message);
  if (err.cause) console.error(String(err.cause));
  process.exit(1);
});
