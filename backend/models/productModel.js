const mongoose = require("mongoose");
const slug = require("mongoose-slug-updater");

mongoose.plugin(slug);

const productSchema = mongoose.Schema(
  {
    productSku: {
      type: String,
    },
    // Global Trade Item Number (GTIN) - EAN, UPC of products
    gtin: {
      type: String,
      trim: true,
    },
    // same for different colors.
    uniqueCode: {
      type: String,
      required: true,
    },
    // to consider state of product
    isDraft: {
      type: Boolean,
      default: true,
    },
    // true if product added into google shop
    googleShopFlag: {
      type: Boolean,
      default: false,
    },
    // reason why this product is drafted
    isDraftReason: {
      type: String,
      default: "NEWLY_CREATED",
      enum: [
        "NEWLY_CREATED",
        "RAW_PRICE_REMOVED",
        "RAW_PRICE_CHANGED",
        "PROBLEM_WITH_PRODUCT_METADATA",
        "PROBLEM_WITH_PRODUCT_IMAGES",
        "UNAPPROVED_BY_MERCHANT",
        "TO_BE_PROVED",
        "MARK_DUPLICATE",
        "CHEAPER_IN_MARKET",
        null,
      ],
      uppercase: true,
    },
    // to check duplicacy based on uType
    isDuplicate: {
      type: Boolean,
      default: false,
    },
    duplicateOrigin: {
      type: mongoose.Schema.Types.ObjectId,
    },
    // depends on stock availability
    isActive: {
      type: Boolean,
      default: true,
    },
    isActiveFalseDate: { type: Date },
    barcode: {
      type: String,
      default: undefined,
    },
    // to check luxury or lifestyle
    productType: {
      type: String,
      required: true,
      enum: ["LUXURY", "LIFESTYLE"],
      uppercase: true,
    },
    name: {
      type: String,
      required: true,
      maxlength: 128,
    },
    slug: {
      type: String,
      // slug: "name",
      lowercase: true,
      required: false,
      unique: true,
      index: true,
    },
    brand: {
      type: String,
      required: true,
      uppercase: true,
    },
    brandSlug: {
      type: String,
    },
    // department: {
    gender: {
      type: String,
      required: true,
      enum: ["MEN", "WOMEN", "UNISEX"],
      uppercase: true,
    },
    // category: {
    department: {
      type: String,
      required: true,
      uppercase: true,
    },
    // subcategory: {
    category: {
      type: String,
      required: true,
      uppercase: true,
    },
    // itemType: {
    subcategory: {
      type: String,
    },
    productCollection: {
      type: [String],
      default: [],
    },
    productTag: {
      type: Object,
    },
    color: {
      type: String,
      uppercase: true,
    },

    primaryColor: {
      type: Boolean,
      default: false,
    },
    season: {
      type: String,
      uppercase: true,
    },
    year: {
      type: Number,
    },
    // to check profit group of product, will be used during sale
    league: {
      type: String,
      default: null,
      enum: [
        "DIAMOND",
        "PLATINUM",
        "GOLD",
        "SILVER",
        "BRONZE",
        "GARBAGE",
        null,
      ],
      uppercase: true,
    },
    // price provided by the merchant
    rawPrice: {
      type: Number,
      default: 0,
      min: [0, "Not valid rawPrice"],
    },
    mrp: {
      type: Number,
      required: true,
      default: 0,
      min: [0, "Not valid mrp"],
    },
    // field to maintain last value of price
    originalPrice: {
      type: Number,
      required: true,
      default: 0,
      min: [0, "Not valid price"],
    },
    price: {
      type: Number,
      required: true,
      default: 0,
      min: [0, "Not valid price"],
    },
    discount: {
      type: Number,
      default: 0,
      min: [0, "Not valid discount"],
    },
    // to timed sales
    futureDiscountedPrice: {
      type: Number,
      default: 0,
      min: [0, "Not valid discount"],
    },
    discountDisplayLabel: {
      type: String,
    },
    images: {
      type: Array,
      required: true,
    },
    // used in case product coming from API
    productId: {
      type: String,
    },
    merchant: {
      type: mongoose.Schema.ObjectId,
      ref: "Merchant",
      required: true,
    },
    // will be in grams
    weight: {
      type: Number,
      // required: true,
      default: 0,
      min: [0, "Not valid weight"],
    },
    totalStockCount: {
      type: Number,
      required: true,
      default: 0,
    },
    isUnlimitedStock: {
      type: Boolean,
      default: false,
    },
    size_names: {
      type: String,
      default: "one size",
      required: true,
      uppercase: true,
    },
    tags: [{ type: String, lowercase: true }],
    sizes: [
      {
        name: { type: String, uppercase: true },
        quantity: { type: Number },
        sku: { type: String },
      },
    ],
    rating: {
      type: Number,
      required: true,
      default: 0,
      min: [0, "Not valid rating"],
      max: [5, "Not valid rating"],
    },
    numReviews: {
      type: Number,
      required: true,
      default: 0,
      min: [0, "Not valid numReviews counts"],
    },
    counter: {
      type: Number,
      default: 0,
      min: [0, "Not valid number for counter"],
    },
    soldCount: {
      type: Number,
      default: 0,
      min: [0, "Not valid number for soldCount"],
    },
    // additional information
    madein: {
      type: String,
    },
    description: {
      type: String,
      default: "",
    },
    // these will be filterable
    articleAttributes: {
      type: Map,
      of: String,
    },
    // these will be non-filterable
    specsFields: {
      type: Map,
      of: String,
    },
    returnPolicy: {
      type: [{ type: String, uppercase: true }],
      enum: ["CHANGEOFMIND", "WRONGSIZE", "DEFECTED"],
      default: ["DEFECTED"],
      required: true,
    },
    seoFields: {
      type: Map,
      of: String,
    },
    expectedDelivery: {
      type: String,
    },

    routine: {
      type: mongoose.Schema.ObjectId,
      ref: "Routine",
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

productSchema.pre("save", function (next) {
  let totalCount = 0;
  for (let size of this.sizes) {
    totalCount = totalCount + size.quantity;
  }
  this.totalStockCount = totalCount;

  if (totalCount <= 0) {
    this.isActive = false;
  }

  if (this.isUnlimitedStock || totalCount > 0) {
    this.isActive = true;
  }

  if (!this.isActive) {
    this.isActiveFalseDate = new Date();
  }

  next();
});
// productSchema.post("findOneAndUpdate", function (next) {
//   let totalCount = 0;
//   for (let size of this.sizes) {
//     totalCount = totalCount + size.quantity;
//   }
//   this.totalStockCount = totalCount;

//   next();
// });
// productSchema.index({ name: "text", brand: "text", category: "text", subcategory: "text" });

module.exports = mongoose.model("Product", productSchema);
