const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

// @Decision -- Slugify urls
// Mongoose.plugin(slug);

const MerchantSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
    },
    avatar: {
      type: String,
    },
    name: String,
    companyName: String,
    registeredOfficeAddress: {
      type: ObjectId,
      ref: "Address",
    },
    distributionCenterAddress: {
      type: ObjectId,
      ref: "Address",
    },
    mainContact: String,
    internalContacts: String,
    companyEmail: String,
    // User Based ------ Merchant
    details: String,
    // deliveryFrom: String,

    //delivery Agent
    deliveryAgent: [String],

    // Used to calculate payout ammount from product rawPrice
    payoutCalculationType: {
      type: String,
      required: true,
      enum: ["MERCHANTBASED", "BRANDBASED", "COMPOSITE"],
      default: "MERCHANTBASED",
      uppercase: true,
    },

    cutPercentage: {
      type: Number,
      default: 0,
      min: [0, "Not a valid cutPercentage"],
    },

    // for brands addition
    brands: [
      {
        brandId: {
          type: ObjectId,
          ref: "Brand",
        },
        brandSlug: String,
        cutAmount: Number,
        // decision pending ----
        // sizePdf: String,
      },
    ],
    // for delivery related caculation based on weight
    weightBrackets: [
      {
        minWeight: Number,
        maxWeight: Number,
        nativePrice: Number,
        audPrice: Number,
      },
    ],
    isDeleted: {
      type: Boolean,
      default: false,
    },
    // -------- extras -------- //
    allowAdmin: {
      type: Boolean,
      default: false,
    },
    payoutPeriod: {
      type: Number,
      default: 30,
    },
    returnPeriod: {
      type: Number,
      default: 14,
    },
    totalSales: Number,
    totalProducts: Number,

    returnPolicy: {
      type: [{ type: String, uppercase: true }],
      enum: ["CHANGEOFMIND", "WRONGSIZE", "DEFECTED"],
      default: ["DEFECTED"],
      required: true,
    },
    currencyType: {
      type: String,
      minLength: [3, "cannot be less than 3 char"],
      maxLength: [3, "cannot be more than 3 char"],
      uppercase: true,
      required: true,
    },
    expectedDelivery: {
      type: String,
    },
    // when admin makes this type of acc. we dont need to confirm email
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Merchant", MerchantSchema);
