const express = require("express");
const router = express.Router();
const { param, body } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");
const regex = require("../constants/regex");

// Loading Controllers
const {
  create,
  update,
  remove,
  list,
  read,
  searchDepartment,
  listCategories,
} = require("../controllers/departmentController");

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
      .withMessage("User must enter valid department.")
      .trim()
      .escape(),
  ],
  create
);

router.get("/", list);
router.get("/categories/:slug", listCategories);

router.get("/search/:string", searchDepartment);

router.get("/:slug", [param("slug").isSlug()], read);

router.put(
  ":slug",
  auth,
  role.checkRole(role.ROLES.Admin),
  [
    param("slug").isSlug(),
    body("name")
      .matches(regex.ALPHA_WITHSPACE)
      .not()
      .isEmpty()
      .withMessage("User must enter valid department.")
      .trim()
      .escape(),
  ],
  update
);

router.delete("/:slug", auth, role.checkRole(role.ROLES.Admin), [param("slug").isSlug()], remove);

module.exports = router;
