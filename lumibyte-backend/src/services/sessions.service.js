const path = require("path");
const filestore = require("../utils/filestore");
const idgen = require("../utils/idgen");
const config = require("../config");
const mockService = require("./mock.service");
const indexFile = path.join(config.DATA_DIR, "sessions-index.json");
const sessionsDir = path.join(config.DATA_DIR, "sessions");
const ensureIndexExists = async () => {
  const existing = await filestore.readJson(indexFile);
  if (!existing) {
    await filestore.writeJson(indexFile, []);
  }
};
const createSession = async (title) => {
  await ensureIndexExists();
  const sessionId = idgen.generateId();
  const createdAt = new Date().toISOString();
  const sessionTitle = title || `Session ${createdAt}`;
  const meta = {
    sessionId,
    title: sessionTitle,
    createdAt,
    lastUpdated: createdAt,
    latestMessagePreview: "",
  };
  const sessionFile = path.join(sessionsDir, `${sessionId}.json`);
  const sessionData = {
    sessionId,
    title: sessionTitle,
    createdAt,
    lastUpdated: createdAt,
    messages: [],
  };
  await filestore.writeJson(sessionFile, sessionData);
  const index = (await filestore.readJson(indexFile)) || [];
  index.unshift(meta);
  await filestore.writeJson(indexFile, index);
  return meta;
};
const listSessions = async () => {
  await ensureIndexExists();
  const index = (await filestore.readJson(indexFile)) || [];
  return index;
};
const getSession = async (sessionId) => {
  const sessionFile = path.join(sessionsDir, `${sessionId}.json`);
  const session = await filestore.readJson(sessionFile);
  return session;
};
const addMessage = async (sessionId, question, meta) => {
  const sessionFile = path.join(sessionsDir, `${sessionId}.json`);
  const session = await filestore.readJson(sessionFile);
  if (!session) return null;
  const userMessage = {
    messageId: idgen.generateId(),
    role: "user",
    text: question,
    createdAt: new Date().toISOString(),
  };
  session.messages.push(userMessage);
  const assistantPayload = await mockService.generateAssistantReply(
    question,
    meta
  );
  const assistantMessage = {
    messageId: idgen.generateId(),
    role: "assistant",
    text: assistantPayload.text,
    table: assistantPayload.table || null,
    createdAt: new Date().toISOString(),
    feedback: { likes: 0, dislikes: 0 },
  };
  session.messages.push(assistantMessage);
  session.lastUpdated = new Date().toISOString();
  await filestore.writeJson(sessionFile, session);
  const index = (await filestore.readJson(indexFile)) || [];
  const idx = index.findIndex((i) => i.sessionId === sessionId);
  if (idx !== -1) {
    index[idx].lastUpdated = session.lastUpdated;
    index[idx].latestMessagePreview = assistantMessage.text.slice(0, 200);
    const item = index.splice(idx, 1)[0];
    index.unshift(item);
  }
  await filestore.writeJson(indexFile, index);
  return assistantMessage;
};
module.exports = { createSession, listSessions, getSession, addMessage };
