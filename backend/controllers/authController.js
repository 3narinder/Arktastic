const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const axios = require("axios");
const crypto = require("crypto");
const passport = require("passport");
const { validationResult } = require("express-validator");
const { mailer, environment, telnyx } = require("../config/keys");

// sendgrid
const sgMail = require("@sendgrid/mail");
sgMail.setApiKey(String(mailer.apiKey));

// Loading User Model and helpers
const User = require("../models/userModel.js");
const Customer = require("../models/customerModel.js");
const Logger = require("../models/loggerModel");
const keys = require("../config/keys");
const Address = require("../models/addressModel.js");
const { resetTemplate, confirmTemplate } = require("../constants/mails");
const { eMContactSync } = require("../utils/eMarketingUtil");

const { secret, tokenExp } = keys.jwt;
const { clientURL, dashURL } = keys.app;

require("../config/passport")(passport);

const generateUserToken = async (user, res) => {
  const payload = {
    id: user.id,
  };
  // first time user login logic
  let isFirstTime = true;
  if (user.isFirstTime) {
    await Customer.findOneAndUpdate(
      { user: user._id },
      { $set: {} },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
    user.isFirstTime = false;
    user.save();
  } else {
    isFirstTime = false;
  }
  jwt.sign(payload, secret, { expiresIn: tokenExp }, (err, token) => {
    return res.status(200).json({
      success: true,
      token: `Bearer ${token}`,
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      role: user.role,
      isFirstTime: isFirstTime,
      phoneNumber: user.phoneNumber,
    });
  });
};

exports.dashboardLogin = async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let user = await User.findOne({ email });

    if (!user) {
      return res.status(400).send({ msg: "No user found for this email address." });
    }
    if (user.isActivated === false) {
      return res.status(400).send({ msg: "User is not activated yet." });
    }
    //check role
    if (user.role === "ROLE_CUSTOMER") {
      return res.status(400).send({ msg: "You are not Authorized to access this website." });
    }
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid Credentials" });
    }

    const payload = {
      id: user.id,
    };

    // LOGGER
    await new Logger({
      actionType: "Login",
      adminId: user._id,
      message: `Login by ${user.firstName}`,
      onModel: "User",
      items: [],
    }).save();

    jwt.sign(payload, secret, { expiresIn: tokenExp }, (err, token) => {
      res.status(200).json({
        success: true,
        token: `Bearer ${token}`,
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      });
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error Authenticating" });
  }
};

exports.loginUser = async (req, res) => {
  const { email, password, token, phoneNumber, otp } = req.body;

  try {
    // const isHuman = await validateHuman(token);

    // if (!isHuman) {
    //   return res.status(400).json({ msg: "Prove you are a human again." });
    // }
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let user;
    // if (phoneNumber) {
    //   user = await User.findOne({ phoneNumber });
    // } else {
    user = await User.findOne({ email });
    // }

    if (!user) {
      return res.status(400).send({ msg: "No user found for this email address." });
    }

    //check role
    if (user.role !== "ROLE_CUSTOMER") {
      return res.status(400).send({ msg: "You are not Authorized to access this website." });
    }

    if (user.provider === "google") {
      return res.status(400).send({ msg: "Please use Login with google for this account" });
    }

    if (user.isActivated === false) {
      return res.status(400).send({ msg: "User is not activated yet." });
    }

    if (user.isBanned === true) {
      return res
        .status(400)
        .send({ msg: "Your account has been banned, please contact administrator" });
    }

    // if (phoneNumber) {
    //   if (otp != user.otp) {
    //     return res.status(400).json({ msg: "Invalid OTP" });
    //   }
    // } else {
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid Credentials" });
    }
    // }

    const payload = {
      id: user.id,
    };

    // first time user login logic
    let isFirstTime = true;
    if (user.isFirstTime) {
      await Customer({
        cart: {
          products: [],
          deliveryCharges: 0,
        },
        user: user._id,
      }).save();
      if (environment.toLowerCase() === "live") syncContactWithSendGrid(user);
      user.isFirstTime = false;
      user.save();
    } else {
      isFirstTime = false;
    }

    let customer = await Customer.findOne({ user: user._id }).populate("address");

    // SYNC TO MARKETING
    if (customer) {
      if (customer?.address) {
        let contacts = [
          {
            email,
            purchaseCount: customer.purchaseCount,
            address: {
              suburb: customer?.address.suburb,
              state: customer?.address.state,
              street: customer?.address.street,
              country: customer?.address.country,
              phoneNumber:
                customer?.address.phoneNumber.countryCode + customer?.address.phoneNumber.number,
            },
          },
        ];

        eMContactSync(contacts);
      } else {
        let contacts = [
          {
            email,
            purchaseCount: customer.purchaseCount,
          },
        ];

        eMContactSync(contacts);
      }
    }

    jwt.sign(payload, secret, { expiresIn: tokenExp }, (err, token) => {
      res.status(200).json({
        success: true,
        token: `Bearer ${token}`,
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        isFirstTime: isFirstTime,
        phoneNumber: user.phoneNumber,
      });
    });
    // res.status(200).json(generateUserToken(user, res));
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error authenticating" });
  }
};

exports.loginGuestUser = async (req, res) => {
  const { email, firstName, lastName, address, cart } = req.body;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let user = await User.findOne({ email });

    // will create new user
    if (!user) {
      user = await new User({
        email,
        firstName,
        lastName,
        provider: "guest",
        isFirstTime: true,
      }).save();
    }

    const payload = {
      id: user.id,
    };

    // first time user login logic
    let isFirstTime = true;
    if (user.isFirstTime) {
      let customer = await Customer({
        cart: {
          products: [],
          deliveryCharges: 0,
        },
        user: user._id,
      }).save();

      address.customer = customer.id;
      address.isActive = true;
      let addressDB = await new Address(address).save();
      customer.address = addressDB;
      customer.cart = cart;
      await customer.save();

      let contacts = [
        {
          email: email,
          firstName: firstName,
          lastName: lastName || "",
          address: {
            suburb: address.suburb,
            state: address.state,
            street: address.street,
            country: address.country,
            phoneNumber: address.phoneNumber.countryCode + address.phoneNumber.number,
          },
          purchaseCount: 0,
          provider: "guest",
        },
      ];
      eMContactSync(contacts);

      user.isFirstTime = false;
      await user.save();
    } else {
      let customer = await Customer.findOne({ user: user.id })
        .select(["_id", "user", "purchaseCount"])
        .populate("user");

      if (!customer) {
        customer = await Customer({
          cart: {
            products: [],
            deliveryCharges: 0,
          },
          user: user._id,
        }).save();
      }

      await Address.updateMany(
        { customer: customer.id },
        {
          $set: { isActive: false },
        }
      );
      customer.cart = cart;
      address.customer = customer.id;
      address.isActive = true;

      let contacts = [
        {
          email: email,
          firstName: firstName,
          lastName: lastName || "",
          address: {
            suburb: address.suburb,
            state: address.state,
            street: address.street,
            country: address.country,
            phoneNumber: address.phoneNumber.countryCode + address.phoneNumber.number,
          },
          purchaseCount: customer?.purchaseCount,
          provider: customer.user?.provider,
        },
      ];
      eMContactSync(contacts);

      customer.address = await new Address(address).save();
      await customer.save();
      isFirstTime = false;
    }

    jwt.sign(payload, secret, { expiresIn: tokenExp }, (err, token) => {
      res.status(200).json({
        success: true,
        token: `Bearer ${token}`,
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        isFirstTime: isFirstTime,
        phoneNumber: user.phoneNumber,
      });
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error in authenticating guest." });
  }
};

const validateHuman = async (token) => {
  const { data } = await axios.post(
    `https://www.google.com/recaptcha/api/siteverify?secret=${keys.recaptcha}&response=${token}`
  );

  return data.success;
};

exports.registerUser = async (req, res) => {
  const email = req.body.email;
  const firstName = req.body.firstName;
  const lastName = req.body.lastName;
  const password = req.body.password;
  const phoneNumber = req.body.phoneNumber;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let user = await User.findOne({ email });

    if (user && user.isActivated === true) {
      return res.status(400).json({ msg: "email address is already in use." });
    }
    if (phoneNumber && phoneNumber.number && phoneNumber.number.toString().length != 9) {
      return res.status(400).json({ msg: "Phone number is not valid." });
    }

    if (user && user.isActivated === false) {
      user.email = email;
      user.password = password;
      user.firstName = firstName;
      user.lastName = lastName;
      user.phoneNumber = phoneNumber;
      user.provider = "email";
    } else {
      user = new User({
        email,
        password,
        firstName,
        lastName,
        phoneNumber,
      });
    }

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    const payload = {
      id: user.id,
    };

    var token = jwt.sign(payload, secret, { expiresIn: "45m" });
    user.token = token;

    let done = await user.save();

    if (done) {
      let contacts = [
        {
          email: email,
          firstName: firstName,
          lastName: lastName || "",
          purchaseCount: 0,
          provider: "email",
        },
      ];
      eMContactSync(contacts);
    }
    const url = `${clientURL}/confirm/${token}`;

    // var mailOptions = {
    //   to: user.email,
    //   subject: "Confirm Email",
    //   html: confirmTemplate(url),
    // };
    // mailTransporter.sendMail(mailOptions, function (msg, response) {
    //   if (msg) {
    //     console.log(msg);
    //   } else {
    //     return res.json({
    //       message: "Email has been sent to you, please check your inbox.",
    //     });
    //   }
    // });

    const msg = {
      to: user.email,
      from: "no-reply@arktastic.com",
      subject: `Confirm Your account with arktastic`,
      html: confirmTemplate(url, user.firstName, environment),
    };

    let sentMail = await sgMail.send(msg);
    if (sentMail) {
      return res.json({
        message:
          "Email has been sent to you, link in email will expire in 45 minutes, please check your inbox, (also check spam if not received in inbox).",
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error in registration" });
  }
};

exports.changeUserPhoneNumber = async (req, res) => {
  const { phoneNumber } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    if (phoneNumber.number.toString().length != 9) {
      return res.status(400).json({ msg: "Phone number is not valid." });
    }

    await User.findByIdAndUpdate(req.user.id, {
      $set: { phoneNumber },
    });

    return res.status(200).json({ message: "Phone number updated successfully." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while updating phoneNumber" });
  }
};

exports.confirmUser = async (req, res) => {
  // To do Update token
  const token = req.params.token;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let result = jwt.verify(token, secret);

    let user = await User.findById(result.id);

    if (!user.token) {
      return res.status(400).json({ msg: "User not found or token expired" });
    }
    const payload = {
      id: user.id,
    };

    user.token = null;
    user.isActivated = true;
    await user.save();

    let isFirstTime = true;
    if (user.isFirstTime) {
      await Customer({
        cart: {
          products: [],
          deliveryCharges: 0,
        },
        user: user._id,
      }).save();
      user.isFirstTime = false;
      user.save();
    } else {
      isFirstTime = false;
    }

    jwt.sign(payload, secret, { expiresIn: tokenExp }, (err, token) => {
      res.status(200).json({
        success: true,
        token: `Bearer ${token}`,
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        isFirstTime: isFirstTime,
      });
    });
    // const msg = {
    //   to: user.email,
    //   from: "no-reply@arktastic.com",
    //   subject: "Welcome to arktastic",
    //   html: welcomeTemplate(user.firstName),
    // };

    // await sgMail.send(msg);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error in confirmation" });
  }
};

// desc    Forgot Password
// route   POST /api/auth/forgot
// type    Public
exports.forgotPassword = async (req, res) => {
  const email = req.body.email;
  const dash = req.body.dash;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const existingUser = await User.findOne({ email });
    if (existingUser === null) {
      return res.status(400).json({
        msg: "Sorry, the email id does not exist",
      });
    }

    const buffer = crypto.randomBytes(48);
    const resetToken = buffer.toString("hex");
    if (!resetToken) {
      return res.status(400).json({
        msg: "Your request could not be processed. Please try again.",
      });
    }

    existingUser.resetPasswordToken = resetToken;
    existingUser.resetPasswordExpires = Date.now() + 3600000;

    const pGen = await existingUser.save();

    if (!pGen) {
      return res.status(400).json({
        msg: "Your request could not be processed. Please try again.",
      });
    }

    // const url = `${clientURL}/reset/${resetToken}`;
    const url = `${dash ? dashURL : clientURL}/reset/${resetToken}`;

    const msg = {
      to: existingUser.email,
      from: "no-reply@arktastic.com",
      subject: `Reset your Password`,
      html: resetTemplate(url, existingUser.firstName, environment),
    };

    let sentMail = await sgMail.send(msg);
    if (sentMail) {
      res.json({
        message: "Reset Link has been sent to you, please check your inbox.",
      });
    }
    // var mailOptions = {
    //   to: existingUser.email,
    //   subject: "Reset your Password",
    //   html: resetTemplate(url),
    //   // html: `Please click this link to reset your password: <a href="${url}">${url}</a>`,
    // };
    // mailTransporter.sendMail(mailOptions, function (error, response) {
    //   if (error) {
    //     console.log(error);
    //   } else {
    //     res.json({
    //       message: "Reset Link has been sent to you, please check your inbox.",
    //     });
    //   }
    // });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error in resetting" });
  }
};

// desc    Reset Password
// route   POST /api/auth/reset/:token
// type    Private
exports.resetPassword = async (req, res) => {
  const password = req.body.password;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    // check token
    const resetUser = await User.findOne({
      resetPasswordToken: req.params.token,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!resetUser) {
      return res.status(400).json({
        msg: "Your token has expired. Please attempt to reset your password again.",
      });
    }
    console.log(resetUser);
    // Hashing password
    const salt = await bcrypt.genSalt(10);
    resetUser.password = await bcrypt.hash(password, salt);

    resetUser.resetPasswordToken = undefined;
    resetUser.resetPasswordExpires = undefined;

    const passUpdated = await resetUser.save();
    if (!passUpdated) {
      return res.status(400).json({
        msg: "Your request could not be processed as entered. Please try again.",
      });
    }
    res.json({ message: "Password Updated, please Login" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error in resetting" });
  }
};

// desc    Change Password
// route   POST /api/auth/changepassword/
// type    Private
exports.changePassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    // check token
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(400).json({
        msg: "Not a valid user.",
      });
    }

    // comparing old password
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(404).json({ msg: "your current password is incorrect" });
    }
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();
    res.json({ message: "Password changed, please Login again" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error in changing password." });
  }
};

exports.otpRequest = async (req, res) => {
  const { phoneNumber } = req.body;
  try {
    const user = await User.findOne({ phoneNumber });
    if (!user) {
      res.status(500).json({ msg: "This Phone number is not registered." });
    }

    let otp = Math.floor(100000 + Math.random() * 900000);

    let data = JSON.stringify({
      from: "Arktastic",
      to: phoneNumber.countryCode + phoneNumber.number,
      text: `Dear Customer,
Your one time password is ${otp}.
Please enter the otp to proceed.
      
Thank you,
Team Arktastic`,
      messaging_profile_id: telnyx.messagingProfileId,
    });

    let config = {
      method: "post",
      url: telnyx.url,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${telnyx.apiKey}`,
      },
      data: data,
    };

    await axios(config);

    user.otp = otp;
    await user.save();

    res.json({ message: "OTP sent on your mobile." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error in sending OTP." });
  }
};

exports.googleCallback = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    const payload = {
      id: user.id,
    };

    // first time user login logic
    let isFirstTime = true;
    if (user.isFirstTime) {
      await Customer({
        cart: {
          products: [],
          deliveryCharges: 0,
        },
        user: user._id,
      }).save();
      if (environment.toLowerCase() === "live") syncContactWithSendGrid(user);
      user.isFirstTime = false;
      await user.save();
    } else {
      isFirstTime = false;
    }

    if (user.provider == "guest") {
      user.provider = "google";
      await user.save();
    }

    let contacts = [
      {
        email: user.email,
        firstName: user.firstName,
        lastName: user?.lastName || "",
        purchaseCount: 0,
        provider: "google",
      },
    ];

    eMContactSync(contacts);

    jwt.sign(payload, secret, { expiresIn: tokenExp }, (err, token) => {
      let myToken = {
        token: `Bearer ${token}`,
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      };
      res.cookie("token", JSON.stringify(myToken), {
        expires: new Date(Date.now() + 20000),
      });
      res.redirect(clientURL + req.session.redirect);
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while processing Google callback." });
  }
};

exports.facebookCallback = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    const payload = {
      id: user.id,
    };
    console.log(req.user.id);
    // first time user login logic
    let isFirstTime = true;
    if (user.isFirstTime) {
      await Customer({
        cart: {
          products: [],
          deliveryCharges: 0,
        },
        user: user._id,
      }).save();
      user.isFirstTime = false;
      user.save();
    } else {
      isFirstTime = false;
    }

    jwt.sign(payload, secret, { expiresIn: tokenExp }, (err, token) => {
      let myToken = {
        token: `Bearer ${token}`,
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      };
      res.cookie("token", JSON.stringify(myToken), {
        expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
      });
      res.redirect(clientURL);
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while processing Facebook callback." });
  }
};

const syncContactWithSendGrid = async (user) => {
  try {
    let data = {
      list_ids: [mailer.listId],
      contacts: [
        {
          email: user.email,
          first_name: user.firstName,
          last_name: user.lastName,
        },
      ],
    };

    let config = {
      method: "PUT",
      url: mailer.contactUrl,
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${String(mailer.apiKey)}`,
      },
      data: JSON.stringify(data),
    };

    await axios(config);
  } catch (error) {
    console.error("Error while adding contact in sendGrid");
  }
};
