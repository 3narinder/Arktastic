const {
  createEnquiry,
  testCustomer,
  getAllEnquiries,
  getAllExports,
  testMail,
} = require("../controllers/enquiryController");

const router = require("express").Router();

router.route("/").get(getAllEnquiries).post(createEnquiry);
router.route("/testemail").get(testCustomer);
router.route("/customerexport").get(getAllExports);
router.route("/email").get(testMail);

module.exports = router;
