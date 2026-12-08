/* eslint-disable security/detect-non-literal-fs-filename */
const fs = require("fs");
const Papa = require("papaparse");

const Product = require("../models/productModel");
const Brand = require("../models/brandModel");
const Merchant = require("../models/merchantModel");

exports.calledBySchedular = async (req, res) => {
  console.log("Started scheduled job for moonlight.");

  await createNewProducts();

  return res.status(200).send("Done");
};

const createNewProducts = async () => {
  console.time("createNewProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(fs.createReadStream("/home/prince/Downloads/New_Import/MOONLORDXArktastic.csv"), {
      delimiter: ";",
      header: true,
      complete: function (results) {
        const products = results.data;
        const promises = [];
        promises.push(createProducts(products));
        Promise.all(promises).then(() => {
          //   console.timeEnd("createNewProducts time taken");
          resolve("DONE");
        });
      },
    });
  });
};

const createProducts = async (products) => {
  const merchant = await Merchant.findOne({ _id: "6144476d3374073719a4fccd" }).select(
    "_id name returnPolicy"
  );
  for (let product of products) {
    const brand = await Brand.findOne({ name: "MOONLORD" });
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
    product.rawPrice = product["MRP "];
    product.merchant = merchant;
    product.returnPolicy = merchant.returnPolicy;
    product.gender = "WOMEN";
    product.description = product["Product Description"];
    product.images = [];
    product.color = product["Colour"];
    product.category = product["Type"];
    product.madein = "India";
    product.year = product["Year"];
    // product.season = product["Season"];

    let attributes = {};
    let attributeKeys = [
      "Fabric ",
      "Print",
      "Silhouette",
      "Closure",
      "Pocket Type",
      "Sleeve Type",
      "Neck Type ",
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
    let sheetSizes = ["M"];

    let sizes = [];
    let size_names = "";
    for (let sheetSize of sheetSizes) {
      let size = {
        name: sheetSize,
        quantity: product["Total Pieces"],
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
