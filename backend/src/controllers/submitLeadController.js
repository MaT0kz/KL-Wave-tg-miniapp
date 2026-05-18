const { parseLeadSubmissionBody } = require("../models/sendLeadPayload");
const { insertLeadWithBrief } = require("../repositories/leadRepository");
const { sendTelegramNotification } = require("../integrations/telegramNotify");
const { queueLeadForYougile } = require("../integrations/yougileQueue");

/**
 * Формирует текст уведомления в Telegram по сохранённому лиду (читаемо для менеджера).
 *
 * @param {{
 *   user: import("../models/userBase").UserBase,
 *   contactId: number,
 *   briefId: number | null,
 *   normalizedBrief: import("../models/brief").Brief | null
 * }} p
 * @returns {string}
 */
function buildTelegramLeadText(p) {
  const u = p.user;
  const lines = [
    "Новая заявка (KL Wave Mini App)",
    `ID в БД: ${p.contactId}`,
    `Имя: ${u.name}`,
    `Компания: ${u.companyName}`,
    `Телефон: ${u.phone}`,
    u.additionally ? `Дополнительно: ${u.additionally}` : null,
  ];

  if (p.normalizedBrief) {
    const b = p.normalizedBrief;
    lines.push(
      "",
      "Бриф:",
      `Тип: ${b.type}`,
      `ЦА: ${b.audience.join(", ")}`,
      `Функции: ${b.functions.join(", ") || "—"}`,
      `Сроки: ${b.deadlines}`,
    );
  } else if (p.briefId == null) {
    lines.push("", "Бриф не приложён.");
  }

  return lines.filter(Boolean).join("\n");
}

/**
 * Обработчик POST `/api/send` и POST `/sendContacts`: валидация, PostgreSQL, Telegram, очередь YouGile.
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @returns {Promise<void>}
 */
async function submitLead(req, res) {
  const parsed = parseLeadSubmissionBody(req.body);

  if (!parsed.ok) {
    res.status(400).json({ errors: parsed.errors });
    return;
  }

  try {
    const ids = await insertLeadWithBrief({
      name: parsed.user.name,
      companyName: parsed.user.companyName,
      phone: parsed.user.phone,
      additionally: parsed.user.additionally ?? "",
      briefPayload: parsed.briefPayload,
      normalizedBrief: parsed.normalizedBrief,
    });

    try {
      const telegramResult = await sendTelegramNotification(
        buildTelegramLeadText({
          user: parsed.user,
          contactId: ids.contactId,
          briefId: ids.briefId,
          normalizedBrief: parsed.normalizedBrief,
        }),
      );

      if (telegramResult.sent) {
        console.log("[submitLead] Уведомление отправлено в Telegram");
      }
    } catch (telegramErr) {
      console.error("[submitLead] Ошибка Telegram:", telegramErr.message);
    }

    let yougileStatus = null;

    try {
      yougileStatus = await queueLeadForYougile({
        contactId: ids.contactId,
        briefId: ids.briefId,
        user: parsed.user,
        briefPayload: parsed.briefPayload,
        notificationText: buildTelegramLeadText({
          user: parsed.user,
          contactId: ids.contactId,
          briefId: ids.briefId,
          normalizedBrief: parsed.normalizedBrief,
        }),
      });
    } catch (ygErr) {
      console.error("[submitLead] Ошибка YouGile:", ygErr.message);
      yougileStatus = { queued: false, crmError: ygErr.message };
    }

    res.status(200).json({
      success: true,
      message: "Data sent successfully",
      contactId: ids.contactId,
      briefId: ids.briefId,
      yougile: yougileStatus
        ? {
            crmTaskCreated: Boolean(yougileStatus.crmTaskCreated),
            crmTaskId: yougileStatus.crmTaskId ?? null,
            crmError: yougileStatus.crmError ?? null,
            crmSkipped: yougileStatus.crmSkipped ?? null,
            inboxMessageSent: Boolean(yougileStatus.yougileMessageSent),
            inboxError: yougileStatus.inboxError ?? null,
            queued: Boolean(yougileStatus.queued),
          }
        : null,
    });
  } catch (err) {
    console.error("[submitLead]", err);
    res.status(500).json({
      success: false,
      message: "Не удалось сохранить заявку. Попробуйте позже.",
    });
  }
}

module.exports = {
  submitLead,
};
