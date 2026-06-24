/**
 * Генерирует storage/coefficients.xlsx.
 *
 * Лист 1 — коэффициенты калькулятора стоимости (`src/constants/costForm.js`).
 *
 * Запуск: npm run coef:generate
 */
const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");
const { loadCostFormCatalog } = require("./loadCostFormCatalog");

/**
 * @param {number} taskIndex
 * @param {string} selectedText
 */
function optionKey(taskIndex, selectedText) {
  return `${taskIndex}|${selectedText}`;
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
          rows.push([
            key,
            "cost_option",
            "counter_add",
            0,
            `Калькулятор: доплата за каждое добавленное устройство (${option.title})`,
          ]);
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
