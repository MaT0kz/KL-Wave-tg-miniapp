const cors = require("cors");
const { corsOrigins, nodeEnv } = require("./env");

/**
 * Разрешает origin для локальной разработки (Vite, прямой вызов API с :3000).
 * @param {string} origin
 * @returns {boolean}
 */
function isLocalDevOrigin(origin) {
  try {
    const { hostname } = new URL(origin);
    return hostname === "localhost" || hostname === "127.0.0.1";
  } catch {
    return false;
  }
}

function buildCors() {
  return cors({
    origin(origin, callback) {
      if (!origin) {
        callback(null, true);
        return;
      }

      if (corsOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      if (nodeEnv === "development" && isLocalDevOrigin(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("CORS origin is not allowed"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Telegram-Init-Data"],
  });
}

module.exports = { buildCors };
