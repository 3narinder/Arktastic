const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const cartSchema = new mongoose.Schema(
  {
    products: [
      {
        product: {
          type: ObjectId,
          ref: "Product",
        },
        quantity: Number,
        color: String,
        price: Number,
        rawPrice: Number,
        actQty: Number,
        // discount for single quantity
        discount: {
          type: Number,
          default: 0,
        },
        size: String,
        sku: String,
        merchant: {
          type: ObjectId,
          ref: "Merchant",
        },
      },
    ],
    cartTotal: Number,
    cartSubTotal: Number,

    coupon: {
      type: String,
      default: undefined,
    },
    couponMessage: {
      type: String,
      default: undefined,
    },
    discounted: {
      type: Number,
      default: undefined,
    },
    shipmentMode: {
      type: String,
      default: "STANDARD",
      enum: ["STANDARD", "EXPRESS"],
      uppercase: true,
    },
    shipmentTime: {
      type: String,
    },
    deliveryCharges: {
      type: Number,
      default: 0,
      min: [0, "Not valid delivery charges"],
    },
  },
  { timestamps: true }
);

module.exports = cartSchema;
