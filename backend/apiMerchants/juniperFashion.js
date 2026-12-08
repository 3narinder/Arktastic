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
    Papa.parse(fs.createReadStream("/home/prince/Downloads/Juniper/Juniper_sheet_new_2.csv"), {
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
          //   console.timeEnd("createNewProducts time taken");
          resolve("DONE");
        });
      },
    });
  });
};

const createProducts = async (products) => {
  // let handle = "2046MIVORY";
  // let handle = "2480BLACK";
  let handle = "2613BLACK";
  // let handle = "2562OFFWHITE";

  let product = {};
  let images = [];
  let sizes = [];
  let size_names = "";
  let newProduct = false;
  const merchant = await Merchant.findOne({ _id: "60dd827a83c12d09a52944c3" }).select(
    "_id name returnPolicy"
  );
  const brand = await Brand.findOne({ name: "JUNIPER" });
  for (let productSheet of products) {
    // console.log(JSON.stringify(product));
    // let toBeIgnored = [
    //   "striped-poncho",
    //   "thallula-dress",
    //   "silver-lulu-long-pleated-skirt",
    //   "gift-card",
    // ];
    // if (toBeIgnored.includes(productSheet.Handle)) continue;

    if (handle != productSheet.Style) {
      // break;
      handle = productSheet.Style;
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

    if (productSheet["SKU"]) {
      // size logic
      let sizeName = productSheet["SIZE"];
      if (sizeName == "FREESIZE") {
        sizeName = "One Size";
      }
      size_names = size_names + sizeName + ",";
      let size = {
        name: sizeName,
        quantity: 5,
        sku: productSheet["SKU"],
      };
      sizes.push(size);
    }
    if (newProduct) {
      continue;
    }

    let imageKeys = [
      "Main Image",
      "Style Shot/ with prop",
      "Style Image",
      "Back Image",
      "Left Image",
      "Right Image",
      "Zoom Image",
      "Zoom Image1",
      "Zoom Image2",
      "Zoom Image3",
      "Zoom Image4",
      "Image Link 1",
      "Image Link 2",
      "Image Link 3",
      "Image Link 4",
      "Image Link 5",
      "Image Link 6",
      "Image Link 7",
      "Image Link 8",
    ];

    for (let key of imageKeys) {
      if (productSheet[String(key)]) {
        let url = productSheet[String(key)].replace(/.$/, "1");
        let imagedata = await s3Controller.customUploadFileToS3(url);
        if (imagedata.url) {
          images.push(imagedata);
        }
      }
    }

    product.gender = "WOMEN";
    product.madein = "India";
    // product.department = "tops";
    // product.department = "bottoms";
    product.department = "ethnic-wear";

    product.category = productSheet.Category;
    product.name = productSheet.name;
    product.description = productSheet.description;
    product.rawPrice = productSheet.SP;
    product.season = productSheet["Season"];
    product.color = productSheet["Color"];
    product.weight = Number(productSheet.weight) * 1000;
    product.productSku = productSheet.Style;

    product.brand = brand.name;
    product.brandSlug = brand.slug;
    product.productType = brand.brandType;

    let attributes = {};
    let attributeKeys = [
      "Color Family",
      "Fabric Family",
      "Fabric",
      "Print",
      "Print & Pattern Type",
      "Lining material",
      "Hemline",
      "Sleeve Length (Inches)",
      "Sleeve",
      "Sleeve Styling",
      "Slit Detail",
      "Length type",
      "Length (Inches)",
      "Neck",
      "Shape",
      "Ornamentation",
      "Surface styling",
      "Closure",
      "Material Transparency",
      "Attribute Occasion",
      "Wash care",
      // "weight",
      "Occasion",
      "Fit/Silhoutte",
      "Pattern",
      "Print/Pattern",
      "Length",
      "Wash Care",
      "Surface Styling",
      "Pocket Detail",
      "Material Transparency",
      "Top Fabric",
      "Top Type",
      "Top Hemline",
      "Top Length",
      "Top Pattern",
      "Top Print & Pattern Type",
      "Top Shape",
      "Sleeves",
      "Bottom Fabric",
      "Bottom type",
      "Bottom length",
      "Bottom pattern",
      "Ornamentation",
      "Dupatta Length",
      "Dupatta pattern",
      "Top closure",
      "Bottom closure",
      "Usage",
    ];

    for (let key of attributeKeys) {
      if (productSheet[String(key)] && productSheet[String(key)] != "NA") {
        attributes[String(key)] = productSheet[String(key)];
      }
    }
    product.articleAttributes = attributes;

    let uniqueCode =
      "JUNIPER".slice(0, 4).toUpperCase() +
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
    product.merchant = merchant;
    product.returnPolicy = merchant.returnPolicy;
    newProduct = true;
  }

  product.images = images;
  product.size_names = size_names.slice(0, -1);
  product.sizes = sizes;
  new Product(product).save();
  return;
};
