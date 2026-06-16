require("./config/env");
const express = require("express");
const { buildCors } = require("./config/cors");
const { port, nodeEnv } = require("./config/env");
const { checkDbConnection } = require("./db/pool");
const apiRouter = require("./routes/api");
const sendContactsRouter = require("./routes/sendContacts");
const calculatedCostRouter = require("./routes/calculatedCost");
const { warmUpCoefficientsCache } = require("./services/costCalculator/coefficientsCache");

const app = express();

app.disable("x-powered-by");
app.use(buildCors());
app.use("/api", apiRouter);
app.use(express.json());
app.use(sendContactsRouter);
app.use(calculatedCostRouter);

app.get("/health", async (_req, res) => {
  try {
    await checkDbConnection();

    res.status(200).json({
      ok: true,
      env: nodeEnv,
      db: "up",
    });
  } catch (error) {
    res.status(503).json({
      ok: false,
      env: nodeEnv,
      db: "down",
      message: error.message,
    });
  }
});

app.get("/", (_req, res) => {
  res.json({
    service: "KLWave miniapp backend",
    status: "ready",
  });
});

const server = app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
  const { yougileApiKey, yougileCrmColumnId } = require("./config/env");

  if (yougileApiKey && yougileCrmColumnId) {
    console.log("[yougile] При лиде: создание задачи/сделки в колонке CRM включено.");
  } else if (yougileApiKey && !yougileCrmColumnId) {
    console.warn("[yougile] YOUGILE_CRM_COLUMN_ID пуст — карточки в доску не создаются.");
  } else if (!yougileApiKey && yougileCrmColumnId) {
    console.warn("[yougile] YOUGILE_API_KEY пуст — CRM не сможет создать задачу.");
  }
});

server.on("error", (err) => {
  if (err && err.code === "EADDRINUSE") {
    console.error(
      `[server] Порт ${port} уже занят. Задайте другой PORT в backend/.env и обновите proxy в vite.config.js.`,
    );
  } else {
    console.error("[server]", err);
  }
  process.exit(1);
});

warmUpCoefficientsCache().catch((err) => {
  console.error(
    "[startup] Не удалось загрузить коэффициенты из Excel (эндпоинт /calculatedCost может быть недоступен):",
    err.message,
  );
});
