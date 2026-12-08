/* eslint-disable security/detect-non-literal-fs-filename */
const fs = require("fs");
const Papa = require("papaparse");

const Merchant = require("../models/merchantModel");
const Product = require("../models/productModel");
const Brand = require("../models/brandModel");

exports.calledBySchedular = async (req, res) => {
  console.log("Started import for ALTER EGO.");

  await createNewProducts();

  return res.status(200).send("Done");
};

const createNewProducts = async () => {
  console.time("createNewProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(fs.createReadStream("/home/prince/Downloads/AlterEgo/FOR_ARKTASTIC.csv"), {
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
  const merchant = await Merchant.findOne({ _id: "60fa6488dbb6c346a8cef0a2" }).select(
    "_id name returnPolicy"
  );
  for (let product of products) {
    const brand = await Brand.findOne({ name: "ALTER EGO" });
    product.brand = brand.name;
    product.brandSlug = brand.slug;
    product.productType = brand.brandType;
    product.department = "suiting-and-dresses";
    product.name = product["Product name"];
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
    product.rawPrice = product["MRP "];
    product.merchant = merchant;
    product.returnPolicy = merchant.returnPolicy;
    product.gender = "WOMEN";
    product.description = product["Product Description"];
    product.images = [];
    product.color = product["COLOR"];
    product.category = product["Type"];
    product.madein = product["Country of Manufacturing"];
    product.year = product["Year"];
    product.season = product["Season"];

    let attributes = {};
    let attributeKeys = [
      "Model Height",
      "Total Pieces",
      "Fabric ",
      "Print",
      "Silhouette",
      "Closure",
      "Pocket Type",
      "Sleeve Type",
      "Neck Type",
      "Ocassion",
      "Washcare",
    ];

    for (let key of attributeKeys) {
      if (product[String(key)]) {
        attributes[String(key)] = product[String(key)];
      }
    }
    product.articleAttributes = attributes;

    // populating size from size_names
    let sheetSizes = ["XS", "S", "M", "L", "XL", "XXL"];

    let sizes = [];
    let size_names = "";
    for (let sheetSize of sheetSizes) {
      let size = {
        name: sheetSize,
        quantity: product["QTY"],
      };
      size_names = size_names + sheetSize + ",";
      sizes.push(size);
    }
    product.size_names = size_names.slice(0, -1);
    product.sizes = sizes;

    product.price = 0;
    product.discount = 0;

    new Product(product).save();
    // break;
  }
  return;
};
