const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/roles");

// Loading Controllers
const { getSystemSettings, updateSettings } = require("../controllers/systemSettingsController");

router
  .route("/:name")
  .get(auth, role.checkRole(role.ROLES.Admin), getSystemSettings)
  .put(auth, role.checkRole(role.ROLES.Admin), updateSettings);

module.exports = router;
