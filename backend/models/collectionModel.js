const mongoose = require("mongoose");
const slug = require("mongoose-slug-updater");

mongoose.plugin(slug);

const CollectionSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    // Obselete
    // collectionLocationTag: {
    //   type: String,
    // },

    // isDraft --> isActive
    isActive: {
      type: Boolean,
      default: true,
    },

    // seoCollectionName -->  permalink
    permalink: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    poster: String,

    // Type  - Group & products
    collectionType: {
      type: String,
      required: true,
      default: "GROUP",
      enum: ["PRODUCTS", "GROUP", "TARGET"],
    },

    // Filters to use for PRODUCTS Type
    productFilters: {
      // to add filters like -- department, category, subcategory
    },

    // additional settings for PRODUCTS Type
    productSettings: {
      useSlider: {
        type: String,
        default: "YES",
      },
      useGrid: {
        type: String,
        default: "1",
      },
    },

    // Group settings
    posterSettings: {
      posterTitle: String,
      posterDescription: String,
      posterDim: {
        width: String,
        height: String,
      },
      targetLocation: {
        type: String,
        default: "products",
      },
    },

    // Obselete
    // collectionProductType: {
    //   type: String,
    //   required: true,
    // },

    addProductsQueries: {
      type: Array,
    },

    // Obselete
    // description: {
    //   type: String,
    // },

    // TO be used to add page name to collection
    pages: {
      type: [String],
    },
    slug: {
      type: String,
      slug: "name",
      lowercase: true,
      index: true,
      unique: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Collection", CollectionSchema);
