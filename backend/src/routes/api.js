const express = require("express");
const { submitLead } = require("../controllers/submitLeadController");

const router = express.Router();

/**
 * GET /api/get
 * Фронт (`RequestPage.jsx`) вызывает перед стартом брифа: при успешном ответе открывается форма.
 * Тело ответа минимальное — достаточно HTTP 200.
 */
router.get("/get", (_req, res) => {
  res.status(200).json({
    ok: true,
    message: "Брифирование доступно",
  });
});

/**
 * POST /api/send
 * Фронт (`UserContactsPage.jsx`) отправляет JSON; часто без заголовка Content-Type,
 * поэтому здесь используется `express.text` + JSON.parse (совместимо с «голым» fetch).
 */
router.post(
  "/send",
  express.text({ limit: "1mb", type: "*/*" }),
  (req, res, next) => {
    try {
      const raw = req.body;

      if (raw == null || raw === "") {
        req.body = {};
        next();
        return;
      }

      req.body = JSON.parse(String(raw));
      next();
    } catch {
      res.status(400).json({
        errors: ["Тело запроса должно быть корректным JSON (как в fetch(JSON.stringify(...)))."],
      });
    }
  },
  submitLead,
);

module.exports = router;
