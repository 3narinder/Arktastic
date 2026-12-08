const Mongoose = require("mongoose");
const slug = require("mongoose-slug-updater");

Mongoose.plugin(slug);

// Department Schema
const DepartmentSchema = new Mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
    },
    slug: {
      type: String,
      slug: "name",
      unique: true,
      lowercase: true,
      index: true,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = Mongoose.model("Department", DepartmentSchema);
