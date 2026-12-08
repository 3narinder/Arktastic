/* eslint-disable security/detect-non-literal-fs-filename */
const fs = require("fs");
const Papa = require("papaparse");

const Product = require("../models/productModel");
const Brand = require("../models/brandModel");
const Merchant = require("../models/merchantModel");
const s3Controller = require("../controllers/s3Controller");

exports.calledBySchedular = async (req, res) => {
  console.log("Started scheduled job for romeomerino.");

  await createNewProducts();

  return res.status(200).send("Done");
};

const createNewProducts = async () => {
  console.time("createNewProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(fs.createReadStream("/home/prince/Downloads/Romeo_Merino/ArkasticProducts.csv"), {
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
  let handle = "merino-wool-cardigan-vest-green-gables";
  let product = {};
  let images = [];
  let sizes = [];
  let size_names = "";
  let newProduct = false;
  const merchant = await Merchant.findOne({ _id: "612cacee9e364b76eee68163" }).select(
    "_id name returnPolicy"
  );
  for (let productSheet of products) {
    // console.log(JSON.stringify(product));
    let toBeIgnored = ["copy-of-mens-full-zip-hoodie"];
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
      // break;
    }

    if (productSheet["Image Src"]) {
      let imagedata = await s3Controller.customUploadFileToS3(productSheet["Image Src"]);
      if (imagedata.url) {
        images.push(imagedata);
      }
    }

    // size logic
    if (productSheet["Variant SKU"]) {
      let sizeName = productSheet["Size"];
      if (!sizeName) sizeName = "One Size";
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
    product.description = product.description.replaceAll("Â", "");
    product.description = product.description.replaceAll("â€", "\"");
    product.gender = "MEN";
    const brand = await Brand.findOne({ name: "ROMEOMERINO" });
    product.brand = brand.name;
    product.brandSlug = brand.slug;
    product.productType = brand.brandType;
    let length = productSheet.Size.length;
    product.productSku = productSheet["Variant SKU"].slice(0, -length);

    if (productSheet["Type"] === "Accessories") {
      product.department = "accessories";
    } else {
      product.department = "tops";
    }
    product.category = "CLOTHING SET";
    product.rawPrice = productSheet["Variant Price"];
    product.weight = Number(productSheet["Variant Grams"]).toFixed(2);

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
    product.madein = "USA";
  }
  return;
};
