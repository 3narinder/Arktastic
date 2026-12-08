const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const orderSchema = new mongoose.Schema(
  {
    paymentProvider: {
      type: String,
    },
    paymentApproved: {
      type: Boolean,
      default: false,
    },
    paymentIntent: String,
    paymentReceived: {
      type: Boolean,
      default: false,
    },
    reviewMailFlag: {
      type: Boolean,
      default: false,
    },
    token: String,
    orderProducts: [
      {
        type: ObjectId,
        ref: "OrderProduct",
      },
    ],
    orderBy: {
      type: ObjectId,
      ref: "Customer",
    },
    userProvider: {
      type: String,
    },
    totalAmount: Number,
    subTotalAmount: Number,
    shipmentMode: {
      type: String,
      default: "STANDARD",
      enum: ["STANDARD", "EXPRESS"],
      uppercase: true,
    },
    shipmentTime: {
      type: String,
    },
    deliveryCharges: Number,
    coupon: {
      type: ObjectId,
      ref: "Coupon",
    },
    discounted: {
      type: Number,
      default: 0,
    },
    invoice: String,
    invoiceID: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Order", orderSchema);
