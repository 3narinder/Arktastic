const express = require("express");
const router = express.Router();
const { param, query } = require("express-validator");

const auth = require("../middleware/auth");
const role = require("../middleware/roles");
const regex = require("../constants/regex");

// Loading Controllers
const {
  createAddress,
  getAddress,
  setAddress,
  updateAddress,
  getSingleAddress,
} = require("../controllers/addressController.js");

router.route("/").get(auth, getAddress).post(
  auth,
  [
    // body("phoneNumber")
    //   .isMobilePhone()
    //   .withMessage("Phone number is Invalid")
    //   .not()
    //   .isEmpty()
    //   .withMessage("Phone number is required")
    //   .trim()
    //   .escape(),
    // ,
    // body("country")
    //   .isAlpha()
    //   .withMessage("Country is Invalid")
    //   .not()
    //   .isEmpty()
    //   .withMessage("Country is required")
    //   .trim()
    //   .escape(),
    // ,
    // body("state")
    //   .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
    //   .withMessage("State is Invalid")
    //   .not()
    //   .isEmpty()
    //   .withMessage("State is required")
    //   .trim()
    //   .escape(),
    // ,
    // body("suburb")
    //   .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
    //   .withMessage("Suburb is Invalid")
    //   .not()
    //   .isEmpty()
    //   .withMessage("Suburb is required")
    //   .trim()
    //   .escape(),
    // ,
    // body("street")
    //   .matches(regex.ALPHA_NUMERIC_SPECIAL_CASE)
    //   .withMessage("Street is Invalid")
    //   .not()
    //   .isEmpty()
    //   .withMessage("Street is required")
    //   .trim()
    //   .escape(),
    // ,
    // body("zipcode")
    //   .isInt()
    //   .withMessage("Pincode is Invalid")
    //   .not()
    //   .isEmpty()
    //   .withMessage("Pincode is required")
    //   .trim()
    //   .escape(),
  ],
  createAddress
);

router.route("/single/:id").get(auth, getSingleAddress).put(auth, updateAddress);

router.route("/default/:id").get(auth, setAddress);

module.exports = router;
