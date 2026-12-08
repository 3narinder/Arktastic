const express = require("express");
const { param, body } = require("express-validator");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/roles");
const regex = require("../constants/regex");

// Loading Controllers
const {
  getAllCollections,
  searchCollections,
  createCollection,
  getSingleCollection,
  updateCollection,
  deleteCollection,
  getCollectionBasedOnLocationTag,
  addProductsToCollection,
  removeProductsFromCollection,
  removeAllProductsFromCollection,
} = require("../controllers/collectionController.js");

router.route("/search/:query").get(auth, role.checkRole(role.ROLES.Admin), searchCollections);

router
  .route("/")
  .get(getAllCollections)
  .post(auth, role.checkRole(role.ROLES.Admin), createCollection);

router
  .route("/:id")
  .get(auth, [param("id").isMongoId().not().isEmpty()], getSingleCollection)
  .post(
    auth,
    role.checkRole(role.ROLES.Admin),
    // [
    //   param("id").isMongoId().not().isEmpty(),
    //   body("poster")
    //     .isURL()
    //     .withMessage("Poster url is Invalid")
    //     .not()
    //     .isEmpty()
    //     .withMessage("Poster url is required"),
    //   body("seoCollectionName")
    //     .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
    //     .withMessage("SeoCollectionName is Invalid")
    //     .not()
    //     .isEmpty()
    //     .withMessage("SeoCollectionName is required")
    //     .trim()
    //     .escape(),
    //   // body("images").isURL().withMessage("Images url is Invalid"),
    //   body("collectionType")
    //     .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
    //     .withMessage("CollectionType is Invalid")
    //     .not()
    //     .isEmpty()
    //     .withMessage("CollectionType is required")
    //     .trim()
    //     .escape(),
    //   body("collectionLocationTag")
    //     .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
    //     .withMessage("collectionLocationTag is Invalid")
    //     .trim()
    //     .escape(),
    //   body("description")
    //     .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
    //     .withMessage("Description is Invalid")
    //     .trim()
    //     .escape(),
    //   body("tag")
    //     .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
    //     .withMessage("Tag is Invalid")
    //     .trim()
    //     .escape(),
    // ],
    updateCollection
  )
  .delete(
    auth,
    role.checkRole(role.ROLES.Admin),
    [param("id").isMongoId().not().isEmpty()],
    deleteCollection
  );

router
  .route("/locationtag/:collectionLocationTag")
  .get(
    [
      param("collectionLocationTag")
        .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
        .withMessage("collectionLocationTag is Invalid")
        .not()
        .isEmpty()
        .withMessage("collectionLocationTag is Required"),
    ],
    getCollectionBasedOnLocationTag
  );

router
  .route("/:id/products")
  .post(
    auth,
    role.checkRole(role.ROLES.Admin),
    [
      param("id").isMongoId().not().isEmpty(),
      body("brand")
        .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
        .withMessage("Brand is Invalid")
        .trim()
        .escape(),
      body("category")
        .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
        .withMessage("Category is Invalid")
        .trim()
        .escape(),
    ],
    addProductsToCollection
  )
  .delete(
    auth,
    role.checkRole(role.ROLES.Admin),
    [param("id").isMongoId().not().isEmpty()],
    removeProductsFromCollection
  );

router
  .route("/:id/products/all")
  .delete(auth, role.checkRole(role.ROLES.Admin), removeAllProductsFromCollection);

module.exports = router;
