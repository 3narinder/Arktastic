const mongoose = require("mongoose");
const slug = require("mongoose-slug-updater");
const { ObjectId } = mongoose.Schema;

mongoose.plugin(slug);

const PageStructureSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    structure: [],
    pageId: {
      type: ObjectId,
      ref: "Page",
    },
    slug: {
      type: String,
      slug: "name",
      lowercase: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("PageStructure", PageStructureSchema);
