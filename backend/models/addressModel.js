const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const phoneNumberSchema = require("./phoneNumberModel");

// @Decision -- Slugify urls
// Mongoose.plugin(slug);

const AddressSchema = mongoose.Schema(
  {
    customer: {
      type: ObjectId,
      ref: "Customer",
    },
    addressUser: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: false,
    },
    phoneNumber: phoneNumberSchema,
    country: {
      type: String,
    },
    state: {
      type: String,
    },
    stateIso: {
      type: String,
    },
    suburb: {
      type: String,
    },
    street: {
      type: String,
    },
    zipcode: {
      type: String,
    },
    countryIso: {
      type: String,
      uppercase: true,
    },

    coords: [
      {
        lat: {
          type: String,
        },
        long: {
          type: String,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Address", AddressSchema);
