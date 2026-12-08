const mongoose = require("mongoose");

// @Decision -- Slugify urls
// Mongoose.plugin(slug);

const sigmaSchema = {
  pageType: String,
  redirection: String,
  metaTitle: { type: String, default: "Title" },

  metaDescription: String,
  token: String,

  isActive: {
    type: Boolean,
    default: false,
  },
  structure: [],
};

module.exports = sigmaSchema;
