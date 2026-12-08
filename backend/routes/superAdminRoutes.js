const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/roles");

// Loading Controllers
const { getLogs, changePermissions } = require("../controllers/superAdminController");

router.route("/permissions").post(auth, role.checkRole(role.ROLES.SuperAdmin), changePermissions);

router.route("/logs").get(auth, role.checkRole(role.ROLES.SuperAdmin), getLogs);

module.exports = router;
