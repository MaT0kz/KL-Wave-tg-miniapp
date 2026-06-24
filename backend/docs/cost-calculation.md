# Расчёт стоимости (коэффициенты в Excel)

Связка с фронтом, эндпоинтами и потоком данных описана в **[backend-logic.md](./backend-logic.md)**.

Документ ниже — про Excel, группы коэффициентов и формулу калькулятора.

## Где лежит конфигурация

- Папка: `backend/storage/`
- Файл: `coefficients.xlsx` (первый лист должен называться `coefficients` при генерации скриптом; при ручном создании достаточно, чтобы он был **первым** листом книги — читатель берёт `SheetNames[0]`).
- Путь можно переопределить переменной окружения `COEFFICIENTS_XLSX_PATH` (абсолютный или относительный путь к `.xlsx`).

Пересоздать файл из репозитория:

```bash
cd backend
npm run coef:generate
```

## Структура таблицы Excel

Первая строка — **заголовки**. Обязательные колонки (имена можно писать в любом регистре):

| key | category | type | value | description |
|-----|----------|------|-------|-------------|

Смысл колонок:

- **key** — идентификатор в рамках группы `category` + `type` (индекс задачи, `{taskIndex}|{selectedText}` и т.д.).
- **category** — семейство коэффициента: `cost_task`, `cost_option`.
- **type** — подтип: `base`, `add`, `multiplier`, `mode`, `counter_add`.
- **value** — число: сумма в рублях или множитель.
- **description** — пояснение для людей; на расчёт не влияет.

В Excel хранятся только коэффициенты **калькулятора стоимости** (`costForm.js`). Старые строки брифа (`project_type`, `audience`, `function`, `deadline`) удалены.

---

## Калькулятор стоимости (`costForm.js`)

Фронт: `src/pages/cost/CostContext.jsx`, данные — `src/constants/costForm.js`.

Запрос:

```http
GET /calculatedCost?costJson=<URI-encoded JSON>
```

Тело JSON:

```json
{
  "taskIndex": 0,
  "selectedOptions": [["..."], ["...", "..."]],
  "quantity": 1
}
```

- `taskIndex` — индекс задачи в `costForm.tasks` (0 — мини-приложение, 1 — аналитика, 2 — биометрия).
- `selectedOptions` — массив по шагам; в каждом шаге массив `selectedText` выбранных опций.
- `quantity` — число устройств для биометрии (шаг со счётчиком).

### Группы Excel

| category | type | key | value |
|----------|------|-----|-------|
| `cost_task` | `base` | `0`, `1`, `2` | базовая цена задачи |
| `cost_option` | `add` | `{taskIndex}\|{selectedText}` | надбавка в ₽ |
| `cost_option` | `multiplier` | `{taskIndex}\|{selectedText}` | коэффициент срока |
| `cost_option` | `mode` | `{taskIndex}\|{selectedText}` | `1` = опция-счётчик (`mode: counter`) |
| `cost_option` | `counter_add` | `{taskIndex}\|{selectedText}` | доплата за каждое дополнительное устройство (сверх первого) |

Формула (`costPageCalculator.js`, как на фронте):

1. Старт с `cost_task|base` для `taskIndex`.
2. Для каждой выбранной опции: если есть `multiplier` — умножить; иначе прибавить `add`.
3. Если база = 0 и выбран счётчик — цена опции × `quantity` (биометрия).
4. Если для выбранной опции-счётчика есть `counter_add` — добавляется `counter_add × (quantity - 1)`.
5. `Math.round(сумма × произведение коэффициентов)`.

Строки **генерируются из `costForm.js`** при `npm run coef:generate` (см. `scripts/loadCostFormCatalog.js`).

## Как изменить цену

1. Откройте `storage/coefficients.xlsx` или измените значения в `costForm.js` и выполните `npm run coef:generate`.
2. Для новой опции калькулятора: `category=cost_option`, `type=add`, `key={taskIndex}|{selectedText}` — текст должен совпадать с `selectedText` на фронте.
3. Сохраните файл. При следующем запросе сервер перечитает таблицу (кэш по `mtime`).

## Ошибки и коды ответов

| Код ошибки (поле `code`) | Когда | HTTP |
|--------------------------|--------|------|
| `COEFF_FILE_MISSING` | Нет файла по пути | 503 |
| `COEFF_INVALID_STRUCTURE` | Нет листа / нет заголовков / нет строк данных | 400 |
| `COEFF_INVALID_VALUE` | В `value` не число | 400 |
| `COEFF_INVALID_ROW` | Пустые обязательные поля в строке | 400 |
| `COEFF_MISSING_GROUP` | Нет нужной комбинации `category`+`type` | 400 |
| `COEFF_MISSING_KEY` | Нет строки для переданного `key` | 400 |

## Логи при старте

При запуске сервера вызывается `warmUpCoefficientsCache()`: в консоль пишется путь к файлу и число загруженных строк. Если файла нет, сервер **не падает**, но `/calculatedCost` с `costJson` вернёт ошибку до появления корректного Excel.
