const express = require("express");
const { parseCalculatedCostQuery } = require("../models/calculatedCostQuery");
const {
  calculateEstimatedCost,
  loadCoefficientGroups,
} = require("../services/costCalculator");
const { CostCalculationError } = require("../services/costCalculator/errors");

const router = express.Router();

/**
 * GET /calculatedCost
 *
 * Поддерживает:
 * - `briefJson` — JSON-массив ответов как на фронте (`FormContext.data`), URI-encoded (приоритет).
 * - либо query в стиле OpenAPI: `type`, повторяющиеся `audience`, `functions`, `deadlines`.
 */
router.get("/calculatedCost", async (req, res) => {
  const parsed = parseCalculatedCostQuery(req.query);

  if (!parsed.ok) {
    return res.status(400).json({ errors: parsed.errors });
  }

  try {
    const coefficientGroups = await loadCoefficientGroups();
    const { type, audience, functions, deadlines } = parsed.value;

    const result = calculateEstimatedCost(
      {
        projectType: type,
        audience,
        functions,
        deadlines,
      },
      coefficientGroups,
    );

    return res.status(200).json(result);
  } catch (err) {
    if (err instanceof CostCalculationError) {
      const status = err.code === "COEFF_FILE_MISSING" ? 503 : 400;

      return res.status(status).json({
        code: err.code,
        message: err.message,
      });
    }

    console.error("[GET /calculatedCost]", err);

    return res.status(500).json({
      message: "Внутренняя ошибка сервера при расчёте стоимости.",
    });
  }
});

module.exports = router;
