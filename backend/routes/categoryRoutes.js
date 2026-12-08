const express = require("express");
const router = express.Router();
const { param, body } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");
const regex = require("../constants/regex");

// Loading Controllers
const { create, read, update, remove, list, search } = require("../controllers/categoryController");

// routes
router.get(
  "/search/:string",
  // auth,
  // role.checkRole(role.ROLES.Admin),
  search
);

router.post(
  "/",
  auth,
  role.checkRole(role.ROLES.Admin),
  [
    body("name")
      .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
      .not()
      .isEmpty()
      .withMessage("User must enter valid category.")
      .trim()
      .escape(),
  ],
  create
);

router.get("/", list);

router.get("/:slug", [param("slug").isSlug()], read);

router.put(
  "/:slug",
  auth,
  role.checkRole(role.ROLES.Admin),
  [
    param("slug").isSlug(),
    body("name")
      .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
      .withMessage("User must enter valid category.")
      .trim()
      .escape(),
    // body('parent').matches( regex.ALPHA_WITHSPACE ).withMessage("User must enter valid parent.").trim().escape()
  ],
  update
);

router.delete("/:slug", auth, role.checkRole(role.ROLES.Admin), [param("slug").isSlug()], remove);

module.exports = router;
