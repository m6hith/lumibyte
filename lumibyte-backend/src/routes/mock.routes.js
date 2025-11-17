const express = require("express");
const router = express.Router();
const controller = require("../controllers/mock.controller");
router.get("/table/:name", controller.getTable);
module.exports = router;
