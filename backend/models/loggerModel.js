const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const LoggerSchema = mongoose.Schema({
  actionType: {
    type: String,
    required: true,
  },
  adminId: {
    type: ObjectId,
    ref: "User",
  },

  items: [{ type: ObjectId, refPath: "onModel" }],
  onModel: {
    type: String,
    enum: ["Product", "Merchant", "Brand", "Collection", "User", "OrderProduct"],
  },
  message: {
    type: String,
    required: true,
  },
  extras: [String],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Logger", LoggerSchema);
