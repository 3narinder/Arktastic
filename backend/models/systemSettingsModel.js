const mongoose = require("mongoose");

const SystemSettingsModel = mongoose.Schema(
  {
    name: {
      type: String,
      enum: ["EMAIL"],
    },
    settings: {},
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("systemSettings", SystemSettingsModel);
