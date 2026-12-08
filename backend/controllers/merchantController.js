const { validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");

// Loading User Model and helpers
const User = require("../models/userModel.js");
const Merchant = require("../models/merchantModel.js");
const Address = require("../models/addressModel");
const { mailer, environment } = require("../config/keys");
const Logger = require("../models/loggerModel");

// sendgrid
const sgMail = require("@sendgrid/mail");
sgMail.setApiKey(String(mailer.apiKey));
const { merchantCreationTemplate } = require("../constants/mails");

exports.getMerchantList = async (req, res) => {
  let params = {};
  let query = {};
  let sort = {};

  const {
    searchterm,
    sortby = "name",
    sortdirection = 1,
    pagenumber = 1,
    pagesize = 30,
  } = req.query;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    params.isDeleted = false;
    searchterm && (query.name = { $regex: searchterm, $options: "i" });

    sort[String(sortby)] = sortdirection;

    const merchants = await Merchant.find({
      $and: [params, query],
    })
      .sort(sort)
      .limit(Number(pagesize))
      .skip(pagesize * (pagenumber - 1));

    const totalMerchantCount = await Merchant.countDocuments({
      $and: [params, query],
    });

    const response = {
      merchants: merchants,
      totalMerchantCount: totalMerchantCount,
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting merchantss" });
  }
};

exports.createMerchant = async (req, res) => {
  const {
    name,
    companyName,
    registeredOfficeAddress,
    distributionCenterAddress,
    mainContact,
    internalContacts,
    companyEmail,
    payoutPeriod,
    deliveryAgent,
    currencyType,
    payoutCalculationType,
    weightBrackets,
    cutPercentage,
    expectedDelivery,
  } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let user = await User.findOne({ email: companyEmail });

    if (user) {
      return res.status(400).json({ msg: "email address is already in use." });
    }

    let randomPassword = "";
    var str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$";

    for (let i = 1; i <= 8; i++) {
      var char = Math.floor(Math.random() * str.length + 1);
      randomPassword += str.charAt(char);
    }

    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash(randomPassword, salt);

    user = new User({
      email: companyEmail,
      password,
      firstName: name,
      isActivated: true,
      role: "ROLE_MERCHANT",
    });

    const registeredOfficeAddressObject = await new Address({
      phoneNumber: registeredOfficeAddress.phoneNumber,
      country: registeredOfficeAddress.country,
      countryIso: registeredOfficeAddress.countryIso,
      state: registeredOfficeAddress.state,
      suburb: registeredOfficeAddress.suburb,
      street: registeredOfficeAddress.street,
      zipcode: registeredOfficeAddress.zipcode,
      locality: registeredOfficeAddress.locality,
    }).save();

    const distributionCenterAddressObject = await new Address({
      phoneNumber: distributionCenterAddress.phoneNumber,
      country: distributionCenterAddress.country,
      countryIso: registeredOfficeAddress.countryIso,
      state: distributionCenterAddress.state,
      suburb: distributionCenterAddress.suburb,
      street: distributionCenterAddress.street,
      zipcode: distributionCenterAddress.zipcode,
      locality: distributionCenterAddress.locality,
    }).save();

    const newMerchant = new Merchant({
      name,
      companyName,
      registeredOfficeAddress: registeredOfficeAddressObject,
      distributionCenterAddress: distributionCenterAddressObject,
      mainContact,
      internalContacts,
      payoutPeriod,
      companyEmail,
      deliveryAgent,
      currencyType,
      payoutCalculationType,
      weightBrackets,
      cutPercentage,
      expectedDelivery,
    });

    const mailOptions = {
      to: user.email,
      from: "no-reply@arktastic.com",
      subject: `Change Password`,
      html: merchantCreationTemplate(name, randomPassword, environment),
    };

    await sgMail.send(mailOptions);

    newMerchant.user = await user.save();
    let newone = await newMerchant.save();
    // LOGGER
    await new Logger({
      actionType: "Create",
      adminId: req.user.id,
      message: `Created merchant ${name}`,
      onModel: "Merchant",
      item: newone._id,
    }).save();

    return res.json(newone);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error creating merchant" });
  }
};

exports.getMerchantById = async (req, res) => {
  const { merchantId } = req.params;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let merchant = await Merchant.findById(merchantId).populate("brands.brandId");
    res.status(200).json(merchant);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting merchantss" });
  }
};

exports.getMerchant = async (req, res) => {
  const { id } = req.user;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    res.json(await Merchant.findOne({ user: id }));
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error Authenticating" });
  }
};

exports.searchMerchants = async (req, res) => {
  const { string } = req.params;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    res
      .status(200)
      .json(await Merchant.find({ name: { $regex: string, $options: "i" } }).limit(10));
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Merchant Search Failed" });
  }
};

exports.updateMerchant = async (req, res) => {
  const id = req.params.merchantId;
  // console.log("body--->",req.body);
  // const { name, companyName, mainContact, internalContacts, storeType, companyEmail } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    // const updateField = {
    //   name,
    //   companyName,
    //   mainContact,
    //   internalContacts,
    //   storeType,
    //   companyEmail,
    // };

    res.json(
      await Merchant.findOneAndUpdate(
        { _id: id },
        {
          $set: req.body,
        },
        { upsert: true, new: true }
      )
    );
  } catch (error) {
    console.log(error);
    // console.error(error);
    res.status(500).json({ msg: "There is an error updating Merchant" });
  }
};

exports.deleteMerchantRequest = async (req, res) => {
  // Params
  let { merchantId } = req.params;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const merchant = await Merchant.findOneAndUpdate({ _id: merchantId }, { isDeleted: true });

    if (merchant) {
      res.json({ message: "Merchant is deleted successfuly" });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Merchant is not deleted" });
  }
};
