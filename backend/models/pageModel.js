const mongoose = require("mongoose");
const sigmaSchema = require("./sigmaSchema");
const { ObjectId } = mongoose.Schema;

const PageSchema = mongoose.Schema(
  {
    ...sigmaSchema,
    name: {
      type: String,
      required: true,
    },
    slug: [],
    department: String,
    version: {
      type: ObjectId,
      ref: "PageStructure",
    },
    versions: [
      {
        type: ObjectId,
        ref: "PageStructure",
      },
    ],
    url: {
      type: String,
      lowercase: true,
      index: true,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Page", PageSchema);
