const mongoose = require("mongoose");

const phoneNumberSchema = new mongoose.Schema(
  {
    countryCode: {
      type: String,
      trim: true,
    },
    number: {
      type: String,
      trim: true,
    },
  },
  { _id: false }
);

module.exports = phoneNumberSchema;
