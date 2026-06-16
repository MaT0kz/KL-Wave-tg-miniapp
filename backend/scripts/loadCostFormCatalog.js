/**
 * Читает структуру цен из `src/constants/costForm.js` (без дублирования чисел в backend).
 * Используется генератором Excel и тестами.
 */
const fs = require("fs");
const path = require("path");

/**
 * @returns {{ title: string, tasks: Array<{ task: object, baseCost: number, steps: object[] }> }}
 */
function loadCostFormCatalog() {
  const filePath = path.join(__dirname, "..", "..", "src", "constants", "costForm.js");
  let src = fs.readFileSync(filePath, "utf8");

  src = src.replace(/^import[\s\S]*?;[\r\n]*/gm, "");
  src = src.replace(/\bimageUrl:\s*[a-zA-Z_$][\w$]*/g, "imageUrl: null");
  const match = src.match(/const costPagesContent = (\{[\s\S]*\})\s*\nexport default/);

  if (!match) {
    throw new Error("Не удалось распарсить costForm.js — ожидается const costPagesContent = …");
  }

  // eslint-disable-next-line no-new-func
  return new Function(`return (${match[1]});`)();
}

module.exports = {
  loadCostFormCatalog,
};
