const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

// @Decision -- Slugify urls
// Mongoose.plugin(slug);

const cartOrderSchema = new mongoose.Schema(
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
    discounted: {
      type: Number,
      default: undefined,
    },
    deliveryCharges: {
      type: Number,
      default: 0,
      min: [0, "Not valid delivery charges"],
    },
    token: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("CartOrder", cartOrderSchema);
