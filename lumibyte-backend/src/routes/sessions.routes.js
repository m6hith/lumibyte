const express = require("express");
const router = express.Router();
const controller = require("../controllers/sessions.controller");
router.post("/", controller.createSession);
router.get("/", controller.listSessions);
router.get("/:sessionId", controller.getSession);
router.post("/:sessionId/messages", controller.postMessage);
module.exports = router;
