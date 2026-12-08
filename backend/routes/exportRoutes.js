const express = require("express");
const router = express.Router();
const { body } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");
const regex = require("../constants/regex");

// Loading Controllers
const { generateFacebookExport, generateGoogleExport ,customFieldsProductsExport} = require("../controllers/exportController");

// routes
router
  .route("/facebook")
  .post(
    auth,
    role.checkRole(role.ROLES.Admin),
    [
      body("gender").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).optional().trim().escape(),
      body("brand").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).optional().trim().escape(),
      body("department").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).optional().trim().escape(),
      body("category").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).optional().trim().escape(),
      body("productType").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).optional().trim().escape(),
      body("merchant").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).optional().trim().escape(),
    ],
    generateFacebookExport
  );

router
  .route("/google")
  .post(
    auth,
    role.checkRole(role.ROLES.Admin),
    [
      body("gender").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).optional().trim().escape(),
      body("brand").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).optional().trim().escape(),
      body("department").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).optional().trim().escape(),
      body("category").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).optional().trim().escape(),
      body("productType").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).optional().trim().escape(),
      body("merchant").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).optional().trim().escape(),
    ],
    generateGoogleExport
  );

  router
  .route("/products/customexport")
  .post(
    auth,
    role.checkRole(role.ROLES.Admin),
    customFieldsProductsExport
  );


module.exports = router;
