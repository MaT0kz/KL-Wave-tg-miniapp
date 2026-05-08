const express = require("express");
const { buildCors } = require("./config/cors");
const { port, nodeEnv } = require("./config/env");
const { checkDbConnection } = require("./db/pool");

const app = express();

app.disable("x-powered-by");
app.use(buildCors());
app.use(express.json());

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

app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});
