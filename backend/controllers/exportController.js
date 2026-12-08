/* eslint-disable security/detect-non-literal-fs-filename */
const { validationResult } = require("express-validator");
const fs = require("fs");
const Papa = require("papaparse");
const sgMail = require("@sendgrid/mail");
const Product = require("../models/productModel");
const keys = require("../config/keys");
const { directoryParentPath } = keys.fileStorage;
const { clientURL } = keys.app;
const { exportAttachmentMail } = require("../utils/mailUtil");

exports.generateFacebookExport = async (req, res) => {
  let { gender, brand, department, category, merchant, productType } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let query = {};

    if (brand) query.brand = brand.toUpperCase();
    if (category) query.category = category.toUpperCase();
    if (department) query.department = department.toUpperCase();
    if (merchant) query.merchant = merchant;
    if (productType) query.productType = productType.toUpperCase();
    if (gender) query.gender = gender.toUpperCase();
    query.isDraft = false;
    query.isActive = true;

    let products = await Product.find(query).select([
      "price",
      "name",
      "description",
      "isActive",
      "images",
      "brand",
      "gender",
      "color",
      "slug",
    ]);

    let customProducts = [];
    for (let product of products) {
      try {
        let customProduct = {};
        customProduct.id = product._id;
        customProduct.title = product.name?.toLowerCase().substring(0, 150);
        customProduct.description = product.description
          .replace(/<\/?[^>]+(>|$)/g, " ")
          .substring(0, 9999)
          .trim();
        customProduct.availability = product.isActive ? "in stock" : "out of stock";
        customProduct.condition = "new";
        customProduct.price = product.price + " AUD";
        customProduct.link = `${clientURL}/details/${product.slug}`;
        customProduct.image_link = product.images[0].url;
        customProduct.brand = product.brand?.toLowerCase().substring(0, 100);
        customProduct.gender = product.gender?.toLowerCase();
        customProduct.color = product.color?.toLowerCase().substring(0, 200);
        customProduct.shipping = "AU:::0.0 AUD";

        customProducts.push(customProduct);
      } catch (error) {
        continue;
      }
    }

    let a = Papa.unparse(JSON.stringify(customProducts), {
      delimiter: ",",
      header: true,
      skipEmptyLines: false,
    });
    fs.writeFileSync(directoryParentPath + "facebookExport.csv", a);

    await exportAttachmentMail("Facebook", req.user.email);

    return res.json({ msg: "Done" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while creating facebook export." });
  }
};

exports.generateGoogleExport = async (req, res) => {
  let { gender, brand, department, category, merchant, productType } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let query = {};

    if (brand) query.brand = brand.toUpperCase();
    if (category) query.category = category.toUpperCase();
    if (department) query.department = department.toUpperCase();
    if (merchant) query.merchant = merchant;
    if (productType) query.productType = productType.toUpperCase();
    if (gender) query.gender = gender.toUpperCase();
    query.isDraft = false;
    query.isActive = true;
    query.gtin = { $nin: [null, ""] };

    let products = await Product.find(query).select([
      "price",
      "name",
      "description",
      "isActive",
      "images",
      "brand",
      "gender",
      "color",
      "slug",
      "productSku",
      "gtin",
    ]);

    let customProducts = [];
    for (let product of products) {
      try {
        let customProduct = {};
        customProduct.id = product._id;
        customProduct.title = product.name?.toLowerCase().substring(0, 150);
        customProduct.description = product.description
          ?.replace(/<\/?[^>]+(>|$)/g, " ")
          .substring(0, 9999)
          .trim();
        customProduct.link = `${clientURL}/details/${product.slug}`;
        customProduct.image_link = product.images[0].url;
        customProduct.availability = product.isActive ? "in_stock" : "out_of_stock";
        customProduct.price = product.price + " AUD";
        customProduct.brand = product.brand?.toLowerCase().substring(0, 100);
        customProduct.condition = "new";
        customProduct.color = product.color?.toLowerCase().substring(0, 200);
        customProduct.gender = product.gender?.toLowerCase();
        customProduct.gtin = product.gtin;
        customProduct.shipping = "AU::0.00 AUD";

        customProducts.push(customProduct);
      } catch (error) {
        continue;
      }
    }

    let a = Papa.unparse(JSON.stringify(customProducts), {
      delimiter: ",",
      header: true,
      skipEmptyLines: false,
    });
    fs.writeFileSync(directoryParentPath + "googleExport.csv", a);

    await exportAttachmentMail("Google", req.user.email);

    return res.json({ msg: "Done" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while creating google export." });
  }
};

exports.customFieldsProductsExport = async (req, res) => {
  try {
    let { mid, draft, brand, category, status, department, stock } = req.query;

    let { fields } = req.body;

    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let query = {};

    //prepareing query for find

    brand && (query.brand = brand.toUpperCase());
    category && (query.category = category.toUpperCase());
    department && (query.department = department.toUpperCase());
    mid && (query.merchant = mid);
    query.isActive = true;
    query.isDraft = false;
    if (stock) {
      query.totalStockCount = { $gte: 1 };
    }
    fields.push("totalStockCount");

    console.log(fields);
    console.log(query);

    //product find using query & body data
    let products = await Product.find(query).select(fields);

    //export to csv logic
    let customProducts = [];
    for (let product of products) {
      let customProduct = {};

      for (let i = 0; i < fields.length; i++) {
        let keyname = fields[i];

        if (keyname == "description") {
          customProduct.description = product.description
            ?.replace(/<\/?[^>]+(>|$)/g, " ")
            .substring(0, 9999)
            .trim();
          continue;
        }
        if (keyname == "isActive") {
          customProduct.availabilty = product.isActive ? "IN_STOCK" : "OUT_OF_STOCK";
          continue;
        }

        if (keyname == "images") {
          customProduct.images_link = product.images[0]?.url || "N/A";
          continue;
        }
        if (keyname == "totalStockCount") {
          customProduct.totalStockCount = product.totalStockCount;
          continue;
        }
        customProduct[keyname] = product[keyname] || "--";
      }
      customProducts.push(customProduct);
    }

    let a = Papa.unparse(JSON.stringify(customProducts), {
      delimiter: ",",
      header: true,
      skipEmptyLines: false,
    });

    fs.writeFileSync(directoryParentPath + "productExport.csv", a);

    await exportAttachmentMail("customProduct", req.user.email);

    res.status(200).json({ msg: "Mail sent SuccessFully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "There is an error while creating product export." });
  }
};
