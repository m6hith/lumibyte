const service = require("../services/sessions.service");
const createSession = async (req, res, next) => {
  try {
    const title =
      req.body && req.body.title ? String(req.body.title) : undefined;
    const session = await service.createSession(title);
    res.status(201).json(session);
  } catch (e) {
    next(e);
  }
};
const listSessions = async (req, res, next) => {
  try {
    const list = await service.listSessions();
    res.status(200).json(list);
  } catch (e) {
    next(e);
  }
};
const getSession = async (req, res, next) => {
  try {
    const sessionId = req.params.sessionId;
    const session = await service.getSession(sessionId);
    if (!session) return res.status(404).json({ error: "Session not found" });
    res.status(200).json(session);
  } catch (e) {
    next(e);
  }
};
const postMessage = async (req, res, next) => {
  try {
    const sessionId = req.params.sessionId;
    const { question, meta } = req.body || {};
    if (!question || typeof question !== "string")
      return res.status(400).json({ error: "question is required" });
    const assistantMessage = await service.addMessage(
      sessionId,
      question,
      meta || {}
    );
    if (!assistantMessage)
      return res.status(404).json({ error: "Session not found" });
    res.status(201).json(assistantMessage);
  } catch (e) {
    next(e);
  }
};
module.exports = { createSession, listSessions, getSession, postMessage };
