const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    subject: String,
    itemId: String,
    title: String,
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
    },
    message: String,
    isSeen: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Notification", notificationSchema);
