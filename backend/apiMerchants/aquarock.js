/* eslint-disable security/detect-non-literal-fs-filename */
const axios = require("axios");
const fs = require("fs");
const Papa = require("papaparse");

const Product = require("../models/productModel");
const Brand = require("../models/brandModel");
const s3Controller = require("../controllers/s3Controller");

// importing keys
const keys = require("../config/keys");
const { directoryParentPath } = keys.fileStorage;

exports.calledBySchedular = async (req, res) => {
  console.log("Started scheduled job for aqua rock.");

  // await deleteProducts();

  // step one to create csv of new products
  // await createAllProductsCSV();

  // step two to compare it with old products csv
  // await compareCSVs();

  // step three create newly received products
  await createNewProducts();

  // step four update new changes in products
  // await updateOldProducts();

  return res.status(200).send("Done");
  // return;
};

const createNewProducts = async () => {
  console.time("createNewProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(fs.createReadStream("/home/prince/Downloads/products_export_1.csv"), {
      delimiter: ",",
      header: true,
      complete: function (results) {
        const products = results.data;
        const promises = [];

        // let a,
        //   j,
        //   temparray,
        //   chunk = 20;

        // for (a = 0, j = 1; a < j; a += chunk) {
        //   temparray = products.slice(a, a + chunk);
        promises.push(createProducts(products));
        // }

        Promise.all(promises).then(() => {
          //   console.timeEnd("createNewProducts time taken");
          resolve("DONE");
        });
      },
    });
  });
};

const createProducts = async (products) => {
  let handle = "barrier-reef-brown-sweater";
  let product = {};
  let images = [];
  let sizes = [];
  let size_names = "";
  let newProduct = false;
  for (let productSheet of products) {
    // console.log(JSON.stringify(product));
    let toBeIgnored = [
      "striped-poncho",
      "thallula-dress",
      "silver-lulu-long-pleated-skirt",
      "gift-card",
    ];
    if (toBeIgnored.includes(productSheet.Handle)) continue;

    if (handle != productSheet.Handle) {
      handle = productSheet.Handle;
      product.images = images;
      product.size_names = size_names.slice(0, -1);
      product.sizes = sizes;
      new Product(product).save();
      product = {};
      images = [];
      sizes = [];
      size_names = "";
      newProduct = false;
    }

    if (productSheet["Image Src"]) {
      let imagedata = await s3Controller.customUploadFileToS3(productSheet["Image Src"]);
      if (imagedata.url) {
        images.push(imagedata);
      }
    }

    // size logic
    if (productSheet["Variant SKU"]) {
      let sizeName = productSheet["Variant SKU"].split(" ").pop();
      if (sizeName == "OS") {
        sizeName = "One Size";
      }
      size_names = size_names + sizeName + ",";
      let size = {
        name: sizeName,
        quantity: productSheet["Variant Inventory Qty"],
        sku: productSheet["Variant SKU"],
      };
      sizes.push(size);
    }
    if (newProduct) {
      continue;
    }

    product.name = productSheet.Title;
    product.description = productSheet["Body (HTML)"];
    product.description = product.description.replaceAll("\\n", " ");
    product.gender = "WOMEN";
    const brand = await Brand.findOne({ name: productSheet.Vendor });
    product.brand = productSheet.Vendor;
    product.brandSlug = brand.slug;
    product.productType = brand.brandType;

    let footwear = ["Boots", "Trainers"];
    let tops = [
      "Jumper",
      "Tops",
      "Dress",
      "Ladies Dress",
      "Jacket",
      "Coat",
      "Ladies Top",
      "Ladies Bomber Jacket",
      "Ladies Blazer",
      "Ladies Shirt",
      "Ladies Cardigan",
      "Ladies T-shirt",
      "Ladies Jumpsuit",
      "Ladies Sweatshirts",
      "Ladies Hoodie",
      "Ladies poncho",
    ];
    let lowerwear = [
      "Ladies Skirt",
      "Jeans",
      "Skirt",
      "Trousers",
      "Ladies Bottoms",
      "Ladies Trousers",
    ];
    let accessories = ["Scarf", "Home Range", "Gift Card"];
    let bags = ["Ladies Bag"];

    if (lowerwear.includes(productSheet.Type)) product.department = "bottoms";
    else if (tops.includes(productSheet.Type)) product.department = "tops";
    else if (footwear.includes(productSheet.Type)) product.department = "footwear";
    else if (bags.includes(productSheet.Type)) product.department = "bags";
    else if (accessories.includes(productSheet.Type)) product.department = "accessories";

    product.category = productSheet.Type.replace("Ladies ", "");
    product.rawPrice = productSheet["Variant Price"];
    product.weight = productSheet["Variant Grams"];

    //   product.variants = JSON.parse(product.variants);
    //   product.images = JSON.parse(product.images);
    //   product.description = product.description.replaceAll("\\n", " ");

    //   if (product.variants.length === 0) continue;
    let uniqueCode =
      "AQUA & Rock".slice(0, 4).toUpperCase() +
      "-" +
      product.department.slice(0, 4).toUpperCase() +
      "-" +
      product.brand.slice(0, 4).toUpperCase() +
      "-" +
      product.name.match(/\b\w/g).join("").toUpperCase() +
      product.name.match(/\w\b/g).join("").toUpperCase();

    // const primaryAlreadyAvailable = await Product.findOne({
    //   uniqueCode,
    // }).select("id");

    // if (primaryAlreadyAvailable) {
    // product.primaryColor = false;
    // } else {
    product.primaryColor = true;
    // }

    product.uniqueCode = uniqueCode;
    product.merchant = "60871bb37e7dd6291a34a339";
    newProduct = true;
    // product.madein = "Turkey";
    // product.articleAttributes = { composition: product.material };
  }
  return;
};
