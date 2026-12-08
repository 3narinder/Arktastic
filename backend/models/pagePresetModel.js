const mongoose = require("mongoose");

const PagePresetSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    state: {},
    elementType: {
      required: true,
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("PagePreset", PagePresetSchema);
