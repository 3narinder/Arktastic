const express = require("express");
const router = express.Router();
const { param } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");

// // Loading Controllers
const {
  getOrder,
  getOrders,
  getAllOrder,
  getOrderInvoice,
  getSingleOrder,
} = require("../controllers/orderController.js");

router.route("/listorder").get(auth, role.checkRole(role.ROLES.Customer), getOrder);
router.route("/listorders").get(auth, role.checkRole(role.ROLES.Merchant), getOrders);
router.route("/listallorders").get(auth, role.checkRole(role.ROLES.Admin), getAllOrder);
router.route("/singleorder").get(auth, role.checkRole(role.ROLES.Admin), getSingleOrder);

router
  .route("/invoice/:orderId")
  .get(
    auth,
    [param("orderId").isMongoId().not().isEmpty().withMessage("Order Id should not be empty")],
    getOrderInvoice
  );

module.exports = router;
