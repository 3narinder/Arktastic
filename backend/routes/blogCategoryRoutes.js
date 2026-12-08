const express = require("express");
const router = express.Router();
const { param, body } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");
const regex = require("../constants/regex");

// Loading Controllers
const { create, read, update, remove, list } = require("../controllers/blogCategoryController");

// routes
router.post(
  "/",
  auth,
  role.checkRole(role.ROLES.Admin),
  [
    body("name")
      .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
      .not()
      .isEmpty()
      .withMessage("User must enter valid post name.")
      .trim()
      .escape(),
  ],
  create
);

router.get("/", list);

router
  .route("/:id")
  .get(read)
  .post(auth, update)
  .delete(auth, role.checkRole(role.ROLES.Admin), remove);

module.exports = router;
