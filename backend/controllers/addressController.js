const { validationResult } = require("express-validator");

const Customer = require("../models/customerModel.js");
const Address = require("../models/addressModel.js");
const { getStateIso } = require("../constants/stateIso.js");
const { eMContactSync } = require("../utils/eMarketingUtil.js");

exports.createAddress = async (req, res) => {
  let {
    phoneNumber,
    country,
    countryIso,
    state,
    suburb,
    street,
    zipcode,
    locality,
    addressUser,
    stateIso,
  } = req.body;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let customer = await Customer.findOne({ user: req.user.id }).select("_id");

    stateIso =
      getStateIso[country]?.find((el) => el.name.toLowerCase() == state.toLowerCase()).abbr || "";

    let oldAddress = await Address.find({ customer: customer.id });
    const customerAddressFields = {
      addressUser,
      phoneNumber,
      country,
      countryIso,
      state,
      suburb,
      street,
      zipcode,
      locality,
      stateIso,
      customer: customer.id,
    };
    if (oldAddress.length === 0) {
      customerAddressFields.isActive = true;
    }

    let address = await new Address(customerAddressFields).save();
    if (oldAddress.length === 0) {
      customer.address = address;
      await customer.save();
    }

    let contacts = [
      {
        email: req?.user?.email,
        // firstName: customer.user.firstName,
        // lastName: customer.user.lastName || "",
        address: {
          suburb: suburb,
          state: state,
          street: street,
          country: country,
          phoneNumber: phoneNumber.countryCode + phoneNumber.number,
        },
        purchaseCount: customer?.purchaseCount,
        // provider: customer.user.provider,
      },
    ];

    eMContactSync(contacts);

    if (address) {
      res.status(200).json({ message: "Customer Address Added" });
    }
  } catch (error) {
    console.log(error);
    return res.status(400).json({ msg: "Error Creating customer profile" });
  }
};

exports.setAddress = async (req, res) => {
  const { id } = req.params;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let customer = await Customer.findOne({ user: req.user.id }).select("_id");

    await Address.updateMany({ customer: customer.id }, { $set: { isActive: false } });

    let address = await Address.findOneAndUpdate(
      { _id: id },
      { $set: { isActive: true } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    customer.address = id;
    customer.save();

    if (address) {
      res.status(200).json(address.id);
    }
  } catch (error) {
    console.log(error);
    return res.status(400).json({ msg: "Error Creating customer profile" });
  }
};

exports.updateAddress = async (req, res) => {
  let {
    phoneNumber,
    country,
    countryIso,
    state,
    suburb,
    street,
    zipcode,
    locality,
    addressUser,
    stateIso,
  } = req.body;

  const { id } = req.params;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let customer = await Customer.findOne({ user: req.user.id }).select("_id");

    stateIso =
      getStateIso[country].find((el) => el.name.toLowerCase() == state.toLowerCase()).abbr || "";

    let customerAddressFields = {
      addressUser,
      phoneNumber,
      country,
      countryIso,
      state,
      suburb,
      street,
      zipcode,
      locality,
      stateIso,
      customer: customer.id,
    };

    let address = await Address.findOneAndUpdate(
      { _id: id },
      { $set: customerAddressFields },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    if (address) {
      res.status(200).json(address.id);
    }
  } catch (error) {
    console.log(error);
    return res.status(400).json({ msg: "Error Creating customer profile" });
  }
};

exports.getAddress = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let customer = await Customer.findOne({ user: req.user.id }).select("_id");

    let allAddress = await Address.find({ customer: customer.id });

    res.status(200).json(allAddress);
  } catch (error) {
    console.log(error);
    return res.status(400).json({ msg: "Error Creating customer profile" });
  }
};

exports.getSingleAddress = async (req, res) => {
  try {
    let { id } = req.params;
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let address = await Address.findById(id);
    let customer = await Customer.findOne({ user: req.user.id })
      .select(["purchaseCount", "user"])
      .populate("user");

    // let contacts = [
    //   {
    //     email: customer.user.email,
    //     firstName: customer.user.firstName,
    //     lastName: customer.user.lastName || "",
    //     address: {
    //       suburb: address.suburb,
    //       state: address.state,
    //       street: address.street,
    //       country: address.country,
    //       phoneNumber: address.phoneNumber.countryCode + address.phoneNumber.number,
    //     },
    //     purchaseCount: customer.purchaseCount,
    //     provider: customer.user.provider,
    //   },
    // ];

    // eMContactSync(contacts);

    res.status(200).json(address);
  } catch (error) {
    console.log(error);
    return res.status(400).json({ msg: "Error Creating customer profile" });
  }
};
