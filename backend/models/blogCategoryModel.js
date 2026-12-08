const mongoose = require("mongoose");
const slug = require("mongoose-slug-updater");

mongoose.plugin(slug);

const BlogCategorySchema = mongoose.Schema(
  {
    name: {
      type: String,
    },

    poster: String,

    slug: { type: String, slug: "name", unique: true, lowercase: true, index: true },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("BlogCategory", BlogCategorySchema);
