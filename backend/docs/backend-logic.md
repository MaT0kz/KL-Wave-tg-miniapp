# Backend KL Wave Mini App

Как фронтенд общается с API, что сохраняется в PostgreSQL, расчёт цены из Excel, Telegram и YouGile.

Подробности по Excel: **[cost-calculation.md](./cost-calculation.md)**.

---

## 1. Контракт: OpenAPI vs фронт

| Тема | OpenAPI | Фронт (факт) |
|------|---------|----------------|
| Бриф | `{ type, audience[], functions[], deadlines }` | Массив `formState.data[0..4]` (шаги 0–3 + строка цены в UI) |
| Отправка лида | `POST /sendContacts` | `POST /api/send` |
| Старт брифа | — | `GET /api/get` |
| Стоимость | `GET /calculatedCost` (query) | `GET /calculatedCost?briefJson=…` на шаге оценки |

---

## 2. Эндпоинты

### `GET /api/get`

HTTP 200, `{ ok: true, message: "…" }` — разрешение открыть форму брифа.

### `POST /api/send`

Основной приём лида. Тело JSON; маршрут принимает и запросы без `Content-Type` (`express.text` + `JSON.parse`).

Поля: `name`, `companyName`, `phone`; опционально `additionally`, `email`, `calculatorBrief` (новый калькулятор) или legacy `brief` (массив с фронта / объект OpenAPI — только в `brief_payload`).

Успех:

```json
{
  "success": true,
  "message": "Data sent successfully",
  "contactId": 1,
  "calculatorBriefId": 1,
  "yougile": {
    "crmTaskCreated": true,
    "crmTaskId": "uuid",
    "crmError": null,
    "crmSkipped": null,
    "inboxMessageSent": false,
    "inboxError": null,
    "queued": true
  }
}
```

`yougile` — статус интеграций после сохранения в БД (ошибки CRM не откатывают лид).

### `POST /sendContacts`

То же, что `/api/send`; тело через глобальный `express.json()`.

### `GET /calculatedCost`

Ответ: `{ "calculatedCost": number }`.

- **Калькулятор:** `costJson` = `{ taskIndex, selectedOptions, quantity }` (см. `cost-calculation.md`).
- **Бриф:** `briefJson` = массив `formState.data` (шаги 0–3).
- **OpenAPI:** `type`, повторяющиеся `audience` / `functions`, `deadlines`.

### `GET /health`, `GET /`

Служебные.

---

## 3. PostgreSQL

Миграции: `db/migrations/`

1. `001_brief_and_user_base.sql` — базовые таблицы (legacy `briefs`, позже удалена).
2. `002_contact_brief_payload.sql` — `contact_submissions.brief_payload` (JSONB).
3. `003_calculator_briefs.sql` — `calculator_briefs`, `calculator_brief_id`, миграция данных, удаление `briefs`.

`repositories/leadRepository.js`: при `calculatorBrief` — строка в `calculator_briefs` + FK в `contact_submissions`; legacy `brief` — только `brief_payload`.

```bash
cd backend
npm run db:create
npm run db:migrate
```

---

## 4. Переменные окружения

См. **`.env.example`**. Файл **`backend/.env`** в git не коммитится.

| Переменная | Назначение |
|------------|------------|
| `PORT` | Порт Express (по умолчанию 3000) |
| `NODE_ENV` | `development` — доп. CORS для localhost |
| `DATABASE_URL` | PostgreSQL |
| `CORS_ORIGINS` | Origins Telegram WebApp через запятую |
| `COEFFICIENTS_XLSX_PATH` | Путь к `.xlsx` (по умолчанию `storage/coefficients.xlsx`) |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Уведомления о лидах (без них — пропуск) |
| `YOUGILE_API_URL` | База API (`https://yougile.com` или `https://ru.yougile.com`) |
| `YOUGILE_API_KEY` | Ключ REST API v2 (или логин/пароль/компания ниже) |
| `YOUGILE_LOGIN`, `YOUGILE_PASSWORD`, `YOUGILE_COMPANY_ID` | Получение ключа через `auth/keys` |
| `YOUGILE_CRM_COLUMN_ID` | **UUID колонки** (напр. «Первое касание»), не id доски |
| `YOUGILE_INBOX_TASK_ID` | Опционально: дубль текста в чат задачи |
| `YOUGILE_BOARD_ID` | Только для `npm run yougile:columns` |

---

## 5. Интеграции

### Telegram

`integrations/telegramNotify.js` — после INSERT. Ошибки не откатывают БД.

### YouGile CRM

`integrations/yougileCrmTask.js` — `POST /api-v2/tasks` с `columnId`, `deal: {}` (сделка в воронке).

`integrations/yougileQueue.js` — оркестрация CRM + опционально чат (`yougileTaskChat.js`).

Ошибки сети логируются с разбором `cause` (`utils/fetchFailureMessage.js`).

---

## 6. NPM-скрипты (backend)

| Скрипт | Назначение |
|--------|------------|
| `npm run dev` / `start` | Сервер |
| `npm run db:create` | Создать БД |
| `npm run db:migrate` | Миграции |
| `npm run coef:generate` | Пересобрать `storage/coefficients.xlsx` |
| `npm run telegram:chat-id` | Узнать `TELEGRAM_CHAT_ID` |
| `npm run yougile:auth` | Вывести `YOUGILE_API_KEY` |
| `npm run yougile:companies` | Список компаний |
| `npm run yougile:columns` | Список досок и `columnId` |
| `npm run yougile:test-crm` | Тестовая сделка в CRM-колонке |

---

## 7. Структура кода

| Путь | Роль |
|------|------|
| `src/server.js` | Express, CORS, маршруты |
| `src/config/env.js`, `cors.js`, `paths.js` | Конфиг |
| `src/models/frontendBrief.js` | Массив брифа → нормализация |
| `src/models/sendLeadPayload.js` | Валидация POST лида |
| `src/models/calculatedCostQuery.js` | Query для `/calculatedCost` |
| `src/repositories/leadRepository.js` | INSERT в PostgreSQL |
| `src/controllers/submitLeadController.js` | БД → Telegram → YouGile |
| `src/routes/*.js` | Маршруты |
| `src/services/costCalculator/*` | Excel → `calculatedCost` |
| `src/integrations/*` | Telegram, YouGile |

---

## 8. Dev: прокси Vite

В `vite.config.js` на фронте проксируются `/api`, `/calculatedCost`, `/sendContacts` → `http://localhost:3000`. Для продакшена задайте `VITE_API_URL` на хост бэкенда.
