const express = require("express");
const router = express.Router();
const { param } = require("express-validator");

const auth = require("../middleware/auth");

// Loading Controllers
const { updateNotification, getNotification } = require("../controllers/notificationController.js");

router
  .route("/:id")
  .get(auth, [param("id").isMongoId().not().isEmpty()], getNotification)
  .post(auth, [param("id").isMongoId().not().isEmpty()], updateNotification)

module.exports = router;
