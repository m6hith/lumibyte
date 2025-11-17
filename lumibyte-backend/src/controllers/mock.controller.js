const service = require("../services/mock.service");
const getTable = async (req, res, next) => {
  try {
    const name = req.params.name;
    const table = await service.getTable(name);
    if (!table) return res.status(404).json({ error: "Table not found" });
    res.status(200).json(table);
  } catch (e) {
    next(e);
  }
};
module.exports = { getTable };
