const express = require("express");
const router = express.Router();
const { param, body, query } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");
const regex = require("../constants/regex");

// Loading Controllers
const {
  getMerchant,
  getMerchantById,
  getMerchantList,
  createMerchant,
  updateMerchant,
  deleteMerchantRequest,
  searchMerchants,
} = require("../controllers/merchantController.js");

router
  .route("/list") // admin can see all merchants
  .get(
    auth,
    role.checkRole(role.ROLES.Admin, role.ROLES.SuperAdmin),
    [
      query("searchterm").matches(regex.ALPHA_NUMERIC_WITHSPACE).optional().trim().escape(),
      query("sortby").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
      query("sortdirection").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
      query("pagenumber").isInt().optional().trim().escape(),
      query("pagesize").isInt().optional().trim().escape(),
    ],
    getMerchantList
  );

router.get(
  "/search/:string",
  auth,
  role.checkRole(role.ROLES.Admin, role.ROLES.SuperAdmin),
  searchMerchants
);

router
  .route("/")
  .get(auth, role.checkRole(role.ROLES.Merchant), getMerchant)
  // create merchant
  .post(
    auth,
    role.checkRole(role.ROLES.Admin),
    [
      body("name")
        .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
        .not()
        .isEmpty()
        .withMessage("Name is required")
        .trim()
        .escape(),
      body("companyName")
        .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
        .not()
        .isEmpty()
        .withMessage("companyName is required")
        .trim()
        .escape(),
      // body("registeredOfficeAddress")
      //   .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
      //   .withMessage("registeredOfficeAddress is required")
      //   .trim()
      //   .escape(),
      // body("distributionCenterAddress")
      //   .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
      //   .not()
      //   .isEmpty()
      //   .withMessage("distributionCenterAddress is required")
      //   .trim()
      //   .escape(),
      body("mainContact")
        .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
        .not()
        .isEmpty()
        .withMessage("mainContact is required")
        .trim()
        .escape(),
      body("internalContacts")
        .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
        .not()
        .isEmpty()
        .withMessage("internalContacts is required")
        .trim()
        .escape(),
      body("companyEmail")
        .isEmail()
        .not()
        .isEmpty()
        .withMessage("companyEmail is required")
        .normalizeEmail({ gmail_remove_dots: false }),
    ],
    createMerchant
  );

router
  .route("/:merchantId")
  .get(
    auth,
    role.checkRole(role.ROLES.Admin, role.ROLES.SuperAdmin),
    [param("merchantId").isMongoId().not().isEmpty()],
    getMerchantById
  )
  // update merchant
  .post(
    auth,
    role.checkRole(role.ROLES.Admin),
    [param("merchantId").isMongoId().not().isEmpty()],
    updateMerchant
  )
  // Request deletion of merchant to super admin
  .delete(
    auth,
    role.checkRole(role.ROLES.Admin),
    [param("merchantId").isMongoId().not().isEmpty()],
    deleteMerchantRequest
  );

module.exports = router;
