const express = require("express");
const { submitLead } = require("../controllers/submitLeadController");

const router = express.Router();

/**
 * POST /sendContacts
 * Алиас под OpenAPI-имя; тело — обычный JSON (`express.json()` на уровне приложения).
 */
router.post("/sendContacts", submitLead);

module.exports = router;
