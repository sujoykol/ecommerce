const express = require("express");
const router = express.Router();
const upload = require("../middleware/sitesetting");
const settingController = require("../controllers/settingController");
// Routes
router.get("/", settingController.getSettings);
router.post("/",upload.single("logo"),settingController.updateSettings);

module.exports = router;
