const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const couponSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
      unique: true,
      uppercase: true,
      required: "Name is required",
      minlength: [4, "Too short"],
      maxlength: [24, "Too long"],
    },
    message: {
      type: String,
    },

    startDate: {
      type: Date,
      required: true,
    },
    expiryDate: {
      type: Date,
      // required: true,
    },
    couponType: {
      type: String,
      default: "PERCENTAGE",
      enum: ["FLAT", "PERCENTAGE", "GIFT_CARD"],
    },
    user: {
      type: ObjectId,
      default: undefined,
      ref: "User",
    },
    discountAmount: {
      type: Number,
      default: undefined,
    },
    discountPercentage: {
      type: Number,
      default: undefined,
      min: [0, "Cannot be less than 0"],
      max: [80, "Cannot be more than 80"],
    },
    minCartAmount: {
      type: Number,
      default: 0,
      min: [0, "cannot be less than 0"],
    },
    allowedMaxDiscount: {
      type: Number,
      default: 0,
      min: [0, "cannot be less than 0"],
      max: [1000, "cannot be more than 1000"],
    },
    usageTimes: {
      type: Number,
      default: 1,
      min: [1, "cannot be less than 1"],
      max: [15, "cannot be more than 15"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Coupon", couponSchema);
