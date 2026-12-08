const express = require("express");
// const { param, body, query } = require("express-validator");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/roles");

// Loading Controllers
const {
  sendinvoice,
  returnEmailToAdmin,

  deliveryDelayMail,
  customerReviewMail,
  orderProcessingTimeMail,
  getEmails,
  sendEmailInstantly,
} = require("../controllers/emailController");

// send email
router
  .route("/sendinvoice")
  .post(auth, role.checkRole(role.ROLES.Merchant, role.ROLES.Admin), sendinvoice);
router.route("/deliverydelay").post(auth, role.checkRole(role.ROLES.Admin), deliveryDelayMail);
router
  .route("/processingtime")
  .post(auth, role.checkRole(role.ROLES.Admin), orderProcessingTimeMail);
router.route("/review").post(auth, role.checkRole(role.ROLES.Admin), customerReviewMail);
router.route("/returnrequest").post(auth, role.checkRole(role.ROLES.Customer), returnEmailToAdmin);

router.route("/emailsystem/list").get(auth, role.checkRole(role.ROLES.Admin), getEmails);
router
  .route("/emailsystem/instant/:id")
  .get(auth, role.checkRole(role.ROLES.Admin), sendEmailInstantly);

module.exports = router;
