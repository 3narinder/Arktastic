const mongoose = require("mongoose");

const offerTagsSchema = mongoose.Schema({
  name: {
    type: String,
    unique: true,
    uppercase: true,
  },
  color: String,
  tagType: {
    type: String,
    enum: ["NORMAL", "CHECKOUT", "SALE"],
  },
  showOff: {
    type: Boolean,
    default: false,
  },
  checkoutOff: {
    type: Number,
    default: 0,
  },

  decreaseField: {
    type: String,
    enum: ["originalPrice", "mrp"],
    default: "originalPrice",
  },
  decreasePercentage: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model("offerTag", offerTagsSchema);
