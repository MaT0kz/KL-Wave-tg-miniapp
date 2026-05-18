const path = require("path");

/**
 * Корневая папка backend-проекта (каталог `backend/`, где лежат `package.json` и `storage/`).
 * Используется для абсолютных путей к файлам вне `src/`.
 */
const backendRoot = path.join(__dirname, "..", "..");

/**
 * Путь к Excel с коэффициентами. Можно переопределить переменной окружения COEFFICIENTS_XLSX_PATH.
 */
const coefficientsXlsxPath =
  process.env.COEFFICIENTS_XLSX_PATH ||
  path.join(backendRoot, "storage", "coefficients.xlsx");

module.exports = {
  backendRoot,
  coefficientsXlsxPath,
};
