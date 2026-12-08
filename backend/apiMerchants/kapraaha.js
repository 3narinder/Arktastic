/* eslint-disable security/detect-non-literal-fs-filename */
const axios = require("axios");
const fs = require("fs");
const Papa = require("papaparse");

const Merchant = require("../models/merchantModel");
const Product = require("../models/productModel");
const Brand = require("../models/brandModel");
const s3Controller = require("../controllers/s3Controller");

// importing keys
const keys = require("../config/keys");
const { directoryParentPath } = keys.fileStorage;

exports.calledBySchedular = async (req, res) => {
  console.log("Started scheduled job for kapraaha.");

  await createNewProducts();

  return res.status(200).send("Done");
};

const createNewProducts = async () => {
  console.time("createNewProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(fs.createReadStream("/home/prince/Downloads/Kapraaha/ARKTASTIC.csv"), {
      delimiter: ";",
      header: true,
      complete: function (results) {
        const products = results.data;
        const promises = [];

        // console.log(products[0]);
        // let a,
        //   j,
        //   temparray,
        //   chunk = 20;

        // for (a = 0, j = 1; a < j; a += chunk) {
        //   temparray = products.slice(a, a + chunk);
        // products.shift();
        promises.push(createProducts(products));
        // }

        Promise.all(promises).then(() => {
          console.timeEnd("createNewProducts time taken");
          resolve("DONE");
        });
      },
    });
  });
};

const createProducts = async (products) => {
  const merchant = await Merchant.findOne({ _id: "60e590e0f192608c5278a083" }).select(
    "_id name returnPolicy"
  );
  for (let product of products) {
    const brand = await Brand.findOne({ name: "JUNIPER" });
    product.brand = brand.name;
    product.brandSlug = brand.slug;
    product.productType = brand.brandType;
    product.department = "suiting-and-dresses";
    product.name = product["Product Name"];
    let uniqueCode =
      merchant.name.slice(0, 4).toUpperCase() +
      "-" +
      product.department.slice(0, 4).toUpperCase() +
      "-" +
      product.brand.slice(0, 4).toUpperCase() +
      "-" +
      product.name.match(/\b\w/g).join("").toUpperCase() +
      product.name.match(/\w\b/g).join("").toUpperCase();

    product.primaryColor = true;
    product.uniqueCode = uniqueCode;
    product.rawPrice = product["MRP"];
    product.productSku = product["STYLE NO."];
    product.productId = product["STYLE NO."];
    product.merchant = merchant;
    product.returnPolicy = merchant.returnPolicy;
    product.gender = "WOMEN";
    product.description = product["Product Detail Description"];
    product.images = [];
    product.color = product["Colour"];
    product.category = product["Sub Category 1"];

    let attributes = {};
    let attributeKeys = [
      "Fabric Detail/Material/ Ingredient",
      "Collection Name",
      "ICONS (Product use)",
      "Fit",
    ];

    console.log(product["STYLE NO."]);
    for (let key of attributeKeys) {
      if (product[String(key)] && key === "ICONS (Product use)") {
        for (let i of product[String(key)].split(",")) {
          let a = i.split(":");
          attributes[a[0].trim()] = a[1].trim().replace("\""," inches");
        }
      } else {
        attributes[String(key)] = product[String(key)];
      }
    }
    product.articleAttributes = attributes;

    // populating size from size_names
    let specialSize = ["KFL 02", "KFS 02", "KFL 03", "KFS 03", "KFL 04", "KFL 05"];
    if (!specialSize.includes(product["STYLE NO."])) {
      let sheetSizes = ["XS", "S", "M", "L", "XL"];
      let sizes = [];
      let size_names = "";
      for (let sheetSize of sheetSizes) {
        let size = {
          name: sheetSize,
          quantity: 3,
          sku: product["STYLE NO."] + "_" + sheetSize,
        };
        size_names = size_names + sheetSize + ",";
        sizes.push(size);
      }
      product.size_names = size_names.slice(0, -1);
      product.sizes = sizes;
    } else {
      let sizes = [];
      let size = {
        name: "FREE SIZE",
        quantity: 3,
        sku: product["STYLE NO."],
      };
      sizes.push(size);
      product.size_names = "FREE SIZE";
      product.sizes = sizes;
    }

    product.price = 0;
    product.discount = 0;

    new Product(product).save();
    // break;
  }
  return;
};
