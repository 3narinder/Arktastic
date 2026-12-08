const mongoose = require("mongoose");
const slug = require("mongoose-slug-updater");

mongoose.plugin(slug);

const routineSchema = mongoose.Schema(
  {
    name: {
      type: String,
    },
    type: {
      type: String,
      default: "SKINCARE",
      enum: ["SKINCARE", "HAIR", "BEAUTY"],
    },
    season: {
      type: String,
    },
    products: [String],
    discount: Number,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Routine", routineSchema);
