const express = require("express");
const router = express.Router();
const { param, body } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");
const regex = require("../constants/regex");

// Loading Controllers
const {
  createTag,
  listTags,
  readTag,
  removeProductTagAndDeleteTag,
  addTagtoProducts,
  removeTagFromProducts,
  removeTagFromAllProducts,
  updateTagsAndProductsTag,
} = require("../controllers/offerTagsController");

// routes

router.post(
  "/",
  auth,
  role.checkRole(role.ROLES.Admin),
  [
    body("name")
      .matches(regex.ALPHA_WITHSPACE)
      .not()
      .isEmpty()
      .withMessage("User must enter valid Tag.")
      .trim()
      .escape(),
  ],
  createTag
);

router.get("/", listTags);

router
  .route("/:id/products")
  .post(auth, role.checkRole(role.ROLES.Admin), addTagtoProducts)
  .delete(auth, role.checkRole(role.ROLES.Admin), removeTagFromProducts);

router
  .route("/:id/products/all")
  .delete(auth, role.checkRole(role.ROLES.Admin), removeTagFromAllProducts);

router.route("/:id/update").post(auth, role.checkRole(role.ROLES.Admin), updateTagsAndProductsTag);

router
  .route("/:id")
  .get(auth, role.checkRole(role.ROLES.Admin), readTag)
  .delete(auth, role.checkRole(role.ROLES.Admin), removeProductTagAndDeleteTag);

module.exports = router;
