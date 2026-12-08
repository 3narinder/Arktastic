const mongoose = require("mongoose");
const slug = require("mongoose-slug-updater");
const sigmaSchema = require("./sigmaSchema");

mongoose.plugin(slug);

const BlogPostSchema = mongoose.Schema(
  {
    ...sigmaSchema,
    name: {
      type: String,
    },
    author: {
      type: String,
      default: "Admin",
    },
    views: {
      type: Number,
      default: 0,
      min: [0, "Not valid number for counter"],
    },
    featuredImage: {},
    department: {
      type: String,
      default: "",
    },
    metaData: {
      keywords: Number,
      readTime: String,
    },
    category: String,
    tags: [String],
    description: {
      type: String,
      trim: true,
    },
    postType: {
      type: String,
      default: "TRADITIONAL",
      enum: ["TRADITIONAL", "WIDE", "WIDE_MODERN", "VERTICAL"],
    },
    postStyles: {},
    sidebar: {
      type: Boolean,
      default: true,
    },
    isActive: {
      type: Boolean,
      default: false,
    },
    slug: { type: String, slug: "name", unique: true, lowercase: true, index: true },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("BlogPost", BlogPostSchema);
