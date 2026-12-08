/* eslint-disable security/detect-non-literal-fs-filename */
const fs = require("fs");
const Papa = require("papaparse");

const Product = require("../models/productModel");
const Brand = require("../models/brandModel");
const Merchant = require("../models/merchantModel");
const s3Controller = require("../controllers/s3Controller");

exports.calledBySchedular = async () => {
  console.log("Started scheduled job for zaitoon.");

  await createNewProducts();

  console.log("DONE");
};

const createNewProducts = async () => {
  console.log("Inside");
  console.time("createNewProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(fs.createReadStream("/Users/narinder/Desktop/wb-new.csv"), {
      delimiter: ",",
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
  // products = products.splice(0, 2);
  let handle =
    "zaitoon-raushan-light-blush-cotton-lawn-salwar-suit-set-unstitched";
  let product = {};
  let images = [];
  let sizes = [];
  let size_names = "";
  // let newProduct = false;
  let sizeFlag = false;
  const merchant = await Merchant.findOne({
    _id: "65127b5ea12171b6a0a9f175",
  }).select("_id name returnPolicy");

  for (let productSheet of products) {
    // console.log("productSheet->", JSON.stringify(productSheet));
    if (!productSheet?.Name) continue;
    if (productSheet["Images"]) {
      for (let image of productSheet["Images"].split(", ")) {
        let imagedata = await s3Controller.customUploadFileToS3(image);
        if (imagedata.url) {
          images.push(imagedata);
        }
      }
    }

    // size logic
    if (productSheet["Variant SKU"]) {
      let sizeName;
      let sku;
      if (productSheet["Option1 Name"] == "Size" || sizeFlag) {
        sizeFlag = true;
        sizeName = productSheet["Option1 Value"];
        sku = productSheet["Variant SKU"] + "_" + sizeName;
      } else {
        sizeName = "One Size";
        sku = productSheet["Variant SKU"];
      }
      size_names = size_names + sizeName + ",";
      let size = {
        name: sizeName,
        quantity: productSheet["Variant Inventory Qty"],
        sku: sku,
      };
      sizes.push(size);
    }

    product.name = productSheet?.Name || "Others";
    product.productId = productSheet.Pid?.replace("/n", "");
    product.description = productSheet["Description"];
    product.description = product?.description?.replaceAll("\\n", " ");
    product.description = product?.description?.replaceAll("Â", "");
    product.gender = "UNISEX";
    const brand = await Brand.findOne({ name: "GOURMET GIFTS" });
    product.brand = brand.name;
    product.brandSlug = brand.slug;
    product.productType = brand.brandType;
    product.images = images;
    product.productSku = productSheet["SKU"];
    product.department = "beauty";
    product.category = productSheet["Categories"] || "OTHERS";
    product.tags = productSheet.Tags;
    product.rawPrice = productSheet["Regular price"];
    product.weight = productSheet["Weight (kg)"] * 1000;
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
    // newProduct = true;
    product.madein = "Australia";
    new Product(product).save();

    console.log("PRODUCT->", product);
  }
  return;
};
