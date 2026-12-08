/* eslint-disable security/detect-non-literal-fs-filename */
const fs = require("fs");
const Papa = require("papaparse");

const Product = require("../models/productModel");
const Brand = require("../models/brandModel");
const Merchant = require("../models/merchantModel");
const s3Controller = require("../controllers/s3Controller");

exports.calledBySchedular = async (req, res) => {
  console.log("Started scheduled job for nigh nigh.");

  await createNewProducts();

  return res.status(200).send("Done");
};

const createNewProducts = async () => {
  console.time("createNewProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(fs.createReadStream("/home/prince/Downloads/New_Import/NighNighXArktastic.csv"), {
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
  let handle = "Baby - Sleepy Princess Girls Pure Cotton Night Suit";
  let product = {};
  let images = [];
  let sizes = [];
  let size_names = "";
  let newProduct = false;
  const merchant = await Merchant.findOne({ _id: "614441703374073719a4fca7" }).select(
    "_id name returnPolicy"
  );
  for (let productSheet of products) {
    // console.log(JSON.stringify(product));
    let toBeIgnored = [];
    if (toBeIgnored.includes(productSheet.Unique)) continue;

    if (handle != productSheet.Unique) {
      handle = productSheet.Unique;
      product.images = images;
      product.size_names = size_names.slice(0, -1);
      product.sizes = sizes;
    //   console.log(JSON.stringify(product));
      new Product(product).save();
      product = {};
      images = [];
      sizes = [];
      size_names = "";
      newProduct = false;
    //   break;
    }

    // if (productSheet["Image Src"]) {
    //   let imagedata = await s3Controller.customUploadFileToS3(productSheet["Image Src"]);
    //   if (imagedata.url) {
    //     images.push(imagedata);
    //   }
    // }

    // size logic
    if (productSheet["Size"]) {
      let sizeName = productSheet["Size"];
      //   if (!sizeName) sizeName = "One Size";
      size_names = size_names + sizeName + ",";
      let size = {
        name: sizeName,
        quantity: 2,
        // sku: productSheet["Variant SKU"],
      };
      sizes.push(size);
    }
    if (newProduct) {
      continue;
    }

    product.name = productSheet.Unique;
    product.description = productSheet["Product Description"];
    product.gender = "MEN";
    const brand = await Brand.findOne({ name: "NIGH NIGH" });
    product.brand = brand.name;
    product.brandSlug = brand.slug;
    product.productType = brand.brandType;
    product.color = productSheet["Colour"];
    product.year = productSheet["Year"];
    // let length = productSheet.Size.length;
    // product.productSku = productSheet["Variant SKU"].slice(0, -length);
    product.department = "kidswear";
    product.category = "Nightwear";
    product.rawPrice = productSheet["MRP "];
    // product.weight = Number(productSheet["Variant Grams"]).toFixed(2);

    let attributes = {};
    let attributeKeys = ["Fabric ", "Print", "Sleeve Type", "Neck Type ", "Ocassion"];

    for (let key of attributeKeys) {
      if (productSheet[String(key)]) {
        attributes[String(key)] = productSheet[String(key)];
      }
    }
    product.articleAttributes = attributes;

    let uniqueCode =
      product.brand.slice(0, 4).toUpperCase() +
      "-" +
      product.department.slice(0, 4).toUpperCase() +
      "-" +
      product.brand.slice(0, 4).toUpperCase() +
      "-" +
      product.name.match(/\b\w/g).join("").toUpperCase() +
      product.name.match(/\w\b/g).join("").toUpperCase();

    product.primaryColor = true;

    product.uniqueCode = uniqueCode;
    product.merchant = merchant;
    product.returnPolicy = merchant.returnPolicy;
    newProduct = true;
    product.madein = "India";
  }
  return;
};
