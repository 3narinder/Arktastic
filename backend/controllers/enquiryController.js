const Papa = require("papaparse");
const fs = require("fs");

const Enquiry = require("../models/enquiryModel");
const Customer = require("../models/customerModel");
const { mailer, environment } = require("../config/keys");
const { thankYouEmail, baseTemplate, confirmTemplate } = require("../constants/mails");
const { enquiryEmailToAdmin } = require("./emailController");
const OrderProduct = require("../models/orderProductModel");
const keys = require("../config/keys");
const { clientURL } = keys.app;

const sgMail = require("@sendgrid/mail");
sgMail.setApiKey(String(mailer.apiKey));

exports.testMail = async (req, res) => {
  try {
    const message = {
      to: "viphacker029@gmail.com",
      from: "no-reply@arktastic.com",
      subject: "testEmail",
      html: confirmTemplate(),
    };
    await sgMail.send(message);
    res.status(200).json({ msg: "helloooo" });
  } catch (error) {
    console.log(error);
  }
};

exports.testCustomer = async (req, res) => {
  try {
    const orderProduct = await OrderProduct.findOne({})
      .populate({
        path: "products.product",
        select: ["name", "brand", "slug", "images"],
      })
      .populate({
        path: "customer",
        select: ["user"],
        populate: {
          path: "user",
          model: "User",
          select: ["firstName"],
        },
      })
      .select(["products", "customer"]);

    const url = `${clientURL}/details`;

    // console.log(orderProduct.products[0].product.images[0].url);

    const message = {
      to: "viphacker029@gmail.com",
      from: "no-reply@arktastic.com",
      subject: "orderDelayCustomerTemplate",
      html: thankYouEmail(
        orderProduct.customer.user.firstName,
        environment,
        url,
        orderProduct.products
      ),
    };
    let sentMail = await sgMail.send(message);
    console.log(sentMail);
    if (sentMail) {
      res.status(200).json({
        message: "Reset Link has been sent to you, please check your inbox.",
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json(error);
  }
};

exports.getAllExports = async (req, res) => {
  try {
    const customers = await Customer.find({})
      .populate("user", ["email", "firstName", "lastName"])
      .populate("address", ["street", "suburb", "state", "zipcode", "country"])
      .select(["user", "address"]);

    let users = [];
    for (let customer of customers) {
      let user = {};
      user.email = customer.user.email;
      user.first_name = customer.user.firstName;
      user.last_name = customer.user.lastName;

      if (customer.address) {
        user.address_line_1 = customer.address.street;
        user.address_line_2 = null;
        user.city = customer.address.suburb;
        user.state_province_region = customer.address.state;
        user.postal_code = customer.address.zipcode;
      }
      user.country = "australia";
      users.push(user);
    }

    let a = Papa.unparse(JSON.stringify(users), {
      delimiter: ",",
      header: true,
      skipEmptyLines: false,
    });

    fs.writeFileSync("customersAll.csv", a);
  } catch (error) {
    console.error(error);
  }
};

exports.getAllEnquiries = async (req, res) => {
  try {
    const { type } = req.query;
    res.status(200).json(await Enquiry.find({ raisedBy: type }).sort({ createdAt: -1 }));
    // res.json(await Enquiry.find())
  } catch (error) {
    console.error(error);
    res.status(500).json({
      msg: error.message,
    });
  }
};

exports.createEnquiry = async (req, res) => {
  try {
    const enquiry = new Enquiry(req.body);
    const enquiryDetails = await enquiry.save();
    await enquiryEmailToAdmin(res, enquiryDetails);
    res.status(200).json({ msg: "enquiry sent successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      msg: error.message,
    });
  }
};
