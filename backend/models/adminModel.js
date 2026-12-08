const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const AdminSchema = mongoose.Schema(
  {
    user: {
      type: ObjectId,
      ref: "User",
    },
    callAvailability: {
      type: Boolean,
      default: false,
    },
    chatAvailability: {
      type: Boolean,
      default: false,
    },
    avatar: {
      type: String,
    },
    workRole: String,
    address: {
      type: ObjectId,
      ref: "Address",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    permissions: [String],
    teams: [String],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Admin", AdminSchema);
