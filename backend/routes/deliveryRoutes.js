const express = require("express");
const router = express.Router();
const { param, body, check } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");

// Loading Controllers
const {
  addShipment,
  getStatus,
  arktasticWebhookReceiver,
} = require("../controllers/deliveryController.js");

router
  .route("/addshipment")
  .post(
    auth,
    role.checkRole(role.ROLES.Merchant),
    [
      body("orderProduct_id")
        .isMongoId()
        .withMessage("OrderProduct id Invalid")
        .not()
        .isEmpty()
        .withMessage("OrderProduct id should not be empty"),
    ],
    addShipment
  );

router
  .route("/status")
  .post(
    auth,
    [
      body("orderProduct_id")
        .isMongoId()
        .withMessage("OrderProduct id Invalid")
        .not()
        .isEmpty()
        .withMessage("OrderProduct id should not be empty"),
    ],
    getStatus
  );

//ArkDelivery Webhook
router.route("/arktastic/webhook").post(arktasticWebhookReceiver);

// router
//   .route("/sendle")
//   .post(
//     auth,
//     [
//       body("orderProduct_id")
//         .isMongoId()
//         .withMessage("OrderProduct id Invalid")
//         .not()
//         .isEmpty()
//         .withMessage("OrderProduct id should not be empty"),
//     ],
//     sendleJWTGenerator
//   );

module.exports = router;
