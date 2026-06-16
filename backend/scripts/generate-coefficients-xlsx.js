/**
 * Генерирует storage/coefficients.xlsx.
 *
 * Лист 1 — коэффициенты:
 * - Бриф заявки (`src/constants/requestForm.js`)
 * - Калькулятор стоимости (`src/constants/costForm.js`)
 *
 * Запуск: npm run coef:generate
 */
const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");
const { loadCostFormCatalog } = require("./loadCostFormCatalog");

/** Бриф — шаг 0. */
const PROJECT_TYPES = [
  "Сайт",
  "Веб-сервис",
  "Автоматизация бизнеса",
  "Мобильное приложение",
  "Telegram Mini App",
  "ИИ-ассистент",
  "Другое",
];

const AUDIENCES = [
  "Клиенты (внешние)",
  "Сотрудники",
  "Новая аудитория",
  "Все выше перечисленное",
  "Другое",
];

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

const DEADLINES = [
  "Срочно (до месяца)",
  "Средне (1-3 месяца)",
  "Не спешим (до года)",
  "Другое",
];

const BASE_PRICE_BY_TYPE = {
  Сайт: 200000,
  "Веб-сервис": 220000,
  "Автоматизация бизнеса": 250000,
  "Мобильное приложение": 280000,
  "Telegram Mini App": 150000,
  "ИИ-ассистент": 180000,
  Другое: 120000,
};

const AUDIENCE_ADD = {
  "Клиенты (внешние)": 20000,
  Сотрудники: 10000,
  "Новая аудитория": 15000,
  "Все выше перечисленное": 0,
  Другое: 25000,
};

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

const DEADLINE_MULT = {
  "Срочно (до месяца)": 1.5,
  "Средне (1-3 месяца)": 1.2,
  "Не спешим (до года)": 1.0,
  Другое: 1.1,
};

/**
 * @param {number} taskIndex
 * @param {string} selectedText
 */
function optionKey(taskIndex, selectedText) {
  return `${taskIndex}|${selectedText}`;
}

function buildBriefRows() {
  /** @type {(string|number)[][]} */
  const rows = [];

  for (const pt of PROJECT_TYPES) {
    rows.push([pt, "project_type", "base_price", BASE_PRICE_BY_TYPE[pt] ?? 150000, `Бриф: база ${pt}`]);
  }

  for (const a of AUDIENCES) {
    rows.push([a, "audience", "add_price", AUDIENCE_ADD[a] ?? 0, `Бриф: аудитория ${a}`]);
  }

  for (const fn of FUNCTIONS) {
    rows.push([fn, "function", "add_price", FUNCTION_ADD[fn] ?? 0, `Бриф: функция ${fn}`]);
  }

  for (const d of DEADLINES) {
    rows.push([d, "deadline", "multiplier", DEADLINE_MULT[d] ?? 1, `Бриф: срок ${d}`]);
  }

  return rows;
}

function buildCostPageRows() {
  /** @type {(string|number)[][]} */
  const rows = [];
  const catalog = loadCostFormCatalog();

  catalog.tasks.forEach((taskDef, taskIndex) => {
    rows.push([
      String(taskIndex),
      "cost_task",
      "base",
      taskDef.baseCost ?? 0,
      `Калькулятор: ${taskDef.task?.name ?? taskIndex}`,
    ]);

    for (const step of taskDef.steps || []) {
      for (const option of step.content || []) {
        if (!option.selectedText) {
          continue;
        }

        const key = optionKey(taskIndex, option.selectedText);

        if (option.mode === "counter") {
          rows.push([key, "cost_option", "mode", 1, `Калькулятор: счётчик (${option.title})`]);
        }

        if (option.coefficient != null && Number(option.coefficient) !== 0) {
          rows.push([
            key,
            "cost_option",
            "multiplier",
            Number(option.coefficient),
            `Калькулятор: коэфф. ${option.title}`,
          ]);
        } else if (option.cost != null && Number(option.cost) !== 0) {
          rows.push([
            key,
            "cost_option",
            "add",
            Number(option.cost),
            `Калькулятор: +${option.cost} (${option.title})`,
          ]);
        }
      }
    }
  });

  return rows;
}

function buildRows() {
  const rows = [["key", "category", "type", "value", "description"]];
  rows.push(...buildBriefRows());
  rows.push(...buildCostPageRows());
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
console.log("[coef:generate] Строк:", buildRows().length - 1);
