const Mongoose = require("mongoose");
const slug = require("mongoose-slug-updater");

Mongoose.plugin(slug);

const categorySchema = new Mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
    },
    slug: {
      type: String,
      slug: "name",
      lowercase: true,
      index: true,
    },
    urlAllowance: ["string"],
    subcategories: ["string"],
    primaryFields: {},
    additionalFields: {},
    parent: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = Mongoose.model("Category", categorySchema);
