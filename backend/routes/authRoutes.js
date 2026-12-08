const express = require("express");
const router = express.Router();
const { param, body } = require("express-validator");
const passport = require("passport");
const auth = require("../middleware/auth");
const regex = require("../constants/regex");
const role = require("../middleware/roles");
const { app } = require("../config/keys");

// Loading Controllers
const {
  loginUser,
  loginGuestUser,
  dashboardLogin,
  registerUser,
  changeUserPhoneNumber,
  confirmUser,
  forgotPassword,
  resetPassword,
  changePassword,
  googleCallback,
  facebookCallback,
  otpRequest,
} = require("../controllers/authController.js");

router.post(
  "/login",
  // [
  // body("email")
  //   .isEmail()
  //   .withMessage("You must enter an valid email address.")
  //   .normalizeEmail({ gmail_remove_dots: false }),
  // body("phoneNumber")
  //   .isMobilePhone(["en-AU"])
  //   .withMessage("You must enter an valid phone number."),
  // yet to be added for password
  // body('password').withMessage("You must enter a password.").escape().trim()
  // ],
  loginUser
);

router.post("/guest/login", loginGuestUser);

// router.post("/otp", otpRequest);

router.post(
  "/dash/login",
  [
    body("email")
      .isEmail()
      .withMessage("You must enter an valid email address.")
      .normalizeEmail({ gmail_remove_dots: false }),
    // yet to be added for password
    // body('password').withMessage("You must enter a password.").escape().trim()
  ],
  dashboardLogin
);

router.post(
  "/register",
  [
    body("email")
      .isEmail()
      .withMessage("You must enter an valid email address.")
      .normalizeEmail({ gmail_remove_dots: false }),
    body("firstName")
      .matches(regex.ALPHA_WITHSPACE)
      .not()
      .isEmpty()
      .withMessage("You must enter your firstName.")
      .trim()
      .escape(),
    body("lastName")
      .matches(regex.ALPHA_WITHSPACE)
      .not()
      .isEmpty()
      .withMessage("You must enter your lastName.")
      .trim()
      .escape(),
    // body('password').matches( regex.ALPHA_WITHSPACE ).withMessage("You must enter a password.").escape().trim()
  ],
  registerUser
);

// router.post(
//   "/phonenumber",
//   auth,
//   role.checkRole(role.ROLES.Admin, role.ROLES.Customer),
//   [body("phoneNumber").isInt().withMessage("You must enter an valid phone number.")],
//   changeUserPhoneNumber
// );

router.get("/confirmation/:token", [param("token").isJWT()], confirmUser);

router.post(
  "/forgot",
  [
    body("email")
      .isEmail()
      .withMessage("You must enter an valid email address.")
      .normalizeEmail({ gmail_remove_dots: false }),
  ],
  forgotPassword
);

router.post(
  "/reset/:token",
  // [
  //   param("token").trim().escape(),
  //   // body('password').matches( regex.ALPHA_WITHSPACE ).withMessage("You must enter a password.").escape().trim()
  // ],
  resetPassword
);

router.post(
  "/changepassword",
  auth,
  role.checkRole(role.ROLES.Merchant, role.ROLES.Admin, role.ROLES.Customer),
  [
    body("oldPassword").not().isEmpty().withMessage("oldPassword is required"),
    body("newPassword").not().isEmpty().withMessage("newPassword is required"),
  ],
  changePassword
);

router.get(
  "/google",
  function (req, res, next) {
    req.session.redirect = req.query.redirect;
    next();
  },
  passport.authenticate("google", {
    session: true,
    scope: ["profile", "email"],
    prompt: "select_account",
    // accessType: "offline",
    // approvalPrompt: "force",
  })
);

router.get(
  "/google/callback",

  passport.authenticate("google", {
    failureRedirect: app.clientURL,
    // session: false,
  }),
  googleCallback
);

router.get(
  "/facebook",
  passport.authenticate("facebook", {
    prompt: "select_account",
  })
);

router.get(
  "/facebook/callback",
  passport.authenticate("facebook", {
    failureRedirect: app.clientURL,
    // session: false,
  }),
  facebookCallback
);

module.exports = router;
