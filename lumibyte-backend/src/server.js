const app = require("./app");
const config = require("./config");
const http = require("http");
const server = http.createServer(app);
const port = config.PORT || 4000;
server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
