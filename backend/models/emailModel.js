const mongoose = require("mongoose");

const EmailModel = mongoose.Schema(
  {
    mailType: {
      type: String,
      enum: ["REVIEW"],
    },
    userName: String,
    mail: { to: String, from: String, subject: String, html: String },
    template: String,
    scheduledAt: Date,
    // add refrence object / string
    reference: {
      type: mongoose.Schema.ObjectId,
      refPath: "onModel",
    },
    onModel: {
      type: String,
      enum: ["Product", "Order", "Customer", "User", "OrderProduct"],
    },
    deliveredAt: {
      type: Date,
      default: undefined,
    },
    isDelivered: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("emails", EmailModel);
