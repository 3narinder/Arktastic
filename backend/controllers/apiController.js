// Loading models
const axios = require("axios");
const { emailMarketing } = require("../config/keys");
const Customer = require("../models/customerModel");
const { eMContactSync } = require("../utils/eMarketingUtil");

exports.emSendCustomersBasedOnProducts = async (req, res) => {
  try {
    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${emailMarketing.apiKey}`,
      },
    };
    let { data } = await axios.post(
      `${emailMarketing.url}/api/single_send/webhook`,
      req.body,
      config
    );
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error getting admin list." });
  }
};

exports.syncContacts = async (req, res) => {
  try {
    console.log("called sync");
    const customers = await Customer.find({ user: { $exists: true } })
      .select(["purchaseCount", "user", "address"])
      .populate("user")
      .populate("address");

    let contacts = [];

    for (let customer of customers) {
      // if (customer.user?.email) {
      if (customer.user?.email && !customer?.address?.suburb) {
        contacts.push({
          email: customer.user.email,
          firstName: customer.user.firstName,
          lastName: customer.user.lastName || "",
          purchaseCount: customer.purchaseCount,
          provider: customer.user.provider,
        });
      }
      // }
    }

    var size = 50;
    var arrayOfArrays = [];
    console.log("Contacts Length", contacts.length);

    for (var i = 0; i < contacts.length; i += size) {
      arrayOfArrays.push(contacts.slice(i, i + size));
    }

    // console.log(arrayOfArrays);
    // eMContactSync(contacts);

    for (let one of arrayOfArrays) {
      await eMContactSync(one);
    }

    res.json(arrayOfArrays);
  } catch (error) {
    console.log(error);
  }
};
