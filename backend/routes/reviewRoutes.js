const express = require("express");
const router = express.Router();
const { param, body, query } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");
const regex = require("../constants/regex");

// Loading Controllers
const {
  getProductReviewList,
  getReviewList,
  checkForReviewEligibility,
  createReview,
  getReview,
  updateReview,
} = require("../controllers/reviewController");

// routes
router
  .route("/product/:productId")
  .get(
    [
      param("productId").isMongoId().not().isEmpty(),
      query("sortby").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
      query("sortdirection").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
      query("pagenumber").isInt().optional().trim().escape(),
      query("pagesize").isInt().optional().trim().escape(),
    ],
    getProductReviewList
  );

router
  .route("/")
  .get(
    [
      query("isenabled").isBoolean().optional().trim().escape(),
      query("sortby").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
      query("sortdirection").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
      query("pagenumber").isInt().optional().trim().escape(),
      query("pagesize").isInt().optional().trim().escape(),
    ],
    getReviewList
  )
  .post(
    auth,
    role.checkRole(role.ROLES.Customer,role.ROLES.Admin),
    [
      body("productId").isMongoId().not().isEmpty(),
      body("title").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).not().isEmpty().trim().escape(),
      body("comment").optional(),
    ],
    createReview
  );

router
  .route("/single/:reviewId")
  .get(auth,getReview)
  .put(
    auth,
    role.checkRole(role.ROLES.Customer, role.ROLES.Admin),
    [
      param("reviewId").isMongoId().not().isEmpty(),
    ],
    updateReview
  );

router
  .route("/checkforeligibility")
  .post(
    auth,
    role.checkRole(role.ROLES.Customer),
    [body("productId").isMongoId().not().isEmpty()],
    checkForReviewEligibility
  );

module.exports = router;
