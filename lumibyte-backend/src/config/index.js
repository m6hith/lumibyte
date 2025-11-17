const path = require("path");
module.exports = {
  PORT: process.env.PORT || 4000,
  DATA_DIR: path.resolve(__dirname, "..", "data"),
};
