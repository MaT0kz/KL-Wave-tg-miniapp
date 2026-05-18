const { parseUserBase } = require("./userBase");
const { parseBrief } = require("./brief");
const { parseFrontendBriefArray } = require("./frontendBrief");

/**
 * POST `/api/send` и `/sendContacts`: контакт + опциональный `brief` (массив с фронта или объект OpenAPI).
 *
 * @param {unknown} input
 * @returns {{
 *   ok: true,
 *   user: import("./userBase").UserBase,
 *   briefPayload: object | null,
 *   normalizedBrief: import("./brief").Brief | null
 * } | { ok: false, errors: string[] }}
 */
function parseLeadSubmissionBody(input) {
  const base = parseUserBase(input);

  if (!base.ok) {
    return base;
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, errors: ["Тело запроса должно быть объектом JSON"] };
  }

  /** @type {Record<string, unknown>} */
  const body = input;

  if (!Object.prototype.hasOwnProperty.call(body, "brief")) {
    return {
      ok: true,
      user: base.value,
      briefPayload: null,
      normalizedBrief: null,
    };
  }

  const briefRaw = body.brief;

  if (briefRaw === null || briefRaw === undefined) {
    return {
      ok: true,
      user: base.value,
      briefPayload: null,
      normalizedBrief: null,
    };
  }

  if (Array.isArray(briefRaw)) {
    const parsed = parseFrontendBriefArray(briefRaw);

    if (!parsed.ok) {
      return parsed;
    }

    return {
      ok: true,
      user: base.value,
      briefPayload: {
        source: "frontend_form_context_array",
        raw: briefRaw,
      },
      normalizedBrief: parsed.normalized,
    };
  }

  if (typeof briefRaw === "object" && !Array.isArray(briefRaw)) {
    const parsed = parseBrief(briefRaw);

    if (!parsed.ok) {
      return parsed;
    }

    return {
      ok: true,
      user: base.value,
      briefPayload: {
        source: "openapi_brief_object",
        raw: briefRaw,
      },
      normalizedBrief: parsed.value,
    };
  }

  return {
    ok: false,
    errors: [
      "Поле brief должно быть массивом ответов формы (как на фронте) или объектом OpenAPI.",
    ],
  };
}

module.exports = {
  parseLeadSubmissionBody,
};
