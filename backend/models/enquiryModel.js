const mongoose = require("mongoose");
const phoneNumberSchema = require("./phoneNumberModel");

const enquirySchema = mongoose.Schema(
  {
    firstName: String,
    lastName: String,
    phoneNumber: phoneNumberSchema,
    email: String,
    message: String,
    businessName: String,
    business: {
      type: String,
      default: null,
    },
    tax: {
      type: String,
      default: null,
    },
    businessAddress: {
      type: String,
      default: null,
    },
    category: {
      type: String,
      default: null,
    },

    otherCategory: {
      type: String,
      default: null,
    },
    country: String,
    aboutProduct: {
      type: String,
      default: null,
    },
    website: {
      type: String,
      default: null,
    },
    raisedBy: {
      type: String,
      enum: ["CONTACTFORM", "JOINUSFORM", "REQUESTFORM"],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Enquiry", enquirySchema);
