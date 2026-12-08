const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/roles");

const {
  createStripeCheckoutSession,
  deletePaymentIntent,
  completeStripePayment,
  stripeWebhookReceiver,
} = require("../paymentProviders/stripe");
const { createZipCheckoutSession, completeZipPayment } = require("../paymentProviders/zipMoney");
const {
  createHummCheckoutSession,
  initiateHummPayment,
  completeHummPayment,
} = require("../paymentProviders/humm");

router
  .route("/stripe/create-checkout-session/:type")
  .post(auth, role.checkRole(role.ROLES.Customer), createStripeCheckoutSession);

router
  .route("/stripe/delete-payment")
  .post(auth, role.checkRole(role.ROLES.Customer), deletePaymentIntent);

router.route("/stripe/webhook").post(stripeWebhookReceiver);

router.route("/stripe/completepayment").get(completeStripePayment);

router
  .route("/zip/create-checkout-session")
  .post(auth, role.checkRole(role.ROLES.Customer), createZipCheckoutSession);

router.route("/zip/completepayment").get(completeZipPayment);

router
  .route("/humm/create-checkout-session")
  .post(auth, role.checkRole(role.ROLES.Customer), createHummCheckoutSession);

router.route("/humm/completepayment").get(initiateHummPayment).post(completeHummPayment);

module.exports = router;
