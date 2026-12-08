const mongoose = require("mongoose");

const ReviewSchema = mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.ObjectId,
      required: true,
      ref: "Product",
    },
    rating: {
      type: Number,
      required: true,
      min: [1, "Not valid rating"],
      max: [5, "Not valid rating"],
    },
    title: {
      type: String,
      required: true,
    },
    comment: { type: String },
    isEnabled: {
      type: Boolean,
      default: false,
    },
    // true incase customer has purchased
    isVerified: {
      type: Boolean,
      default: false,
    },
    customerName: {
      type: String,
      required: true,
    },
    customer: {
      type: mongoose.Schema.ObjectId,
      required: true,
      ref: "Customer",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Review", ReviewSchema);
