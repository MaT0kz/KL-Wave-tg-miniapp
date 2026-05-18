/**
 * Генерирует storage/coefficients.xlsx.
 *
 * ВАЖНО: ключи в колонке `key` должны совпадать с текстами вариантов на фронте
 * (`src/constants/requestForm.js`). При изменении вопросов на фронте обновите этот скрипт.
 *
 * Запуск: npm run coef:generate (из каталога backend).
 */
const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");

/** Тип продукта — шаг 0 (как на фронте). */
const PROJECT_TYPES = [
  "Сайт",
  "Веб-сервис",
  "Автоматизация бизнеса",
  "Мобильное приложение",
  "Telegram Mini App",
  "ИИ-ассистент",
  "Другое",
];

/** Целевая аудитория — шаг 1. */
const AUDIENCES = [
  "Клиенты (внешние)",
  "Сотрудники",
  "Новая аудитория",
  "Все выше перечисленное",
  "Другое",
];

/** Функции — шаг 2 (мультивыбор). */
const FUNCTIONS = [
  "Личный кабинет",
  "Авторизация",
  "Оплата",
  "Интеграция с CRM",
  "Админка",
  "Уведомления",
  "AI-функции",
  "Дополнительно",
];

/** Сроки — шаг 3. */
const DEADLINES = [
  "Срочно (до месяца)",
  "Средне (1-3 месяца)",
  "Не спешим (до года)",
  "Другое",
];

/** Базовые цены по типу проекта (примерные числа для демо; правьте в Excel). */
const BASE_PRICE_BY_TYPE = {
  Сайт: 200000,
  "Веб-сервис": 220000,
  "Автоматизация бизнеса": 250000,
  "Мобильное приложение": 280000,
  "Telegram Mini App": 150000,
  "ИИ-ассистент": 180000,
  Другое: 120000,
};

/** Надбавки за аудиторию. */
const AUDIENCE_ADD = {
  "Клиенты (внешние)": 20000,
  Сотрудники: 10000,
  "Новая аудитория": 15000,
  "Все выше перечисленное": 0,
  Другое: 25000,
};

/** Надбавки за функцию. */
const FUNCTION_ADD = {
  "Личный кабинет": 60000,
  Авторизация: 40000,
  Оплата: 50000,
  "Интеграция с CRM": 120000,
  Админка: 80000,
  Уведомления: 30000,
  "AI-функции": 90000,
  Дополнительно: 35000,
};

/** Множители срока. */
const DEADLINE_MULT = {
  "Срочно (до месяца)": 1.5,
  "Средне (1-3 месяца)": 1.2,
  "Не спешим (до года)": 1.0,
  Другое: 1.1,
};

function buildRows() {
  /** @type {(string|number)[][]} */
  const rows = [["key", "category", "type", "value", "description"]];

  for (const pt of PROJECT_TYPES) {
    rows.push([
      pt,
      "project_type",
      "base_price",
      BASE_PRICE_BY_TYPE[pt] ?? 150000,
      `Базовая цена: ${pt}`,
    ]);
  }

  for (const a of AUDIENCES) {
    rows.push([a, "audience", "add_price", AUDIENCE_ADD[a] ?? 0, `Надбавка за аудиторию: ${a}`]);
  }

  for (const fn of FUNCTIONS) {
    rows.push([fn, "function", "add_price", FUNCTION_ADD[fn] ?? 0, `Надбавка за функцию: ${fn}`]);
  }

  for (const d of DEADLINES) {
    rows.push([d, "deadline", "multiplier", DEADLINE_MULT[d] ?? 1, `Множитель срока: ${d}`]);
  }

  /** Примеры из OpenAPI / англ. ключи (если кто-то шлёт латиницей). */
  rows.push(
    ["mini_app", "project_type", "base_price", 150000, "Алиас (англ.)"],
    ["crm", "function", "add_price", 120000, "Алиас CRM"],
    ["notifications", "function", "add_price", 30000, "Алиас уведомлений"],
    ["urgent", "deadline", "multiplier", 1.5, "Алиас срочности"],
    ["normal", "deadline", "multiplier", 1, "Алиас обычного срока"],
  );

  return rows;
}

const worksheet = XLSX.utils.aoa_to_sheet(buildRows());
const workbook = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(workbook, worksheet, "coefficients");

const storageDir = path.join(__dirname, "..", "storage");
fs.mkdirSync(storageDir, { recursive: true });

const outPath = path.join(storageDir, "coefficients.xlsx");
XLSX.writeFile(workbook, outPath);

console.log("[coef:generate] Создан файл:", outPath);
