const express = require("express");
const router = express.Router();
const { param, body, query } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");
const regex = require("../constants/regex");

// For Reference
// const multer = require("multer");

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },
//   filename: (req, file, cb) => {
//     cb(null, "101" + "-" + file.originalname);
//   },
// });

// const uploadStorage = multer({ storage: storage });

// Loading Controllers
const {
  createProduct,
  getSingleProduct,
  getSingleProductBySlug,
  updateProduct,
  deleteProduct,
  checkForProductDuplicates,
  relatedProducts,
  getProductsLiveStock,
  getCartProductsLiveStock,
  permaLinkCheck,
  bulkUnlimitedStock,
  findCustomersForProduct,
} = require("../controllers/productController.js");
const { calledBySchedular } = require("../temp");

router.route("/").post(
  auth,
  role.checkRole(role.ROLES.Merchant),
  // [
  //   body("name")
  //     .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
  //     .withMessage("Name is Invalid")
  //     .not()
  //     .isEmpty()
  //     .withMessage("Name is required")
  //     .trim()
  //     .escape(),
  //   body("brand")
  //     .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
  //     .withMessage("brand is Invalid")
  //     .not()
  //     .isEmpty()
  //     .withMessage("brand is required")
  //     .trim()
  //     .escape(),
  //   body("season").matches(regex.ALPHA_WITHSPACE).withMessage("season is Invalid").trim().escape(),
  //   body("images").not().isEmpty().withMessage("images is required"),
  //   body("madein").matches(regex.ALPHA_NUMERIC_SPECIAL_CASE).withMessage("Madein is Invalid").trim().escape(),
  //   // body("description")
  //   //   .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
  //   //   .withMessage("description is not valid")
  //   //   .trim()
  //   //   .escape(),
  //   // todo - type of gender to be discussed.
  //   body("gender")
  //     .matches(regex.ALPHA_WITHSPACE)
  //     .withMessage("gender is Invalid")
  //     .not()
  //     .isEmpty()
  //     .withMessage("gender is required")
  //     .trim()
  //     .escape(),
  //   body("department")
  //     .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
  //     .withMessage("department is Invalid")
  //     .not()
  //     .isEmpty()
  //     .withMessage("department is required")
  //     .trim()
  //     .escape(),
  //   body("category")
  //     .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
  //     .withMessage("category is Invalid")
  //     .not()
  //     .isEmpty()
  //     .withMessage("Sub Department is required")
  //     .trim()
  //     .escape(),
  //   body("color").matches(regex.ALPHA_WITHSPACE).withMessage("color is Invalid").trim().escape(),
  //   body("defaultPrice")
  //     .isFloat()
  //     .withMessage("defaultPrice is Invalid")
  //     .not()
  //     .isEmpty()
  //     .withMessage("defaultPrice is required")
  //     .trim()
  //     .escape(),
  //   body("composition")
  //     .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
  //     .withMessage("composition is Invalid")
  //     .not()
  //     .isEmpty()
  //     .withMessage("composition is required")
  //     .trim()
  //     .escape(),
  //   body("uType")
  //     .matches(regex.ALPHA_WITHSPACE)
  //     .withMessage("uType is Invalid")
  //     .not()
  //     .isEmpty()
  //     .withMessage("You have to add either UPC or EAN")
  //     .trim()
  //     .escape(),
  //   body("productCollection")
  //     .matches(regex.ALPHA_NUMERIC_WITHSPACE)
  //     .withMessage("productCollection is not valid")
  //     .trim()
  //     .escape(),
  // ],
  createProduct
);

router
  .route("/single/:id")
  .get(
    auth,
    role.checkRole(role.ROLES.Merchant, role.ROLES.Admin, role.ROLES.SuperAdmin),
    [param("id").isMongoId().not().isEmpty()],
    getSingleProduct
  )
  .put(
    auth,
    role.checkRole(role.ROLES.Merchant, role.ROLES.Admin),
    [
      param("id").isMongoId().not().isEmpty(),
      // body("name")
      //   .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
      //   .withMessage("Name is Invalid")
      //   .not()
      //   .isEmpty()
      //   .withMessage("Name is required")
      //   .trim()
      //   .escape(),
      // body("brand")
      //   .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
      //   .withMessage("brand is Invalid")
      //   .not()
      //   .isEmpty()
      //   .withMessage("brand is required")
      //   .trim(),
      // // .escape(),
      // body("season")
      //   .matches(regex.ALPHA_WITHSPACE)
      //   .withMessage("season is Invalid")
      //   .trim()
      //   .escape(),
      // body("images").not().isEmpty().withMessage("images is required"),
      // body("madein")
      //   .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
      //   .withMessage("Madein is Invalid")
      //   .trim()
      //   .escape(),
      // body("description")
      //   .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
      //   .withMessage("description is not valid")
      //   .trim()
      //   .escape(),
      // todo - type of gender to be discussed.
      // body("gender")
      //   .matches(regex.ALPHA_WITHSPACE)
      //   .withMessage("gender is Invalid")
      //   .not()
      //   .isEmpty()
      //   .withMessage("gender is required")
      //   .trim()
      //   .escape(),
      // body("department")
      //   .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
      //   .withMessage("department is Invalid")
      //   .not()
      //   .isEmpty()
      //   .withMessage("department is required")
      //   .trim()
      //   .escape(),
      // body("category")
      //   .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
      //   .withMessage("category is Invalid")
      //   .not()
      //   .isEmpty()
      //   .withMessage("Sub Department is required")
      //   .trim()
      //   .escape(),
      // body("color")
      //   .matches(regex.ALPHA_WITHSPACE)
      //   .withMessage("color is Invalid")
      //   .trim()
      //   .escape(),
      // body("defaultPrice")
      //   .isFloat()
      //   .withMessage("defaultPrice is Invalid")
      //   .not()
      //   .isEmpty()
      //   .withMessage("defaultPrice is required")
      //   .trim()
      //   .escape(),
      // body("composition")
      //   .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
      //   .withMessage("composition is Invalid")
      //   .not()
      //   .isEmpty()
      //   .withMessage("composition is required")
      //   .trim()
      //   .escape(),
      // body("uType")
      //   .matches(regex.ALPHA_WITHSPACE)
      //   .withMessage("uType is Invalid")
      //   .not()
      //   .isEmpty()
      //   .withMessage("You have to add either UPC or EAN")
      //   .trim()
      //   .escape(),
      // body("productCollection")
      //   .matches(regex.ALPHA_NUMERIC_WITHSPACE)
      //   .withMessage("productCollection is not valid")
      //   .trim()
      //   .escape(),
    ],
    updateProduct
  )
  .delete(
    auth,
    role.checkRole(role.ROLES.Merchant, role.ROLES.Admin),
    [param("id").isMongoId().not().isEmpty()],
    deleteProduct
  );

router.route("/slug/:slug").get(getSingleProductBySlug)[param("slug").isSlug().not().isEmpty()];

router.route("/customers/:id").get(findCustomersForProduct);

// For Reference
// router
//   .route("/addmulti")
//   .post(
//     auth,
//     role.checkRole(role.ROLES.Merchant),
//     [uploadStorage.single("file")],
//     createMultiProducts
//   );

router.route("/checkforproductduplicates").post(
  auth,
  role.checkRole(role.ROLES.Merchant),
  // [
  //   body("*.productSku")
  //     .matches(regex.ALPHA_NUMERIC_WITHSPACE)
  //     .withMessage("productSku is Invalid")
  //     .not()
  //     .isEmpty()
  //     .withMessage("productSku is required")
  //     .trim()
  //     .escape(),
  //   body("*.brand")
  //     .matches(regex.ALPHA_NUMERIC_WITHSPACE)
  //     .withMessage("brand is Invalid")
  //     .not()
  //     .isEmpty()
  //     .withMessage("brand is required")
  //     .trim()
  //     .escape(),
  // ],
  checkForProductDuplicates
);

router.route("/related").get(relatedProducts);

router
  .route("/stock")
  .post([body("productIds.*").isMongoId().not().isEmpty()], getProductsLiveStock);

router
  .route("/cart/stock")
  .post(auth, role.checkRole(role.ROLES.Customer), getCartProductsLiveStock);

router.route("/linkcheck").post(auth, role.checkRole(role.ROLES.Admin), permaLinkCheck);
router
  .route("/managebulkstock")
  .post(auth, role.checkRole(role.ROLES.Merchant), bulkUnlimitedStock);

router.route("/temp").get(calledBySchedular);

module.exports = router;
