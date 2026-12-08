const express = require("express");
const router = express.Router();
const { query } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");
const regex = require("../constants/regex");

// const { calledBySchedular } = require("../");

// Loading Controllers
const {
  adminProductLister,
  searchProducts,
  getAllProducts,
  getDashboardProducts,
  seoProducts,
  seoExports,
  getProductsSigma,
} = require("../controllers/productSearchController.js");

// navigation search
router.route("/").get(
  [
    query("color").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
    query("season").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
    query("productCollection").matches(regex.ALPHA_NUMERIC_WITHSPACE).optional().trim().escape(),
    query("search").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).optional().trim().escape(),
    query("sortby").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
    // query("sortdir").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
    query("pagenumber").isInt().optional().trim().escape(),
  ],
  searchProducts
);

// dashboard side
router
  .route("/dashboard")
  .get(
    auth,
    role.checkRole(role.ROLES.Merchant, role.ROLES.Admin, role.ROLES.SuperAdmin),
    [
      query("searchterm").matches(regex.ALPHA_NUMERIC_WITHSPACE).optional().trim().escape(),
      query("sortby").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
      query("sortdirection").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
      query("pagenumber").isInt().optional().trim().escape(),
      query("pagesize").isInt().optional().trim().escape(),
      query("merchant").isMongoId().optional().trim().escape(),
    ],
    getDashboardProducts
  );

// router.route("/addpro/").post(addpro);
// router.route("/csv").get(calledBySchedular);
router.route("/search").get(getAllProducts);
// router.route("/sigma").get(getProductsSigma);
router.route("/seo").get(seoProducts);

module.exports = router;
