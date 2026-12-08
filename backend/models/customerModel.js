const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;
const cartSchema = require("./cartModel");

// @Decision -- Slugify urls
// Mongoose.plugin(slug);

const CustomerSchema = mongoose.Schema(
  {
    user: {
      type: ObjectId,
      ref: "User",
    },
    avatar: {
      type: String,
    },
    // to add gender
    gender: {
      type: String,
    },
    cart: cartSchema,
    wishlist: [
      {
        type: ObjectId,
        ref: "Product",
      },
    ],
    address: {
      type: ObjectId,
      ref: "Address",
    },
    purchaseCount: {
      type: Number,
      default: 0,
      min: [0, "Not valid number for purchaseCount"],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Customer", CustomerSchema);
