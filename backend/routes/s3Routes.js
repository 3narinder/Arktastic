const express = require("express");
const router = express.Router();
const { body } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");

// controller
const {
  uploadImage,
  remove,
  downNup,
  bufferUploadToS3,
  uploadProductsImages,
  uploadCollectionImages,
  uploadPageImages,
} = require("../controllers/s3Controller");

router.post("/upload", uploadImage);
router.post("/multi", uploadProductsImages);
router.post("/collection", uploadCollectionImages);
router.post("/pages", uploadPageImages);
router.post("/buffer/:location", bufferUploadToS3);
router.get("/downup", downNup);

router.post("/remove", auth, role.checkRole(role.ROLES.Merchant, role.ROLES.Admin), remove);

module.exports = router;
