const express = require("express");
const router = express.Router();
const { query } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");
const regex = require("../constants/regex");

// Loading Controllers
const {
  getOrderProducts,
  getSingleOrderProduct,
  getSingleOrderProductUser,
  acceptOrderProduct,
  InvoicesList,
  changeStatus,
  update,
  returnRequest,
  addOrderProductNotes,
} = require("../controllers/orderProductController.js");

router
  .route("/")
  .get(
    auth,
    role.checkRole(role.ROLES.Merchant, role.ROLES.Admin, role.ROLES.SuperAdmin),
    [
      query("searchterm").matches(regex.ALPHA_NUMERIC_WITHSPACE).optional().trim().escape(),
      query("sortby").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
      query("sortdirection").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
      query("pagenumber").isInt().optional().trim().escape(),
      query("pagesize").isInt().optional().trim().escape(),
    ],
    getOrderProducts
  );
router
  .route("/invoices")
  .get(
    auth,
    role.checkRole(role.ROLES.Merchant, role.ROLES.Admin, role.ROLES.SuperAdmin),
    [
      query("searchterm").matches(regex.ALPHA_NUMERIC_WITHSPACE).optional().trim().escape(),
      query("sortby").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
      query("sortdirection").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
      query("pagenumber").isInt().optional().trim().escape(),
      query("pagesize").isInt().optional().trim().escape(),
    ],
    InvoicesList
  );
router
  .route("/single/:id")
  .get(
    auth,
    role.checkRole(role.ROLES.Merchant, role.ROLES.Admin, role.ROLES.Customer),
    getSingleOrderProduct
  )
  .post(auth, role.checkRole(role.ROLES.Admin), update);

router.route("/changestatus/:id").post(changeStatus);
router.route("/returnrequest/:id").post(auth, role.checkRole(role.ROLES.Customer), returnRequest);
router.route("/notes/:id").post(auth, role.checkRole(role.ROLES.Admin), addOrderProductNotes);

router
  .route("/customer/:id")
  .get(auth, role.checkRole(role.ROLES.Customer), getSingleOrderProductUser);

router.route("/accept/:id").post(acceptOrderProduct);

module.exports = router;
