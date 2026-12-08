const express = require("express");
const router = express.Router();
const { query } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");

// Loading Controllers
const {
  create,
  list,
  read,
  update,
  applyCoupon,
  removeCoupon,
  deleteCoupon,
  sendGiftCard
} = require("../controllers/couponController");

// routes
router.route("/add").post(auth, applyCoupon);
router.route("/remove").post(auth, removeCoupon);

router
  .route("/")
  .get(
    auth,
    role.checkRole(role.ROLES.Admin, role.ROLES.SuperAdmin),
    [
      query("pagenumber").isInt().optional().trim().escape(),
      query("pagesize").isInt().optional().trim().escape(),
    ],
    list
  )
  .post(auth, role.checkRole(role.ROLES.Admin), create);

router
  .route("/:id")
  .get(auth, role.checkRole(role.ROLES.Admin, role.ROLES.SuperAdmin), read)
  .post(auth, role.checkRole(role.ROLES.Admin), update);

router.route("/delete/:id").post(auth, role.checkRole(role.ROLES.Admin), deleteCoupon);
router
  .route("/customer/giftcard")
  .post(auth,role.checkRole(role.ROLES.Admin),sendGiftCard);
module.exports = router;
