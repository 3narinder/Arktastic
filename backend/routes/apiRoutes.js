const express = require("express");
const router = express.Router();
// Loading Controllers
const { emSendCustomersBasedOnProducts, syncContacts } = require("../controllers/apiController");
const auth = require("../middleware/auth");
const role = require("../middleware/roles");

router
  .route("/em-product-based-customers")
  .post(auth, role.checkRole(role.ROLES.Admin), emSendCustomersBasedOnProducts);
router.route("/sync").get(syncContacts);

module.exports = router;
