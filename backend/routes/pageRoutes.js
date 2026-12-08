const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/roles");

// Loading Controllers
const {
  getPages,
  updatePage,
  createPages,
  getBuildPage,
  pagesListDashboard,
  generateSitemap,
  generatePageCombinations,
  getSinglePage,
  getISR,
  addPreset,
  removePreset,
  getPreset,
  createVersion,
  changeVersion,
  getVersion,
  getVersions,
  updateVersion,
} = require("../controllers/pagesController");

router.route("/").get(getPages).post(auth, role.checkRole(role.ROLES.Admin), createPages);
router.route("/data").post(getBuildPage);
router.route("/generatepages").post(generatePageCombinations);
router.route("/isr").post(getISR);
// router.route("/test").post(testGen);
router.route("/update").post(updatePage);
router.route("/update/version").post(updateVersion);
router.route("/slug/search").get(pagesListDashboard);
router.route("/sitemap").get(generateSitemap);

router.route("/dashboard").post(getSinglePage);
router.route("/dashboard/version/create").post(createVersion);
router.route("/dashboard/version/change").post(changeVersion);
router.route("/dashboard/version/:id").get(getVersions).post(getVersion);

// .delete("");

// --------- PRESET ROUTES ----------
router
  .route("/preset")

  .post(auth, role.checkRole(role.ROLES.Admin), addPreset)
  .delete(auth, role.checkRole(role.ROLES.Admin), removePreset);

router.route("/preset/:type").get(getPreset);
module.exports = router;
