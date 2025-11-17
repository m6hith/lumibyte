const path = require("path");
const filestore = require("../utils/filestore");
const config = require("../config");
const tablesDir = path.join(config.DATA_DIR, "tables");
const readTable = async (name) => {
  const file = path.join(tablesDir, `${name}.json`);
  const t = await filestore.readJson(file);
  return t;
};
const listTables = async () => {
  return [];
};
const generateAssistantReply = async (question, meta) => {
  const tableType = meta && meta.tableType ? String(meta.tableType) : null;
  let table = null;
  if (tableType) {
    table = await readTable(tableType);
  }
  if (!table) {
    const fallback = await readTable("sales_table");
    table = fallback;
  }
  const text = `Mock answer for: ${question}`;
  return { text, table };
};
const getTable = async (name) => {
  return await readTable(name);
};
module.exports = { generateAssistantReply, getTable, listTables };
