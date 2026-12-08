const {
  list,
  getPro,
  getProductInsights,
  generateSheet,
  sendSchema,
} = require("../controllers/reportController");

const router = require("express").Router();

router.route("/").get(list);
// router.route("/export").post(generateSheet);
// router.route("/schema/:source").get(sendSchema);
router.route("/advanced").get(getProductInsights);

module.exports = router;
