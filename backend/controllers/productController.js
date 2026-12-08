const { validationResult } = require("express-validator");
const xlsx = require("xlsx");

// Loading User Model and helpers
const Merchant = require("../models/merchantModel");
const Customer = require("../models/customerModel.js");
const Logger = require("../models/loggerModel");
const Product = require("../models/productModel");
const OfferTags = require("../models/offerTagsModel");
const OrderProduct = require("../models/orderProductModel");
const { generateGenericTags } = require("../utils/tags");
const { getSingleProductStock } = require("../utils/liveStock");
const {
  productInsertToGoogleShop,
  productUpdateToGoogleShop,
} = require("../utils/googleShopUtil");
const keys = require("../config/keys.js");

const { addReport } = require("./reportController");

exports.getSingleProduct = async (req, res) => {
  const id = req.params.id;
  const { mid } = req.query;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    let merchant = null;

    if (mid) {
      merchant = await Merchant.findOne({
        _id: mid,
      });
    } else {
      merchant = await Merchant.findOne({ user: req.user.id }).select("_id");
    }

    const product = await Product.findOne({
      _id: id,
      merchant: merchant,
    });

    if (product) {
      await new Logger({
        actionType: "Seen",
        adminId: req.user.id,
        onModel: "Product",
        items: product._id,
        message: "Seen Merchant Product",
      }).save();

      return res.json(product);
    } else {
      return res.status(404).json({ msg: "Product not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error reading product" });
  }
};

// For reference
exports.createProductOld = async (req, res) => {
  try {
    // Validation
    // const errors = validationResult(req);
    // if (!errors.isEmpty()) {
    //   return res.status(400).json(errors.array()[0]);
    // }

    const merchant = await Merchant.findOne({ user: req.user.id }).select(
      "_id"
    );

    let products = new Map();

    for (let product of req.body) {
      // populate details if duplicate
      const duplicate = await Product.findOne({
        brand: product.brand,
        productSku: product.productSku,
      }).select("id");

      if (duplicate) {
        product.isDuplicate = true;
        product.duplicateOrigin = duplicate.id;
      }

      // populating size from size_names
      product.size_names = product.size_names.replaceAll(" ", "");
      let sizes = [];
      for (let sizeName of new Set(product.size_names.split(","))) {
        let size = {
          name: sizeName,
          quantity: 0,
        };
        sizes.push(size);
      }
      product.sizes = sizes;
      product.merchant = merchant;
      const singleProduct = await new Product(product).save();
      products.set(singleProduct.id, singleProduct);
    }

    if (products.size > 1) {
      for (let [key, value] of products) {
        value.colorVariantAvailable = true;
        value.colorVariantIds = [...products.keys()];
        value.colorVariantIds = value.colorVariantIds.filter((e) => e != key);
        await value.save();
      }
    }

    return res.json({ msg: "Products created successfuly." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error creating product" });
  }
};

exports.createProduct = async (req, res) => {
  try {
    // Validation
    // const errors = validationResult(req);
    // if (!errors.isEmpty()) {
    //   return res.status(400).json(errors.array()[0]);
    // }
    let product = req.body;
    const merchant = await Merchant.findOne({ user: req.user.id }).select(
      "_id name returnPolicy"
    );

    let uniqueCode =
      merchant.name.slice(0, 4).toUpperCase() +
      "-" +
      product.category.slice(0, 4).toUpperCase() +
      "-" +
      product.brand.slice(0, 4).toUpperCase() +
      "-" +
      product.name.match(/\b\w/g).join("").toUpperCase() +
      product.name.match(/\w\b/g).join("").toUpperCase();

    // populate details if duplicate
    const duplicate = await Product.findOne({
      brand: product.brand,
      productSku: product.productSku,
    }).select("id");

    if (duplicate) {
      product.isDuplicate = true;
      product.duplicateOrigin = duplicate.id;
    }
    const primaryAlreadyAvailable = await Product.findOne({
      uniqueCode,
    }).select("id");

    if (primaryAlreadyAvailable) {
      product.primaryColor = false;
    } else {
      product.primaryColor = true;
    }
    product.slug = product.name
      .replace(/[^a-z0-9]+/gi, "-")
      .replace(/^-*|-*$/g, "")
      .toLowerCase();

    //populating size_names from sizes
    let size_names = "";
    for (let size of product.sizes) {
      size_names = size_names + size.name + ",";
    }
    product.size_names = size_names.slice(0, -1);
    product.merchant = merchant;
    product.returnPolicy = merchant.returnPolicy;
    product.uniqueCode = uniqueCode;
    product.articleAttributes = { composition: "" };
    await generateGenericTags(product);

    await new Product(product).save();

    return res.json({ msg: "Products created successfuly." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error creating product" });
  }
};

exports.updateProduct = async (req, res) => {
  const id = req.params.id;
  const { mid } = req.query;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    let merchant = null;

    if (mid) {
      merchant = await Merchant.findOne({
        _id: mid,
      });
    } else {
      merchant = await Merchant.findOne({ user: req.user.id }).select("_id");
    }
    req.body.merchant = merchant;

    // to update size_names and totalStockCount field with new sizes
    let size_names = "";
    let totalCount = 0;
    if (req.body.sizes) {
      for (let size of req.body.sizes) {
        size_names = size_names + size.name + ",";
        totalCount = totalCount + size.quantity;
      }
      req.body.size_names = size_names.slice(0, -1);
      req.body.totalStockCount = totalCount;
    }

    if (totalCount > 0 || req.body.isUnlimitedStock) {
      req.body.isActive = true;
    } else {
      req.body.isActive = false;
      req.body.isActiveFalseDate = new Date();
    }

    await generateGenericTags(req.body);

    if (
      merchant._id == keys.dataSpecific.koreanMerchantId ||
      merchant._id == keys.dataSpecific.wwtechMerchantId
    ) {
      if (!req.body.isDraft) {
        if (req.body.googleShopFlag) {
          productUpdateToGoogleShop(req.body, false);
        } else {
          productInsertToGoogleShop(req.body);
          req.body.googleShopFlag = true;
        }
      }
      if (req.body.isDraft && req.body.googleShopFlag) {
        productUpdateToGoogleShop(req.body, false);
      }
    }

    let merchants = [
      keys.dataSpecific.koreanMerchantId,
      keys.dataSpecific.perfumeMerchantId,
      keys.dataSpecific.candleMerchantId,
      keys.dataSpecific.catchyTimeMerchantId,
      keys.dataSpecific.wwtechMerchantId,
      keys.dataSpecific.leamMerchantId,
    ];

    //to update profit group of product
    if (
      req.body.isDraft == false &&
      req.body.price > 0 &&
      merchants.includes(String(merchant._id))
    ) {
      let cp;
      if (
        merchant._id == keys.dataSpecific.wwtechMerchantId ||
        merchant._id == keys.dataSpecific.leamMerchantId
      ) {
        cp = req.body.rawPrice * 1.815;
      } else {
        cp = req.body.rawPrice * 1.1;
      }
      let profitPercentage = ((req.body.price - cp) / req.body.price) * 100;
      if (profitPercentage > 60) {
        req.body.league = "DIAMOND";
      } else if (profitPercentage > 40) {
        req.body.league = "PLATINUM";
      } else if (profitPercentage > 25) {
        req.body.league = "GOLD";
      } else if (profitPercentage > 10) {
        req.body.league = "SILVER";
      } else if (profitPercentage > 0) {
        req.body.league = "BRONZE";
      } else {
        req.body.league = "GARBAGE";
      }
    }

    const product = await Product.findOneAndUpdate(
      { _id: id, merchant: merchant },
      {
        $set: req.body,
      }
    );
    if (mid && mid.length > 0) {
      await new Logger({
        actionType: "Update",
        adminId: req.user.id,
        message: `Product updated`,
        onModel: "Product",
        items: product,
      }).save();
    }
    if (product) {
      res.json({ message: "Product is Updated" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error updating product" });
  }
};

exports.deleteProduct = async (req, res) => {
  const id = req.params.id;
  const { mid } = req.query;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let merchant = null;

    if (mid) {
      merchant = await Merchant.findOne({
        _id: mid,
      });
    } else {
      merchant = await Merchant.findOne({ user: req.user.id }).select("_id");
    }

    const product = await Product.findOne({ _id: id, merchant: merchant });
    if (product) {
      product.remove();

      return res.json({ message: "Product Deleted" });
    } else {
      return res.status(404).json({ msg: "Product not found" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error reading product" });
  }
};

exports.checkForProductDuplicates = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const merchant = await Merchant.findOne({ user: req.user.id }).select(
      "_id"
    );

    let duplicateSku = "";
    const duplicate = await Product.findOne({
      brand: req.body.brand,
      productSku: req.body.productSku,
      merchant: merchant,
    }).select(["id", "productSku"]);

    if (duplicate) duplicateSku = duplicate.productSku;

    return res.json(duplicateSku);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ msg: "Failed to check for Product duplicates" });
  }
};

// For reference
exports.createMultiProducts = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    if (!req.file) {
      return res.status(400).json({ msg: "Please upload excel file" });
    }
    const merchant = await Merchant.findOne({ user: req.user.id }).select(
      "_id"
    );

    // eslint-disable-next-line security/detect-non-literal-fs-filename
    const workbook = xlsx.readFile(req.file.path);
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];

    const products = [];
    let product = {
      sizes: [],
    };

    for (let cell in worksheet) {
      const cellAsString = cell.toString();
      if (
        cellAsString[1] !== "r" &&
        cellAsString !== "m" &&
        cellAsString[1] > 1
      ) {
        if (cellAsString[0] === "B") {
          product.name = worksheet[String(cell)].v;
        }
        if (cellAsString[0] === "C") {
          product.color = worksheet[String(cell)].v;
        }
        if (cellAsString[0] === "D") {
          product.brand = worksheet[String(cell)].v;
        }
        if (cellAsString[0] === "E") {
          product.defaultPrice = worksheet[String(cell)].v;
        }
        if (cellAsString[0] === "F") {
          product.department = worksheet[String(cell)].v;
        }
        if (cellAsString[0] === "G") {
          product.category = worksheet[String(cell)].v;
        }
        if (cellAsString[0] === "H") {
          product.gender = worksheet[String(cell)].v;
        }
        if (cellAsString[0] === "I") {
          product.season = worksheet[String(cell)].v;
        }
        if (cellAsString[0] === "J") {
          product.madein = worksheet[String(cell)].v;
        }

        if (cellAsString[0] === "K") {
          product.composition = worksheet[String(cell)].v;
          product.merchant = merchant._id;
          products.push(product);
          product = {};
        }
      }
    }

    res.json(await Product.create(products));
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error creating product" });
  }
};

exports.relatedProducts = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    let { department, brand } = req.query;

    const relatedProducts = await Product.find({
      brand,
      department,
      isDraft: false,
      isActive: true,
    }).limit(12);

    return res.json(relatedProducts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Failed to get related Products." });
  }
};

exports.getSingleProductBySlug = async (req, res) => {
  const slug = req.params.slug;
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    // populate("merchant", ["returnPeriod"]);

    // PENDING
    // const product = await Product.aggregate([
    //   { $match: { slug } },
    //   {
    //     $lookup: {
    //       from: "offertags",
    //       localField: "productTag",
    //       foreignField: "name",
    //       as: "p_tag",
    //     },
    //   },
    //   {
    //     $lookup: {
    //       from: "merchants",
    //       localField: "merchant",
    //       foreignField: "_id",
    //       as: "merchantData",
    //     },
    //   },
    //   {
    //     $project: {
    //       name: 1,
    //       merchantData: 1,
    //       p_tag,
    //       images: 1,
    //       slug: 1,
    //     },
    //   },
    // ]);

    let product = await Product.findOneAndUpdate(
      { slug: slug },
      { $inc: { counter: 1 } },
      { new: true }
    ).populate({
      path: "merchant",
      model: "Merchant",
      select: ["returnPeriod", "registeredOfficeAddress", "expectedDelivery"],
      populate: {
        path: "registeredOfficeAddress",
        model: "Address",
        select: ["country"],
      },
    });

    addReport(
      "ProductMetrics",
      product.name,
      { id: product._id, image: product.images[0]?.url },
      { "metrics.count": 1 }
    );

    // addReport(
    //   "ProductMetrics",
    //   product.name,
    //   { id: product._id, image: product.images[0]?.url },
    //   { "metrics.count": 1 },
    //   "1"
    // );

    if (product) {
      let productCopy = product.toObject();
      if (productCopy.isUnlimitedStock) {
        productCopy.actQty = productCopy.totalStockCount;
        productCopy.totalStockCount = keys.dataSpecific.unlimitedStockLimit;
      }
      product.articleAttributes &&
        (productCopy.articleAttributes = product.articleAttributes);
      product.seoFields && (productCopy.seoFields = product.seoFields);
      product.specsFields && (productCopy.specsFields = product.specsFields);

      return res.json(productCopy);
    } else {
      return res.status(404).json({ msg: "Product not found." });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Failed to get Product." });
  }
};

exports.getProductsLiveStock = async (req, res) => {
  const productIds = req.body.productIds;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const responseData = {};
    const promises = [];

    if (!productIds || !(productIds instanceof Array))
      return res.json(responseData);

    for (let productId of productIds) {
      promises.push(getSingleProductStock(productId, responseData));
    }

    Promise.all(promises).then(() => {
      return res.json(responseData);
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ msg: "Failed to get Live Stock of Product." });
  }
};

exports.getCartProductsLiveStock = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const responseData = {};
    const promises = [];

    const customer = await Customer.findOne({ user: req.user.id }).populate({
      path: "cart.products.product",
      model: "Product",
      select: ["_id"],
    });
    for (let product of customer.cart.products) {
      promises.push(getSingleProductStock(product.product._id, responseData));
    }

    Promise.all(promises).then(() => {
      return res.json("Done");
    });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ msg: "Failed to get Live Stock of Cart Product." });
  }
};

exports.deleteProduct = async (req, res) => {
  const id = req.params.id;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const product = await Product.findOne({ _id: id });

    if (product) {
      await product.remove();
      res.json({ message: "Product removed" });
    } else {
      return res.status(404).json({ msg: "Product not found" });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Product not found" });
  }
};

exports.permaLinkCheck = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    let { productId, newSlug, slug } = req.body;
    let isDuplicatePermalink;
    if (newSlug) {
      isDuplicatePermalink = await Product.findOne({
        _id: {
          $ne: productId,
        },
        slug: newSlug,
      }).select("slug");
    } else {
      isDuplicatePermalink = await Product.findOne({
        _id: {
          $ne: productId,
        },
        slug,
      }).select("slug");
    }

    if (isDuplicatePermalink) {
      return res.json({ message: "This permalink already exists" });
    }
    return res.json({ message: "you are good to go", slug: newSlug });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error in adding permalink" });
  }
};

exports.bulkUnlimitedStock = async (req, res) => {
  let { products, appliedFilters, type } = req.body;

  let query = {};
  try {
    if (!req.body) {
      return res.status(400).json({ msg: "Add any parameter" });
    }

    if (!appliedFilters) {
      query._id = { $in: products };
    } else {
      let { mid, brand, draft, status, tag, ...rest } = appliedFilters;
      brand && (query.brandSlug = brand);
      mid && (query.merchant = mid);
      tag && (query["productTag.name"] = tag.replaceAll("+", " "));

      status &&
        (status === "active"
          ? (query["isActive"] = true)
          : status === "draft" && (query["isActive"] = false));

      if (draft) {
        if (draft === "approved") {
          query["isDraft"] = false;
        } else if (draft !== "all") {
          query["isDraftReason"] = draft;
        }
      }

      query = { ...query, ...rest };
    }

    console.log(query);

    let productsDB = await Product.find(query).select([
      "sizes",
      "isActive",
      "googleShopFlag",
    ]);

    for (let product of productsDB) {
      product.isUnlimitedStock = type === "add" ? true : false;
      await product.save();
    }

    for (let productDB of productsDB) {
      if (productDB.googleShopFlag) {
        let newProductDB = await Product.findOne({ _id: productDB._id }).select(
          [
            "name",
            "isActive",
            "isDraft",
            "googleShopFlag",
            "price",
            "mrp",
            "weight",
          ]
        );

        await productUpdateToGoogleShop(newProductDB, true);
      }
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "error while adding offer tag to products" });
  }
};

exports.findCustomersForProduct = async (req, res) => {
  try {
    let _out = await OrderProduct.find({
      "products.product": req.params.id,
      paymentReceived: true,
    })
      .select(["customer", "deliverAddress", "createdAt"])
      .populate("deliverAddress")
      .populate({
        path: "customer",
        select: ["user"],
        populate: {
          path: "user",
          model: "User",
          select: ["firstName", "lastName", "email"],
        },
      });

    return res.status(200).json(_out);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "error while finding customers" });
  }
};
