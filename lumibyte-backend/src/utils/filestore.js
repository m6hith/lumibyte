const fs = require("fs").promises;
const path = require("path");
const ensureDir = async (dir) => {
  try {
    await fs.mkdir(dir, { recursive: true });
  } catch (e) {}
};
const readJson = async (filePath) => {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw || "null");
  } catch (e) {
    if (e.code === "ENOENT") return null;
    throw e;
  }
};
const writeJson = async (filePath, data) => {
  const dir = path.dirname(filePath);
  await ensureDir(dir);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
};
const exists = async (filePath) => {
  try {
    await fs.access(filePath);
    return true;
  } catch (e) {
    return false;
  }
};
module.exports = { ensureDir, readJson, writeJson, exists };
