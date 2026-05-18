const { parseBriefFromCalculatedCostQuery } = require("./brief");
const { parseFrontendBriefArray } = require("./frontendBrief");

/**
 * Разбор query для GET /calculatedCost.
 *
 * Приоритет контракта фронта (см. `docs/backend-logic.md`):
 * - Если передан `briefJson` — это JSON-массив ответов брифа (как `formState.data` на фронте), URI-encoded.
 * - Иначе используются отдельные параметры в стиле OpenAPI: `type`, несколько `audience`, несколько `functions`, `deadlines`.
 *
 * @param {Record<string, unknown>} query — `req.query` из Express.
 * @returns {{ ok: true, value: import("./brief").Brief, source: "frontend_brief_json" | "openapi_query" } | { ok: false, errors: string[] }}
 */
function parseCalculatedCostQuery(query) {
  const briefJsonRaw = query.briefJson;

  if (briefJsonRaw !== undefined && briefJsonRaw !== null && String(briefJsonRaw).trim() !== "") {
    try {
      const decoded = decodeURIComponent(String(briefJsonRaw));
      /** Распарсенный массив ответов с фронта. */
      const arr = JSON.parse(decoded);
      const parsed = parseFrontendBriefArray(arr);

      if (!parsed.ok) {
        return parsed;
      }

      return {
        ok: true,
        value: parsed.normalized,
        source: "frontend_brief_json",
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);

      return {
        ok: false,
        errors: [`Параметр briefJson не удалось разобрать как JSON: ${message}`],
      };
    }
  }

  const openapi = parseBriefFromCalculatedCostQuery(query);

  if (!openapi.ok) {
    return openapi;
  }

  return {
    ok: true,
    value: openapi.value,
    source: "openapi_query",
  };
}

module.exports = {
  parseCalculatedCostQuery,
};
