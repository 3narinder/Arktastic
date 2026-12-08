const mongoose = require("mongoose");
const slug = require("mongoose-slug-updater");

mongoose.plugin(slug);

const BrandSchema = mongoose.Schema(
  {
    name: {
      type: String,
      unique: true,
      required: true,
      uppercase: true,
    },
    brandType: {
      type: String,
      enum: ["LUXURY", "LIFESTYLE"],
      uppercase: true,
    },
    brandCategories: [String],
    image: {
      type: String,
    },
    sizeChart: {
      type: String,
    },
    poster: {
      type: String,
    },
    description: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
    },

    slug: { type: String, slug: "name", unique: true, lowercase: true, index: true },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Brand", BrandSchema);
