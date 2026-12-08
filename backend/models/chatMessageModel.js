const mongoose = require("mongoose");

const chatMessageSchema = new mongoose.Schema(
  {
    from: {
      type: String,
    },
    source: {
      type: String,
      enum: ["WEBSITE", "EMAIL"],
      default: "WEBSITE",
      uppercase: true,
    },
    reference: {
      type: mongoose.Schema.ObjectId,
      refPath: "onModel",
    },
    onModel: {
      type: String,
      enum: ["Ticket"],
    },
    isSeen: {
      type: Boolean,
      default: false,
    },
    content: String,
    htmlContent: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("ChatMessage", chatMessageSchema);
