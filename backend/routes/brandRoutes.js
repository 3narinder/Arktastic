const express = require("express");
const router = express.Router();
const { param, body } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");
// const regex = require("../constants/regex");

// Loading Controllers
const {
  brandslist,
  getAllBrands,
  adminBrandsList,
  adminBrandSingle,
  adminBrandsCreate,
  SingleBrand,
  searchBrandByName,
  addToMerchant,
  removeFromMerchant,
  adminBrandUpdate,
  updateBrandsAccordingToProducts,
  removeBrand,
  searchMultipleBrandByName,
} = require("../controllers/brandController");

// OPEN
router.post("/getbrands/", brandslist);
router.get("/getallbrands/", getAllBrands);
router.get("/getsinglebrand/:name", SingleBrand);

// ADMIN
router
  .route("/adminbrand/")
  .get(auth, role.checkRole(role.ROLES.Admin, role.ROLES.SuperAdmin), adminBrandsList)
  .post(auth, role.checkRole(role.ROLES.Admin), adminBrandsCreate)
  .put(auth, role.checkRole(role.ROLES.Admin), updateBrandsAccordingToProducts);

router
  .route("/adminbrand/:id")
  .get(auth, adminBrandSingle)
  .put(auth, role.checkRole(role.ROLES.Admin), adminBrandUpdate);

// MERCHANT
router.get("/searchbrand/:string", auth, role.checkRole(role.ROLES.Admin), searchBrandByName);
router.get("/search/:string", auth, role.checkRole(role.ROLES.Admin), searchMultipleBrandByName);

router.route("/addtomerchant/:id").post(auth, role.checkRole(role.ROLES.Admin), addToMerchant);
router
  .route("/removefrommerchant/:id")
  .post(auth, role.checkRole(role.ROLES.Admin), removeFromMerchant);
router.route("/remove/:id").post(auth, role.checkRole(role.ROLES.Admin), removeBrand);
module.exports = router;
