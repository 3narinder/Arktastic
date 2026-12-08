const express = require("express");
const router = express.Router();
const { param, query } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");
const regex = require("../constants/regex");

// Loading Controllers
const {
  getCustomerDetail,
  getCustomerDetailForEmail,
  getCustomerList,
  getSingleCustomer,
  updateCustomerBannedFlag,
  addToWishlist,
  getWishlist,
  removeFromWishlist,
  addProductToCart,
  updateCart,
  getTemporaryCartDetails,
  getCart,
  triggerAbandonedCartMail,
  emptyCart,
  removeCustomer,
  getAdminSideSingleCustomer,
  updateCustomer,
  customerSearch,
} = require("../controllers/customerController.js");

router
  .route("/list")
  .get(
    auth,
    role.checkRole(role.ROLES.Admin),
    [
      query("searchterm").matches(regex.ALPHA_NUMERIC_WITHSPACE).optional().trim().escape(),
      query("sortby").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
      query("sortdirection").matches(regex.ALPHA_WITHSPACE).optional().trim().escape(),
      query("pagenumber").isInt().optional().trim().escape(),
      query("pagesize").isInt().optional().trim().escape(),
    ],
    getCustomerList
  );
router.route("/search").post(customerSearch);

router
  .route("/single/:customerId")
  .get(
    auth,
    role.checkRole(role.ROLES.Admin),
    [param("customerId").isMongoId().not().isEmpty()],
    getSingleCustomer
  )
  .put(
    auth,
    role.checkRole(role.ROLES.Admin),
    [param("customerId").isMongoId().not().isEmpty()],
    updateCustomerBannedFlag
  );

router.route("/detail").get(auth, getCustomerDetail);

router.route("/detail/email").get(auth, getCustomerDetailForEmail);

router.route("/getcustomer/:id").get(getAdminSideSingleCustomer);

router.route("/delete/:id").get(removeCustomer);

router.route("/update/:id").post(updateCustomer);

router.route("/wishlist").get(auth, getWishlist);

router
  .route("/wishlist/:productId")
  .post(
    auth,
    [param("productId").isMongoId().not().isEmpty().withMessage("Product id should not be empty")],
    addToWishlist
  )
  .delete(
    auth,
    [param("productId").isMongoId().not().isEmpty().withMessage("Product id should not be empty")],
    removeFromWishlist
  );

router.route("/local/cart").put(getTemporaryCartDetails);

router
  .route("/cart")
  .get(auth, getCart)
  .post(
    auth,
    // [
    //   check("cart.*._id").isMongoId().not().isEmpty(),
    //   check("cart.*.quantity").isInt().trim().escape(),
    //   check("cart.*.size").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).trim().escape(),
    //   check("cart.*.sku").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).trim().escape(),
    //   check("cart.*.color").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).trim().escape(),
    //   // check("cart.*.merchant").isMongoId().not().isEmpty(),
    // ],
    addProductToCart
  )
  .put(
    auth,
    // [
    //   check("cart.*._id").isMongoId().not().isEmpty(),
    //   check("cart.*.quantity").isInt().trim().escape(),
    //   check("cart.*.size").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).trim().escape(),
    //   check("cart.*.sku").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).trim().escape(),
    //   check("cart.*.color").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).trim().escape(),
    //   // check("cart.*.merchant").isMongoId().not().isEmpty(),
    // ],
    updateCart
  )
  .delete(auth, emptyCart);

router
  .route("/abandonedCart")
  .post(auth, role.checkRole(role.ROLES.Admin), triggerAbandonedCartMail);

module.exports = router;
