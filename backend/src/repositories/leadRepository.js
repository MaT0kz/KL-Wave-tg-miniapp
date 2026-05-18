const { pool } = require("../db/pool");

/**
 * Сохраняет лид: контакт + опционально строка в `briefs` + JSON в `brief_payload`.
 *
 * @param {{
 *   name: string,
 *   companyName: string,
 *   phone: string,
 *   additionally: string,
 *   briefPayload: object | null,
 *   normalizedBrief: import("../models/brief").Brief | null
 * }} params — данные после валидации.
 * @returns {Promise<{ contactId: number, briefId: number | null }>}
 */
async function insertLeadWithBrief(params) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    /** Идентификатор строки в briefs, если удалось нормализовать бриф. */
    let briefId = null;

    if (params.normalizedBrief) {
      const b = params.normalizedBrief;
      const br = await client.query(
        `INSERT INTO briefs (product_type, audience, functions, deadlines)
         VALUES ($1, $2, $3, $4)
         RETURNING id`,
        [b.type, b.audience, b.functions, b.deadlines],
      );

      briefId = br.rows[0].id;
    }

    const row = await client.query(
      `INSERT INTO contact_submissions
        (name, company_name, phone, additionally, brief_id, brief_payload)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id`,
      [
        params.name,
        params.companyName,
        params.phone,
        params.additionally === "" ? null : params.additionally,
        briefId,
        params.briefPayload,
      ],
    );

    await client.query("COMMIT");

    return {
      contactId: row.rows[0].id,
      briefId,
    };
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

module.exports = {
  insertLeadWithBrief,
};
