/* eslint-disable security/detect-non-literal-fs-filename */
const axios = require("axios");
const fs = require("fs");
const Papa = require("papaparse");

const Product = require("../models/productModel");
const Brand = require("../models/brandModel");
const Merchant = require("../models/merchantModel");
const s3Controller = require("../controllers/s3Controller");

// importing keys
const keys = require("../config/keys");
const { directoryParentPath } = keys.fileStorage;
const { generateGenericTags } = require("../utils/tags");

exports.calledBySchedular = async () => {
  console.log("Started scheduled job for Wanan.");

  // step one to create csv of new products
  await createAllProductsCSV();

  // step two to compare it with old products csv
  await compareCSVs();

  // step three create newly received products
  await createNewProducts();

  // step four update new changes in products
  await updateOldProducts();

  // return res.status(200).send("Done");
  return;
};

const createAllProductsCSV = async () => {
  console.time("createAllWananProductsCSV time taken");
  const products = [];
  const response = await axios.get("https://wanstock.com/collections/feed-ftt");
  let b = response.data.products_feed.products;
  products.push(...b);

  for (let i = 2; i <= response.data.products_feed.total_pages; i++) {
    const response = await axios.get("https://wanstock.com/collections/feed-ftt?page=" + i);

    let b = response.data.products_feed.products;
    products.push(...b);
  }

  // code to write json data to CSV
  const replacer = (key, value) => (value === null ? "" : value); // specify how you want to handle null values here
  const header = Object.keys(products[0]);
  const csv = [
    header.join(";"), // header row first
    ...products.map((row) =>
      header.map((fieldName) => JSON.stringify(row[String(fieldName)], replacer)).join(";")
    ),
  ].join("\r\n");

  fs.writeFileSync(directoryParentPath + "newAllWananProducts.csv", csv);

  console.timeEnd("createAllWananProductsCSV time taken");
  return;
};

const compareCSVs = async () => {
  console.time("compareWananCSVs time taken");

  await generateDeltaFile(
    directoryParentPath + "newAllWananProducts.csv",
    directoryParentPath + "oldAllWananProducts.csv",
    directoryParentPath + "updateWananStock.csv"
  );

  await generateDeltaFile(
    directoryParentPath + "oldAllWananProducts.csv",
    directoryParentPath + "newAllWananProducts.csv",
    directoryParentPath + "toBeRemovedWanan.csv",
    true
  );

  console.timeEnd("compareWananCSVs time taken");

  fs.unlinkSync(directoryParentPath + "oldAllWananProducts.csv");
  fs.renameSync(
    directoryParentPath + "newAllWananProducts.csv",
    directoryParentPath + "oldAllWananProducts.csv"
  );

  return;
};

const generateDeltaFile = (
  pathToBaseFile,
  pathToFileForComparison,
  pathForOutputFileName,
  isReverse = false
) => {
  let baseFileContent = "",
    secondaryFileContent = "",
    changedLine = "";
  return new Promise((resolve, reject) => {
    const baseFileReadstream = fs.createReadStream(pathToBaseFile);
    baseFileReadstream
      .on("data", (chunk) => {
        baseFileContent = baseFileContent + chunk;
      })
      .on("error", (err) => reject(err))
      .on("end", () => {
        const secondaryFileReadstream = fs.createReadStream(pathToFileForComparison);
        secondaryFileReadstream
          .on("data", (data) => {
            secondaryFileContent = secondaryFileContent + data;
          })
          .on("error", (err) => reject(err))
          .on("end", () => {
            const internLines = baseFileContent.toString().split("\n");
            const externLines = secondaryFileContent.toString().split("\n");
            externLines.shift();

            const externLookup = {};
            externLines.forEach((eLine) => (externLookup[eLine.toString().split(";")[0]] = true));
            const toBeCreated = {};

            internLines.forEach((iLine, index) => {
              if (!externLookup[iLine.toString().split(";")[0]]) {
                if (index !== 0) toBeCreated[String(iLine)] = true;
                changedLine = changedLine + iLine + "\n";
              }
            });

            if (!isReverse) {
              fs.writeFileSync(directoryParentPath + "toBeCreatedWanan.csv", changedLine);
              changedLine = "";

              const externLookup = {};
              externLines.forEach((eLine) => (externLookup[String(eLine)] = true));

              internLines.forEach((iLine) => {
                if (!externLookup[String(iLine)] && !toBeCreated[String(iLine)]) {
                  changedLine = changedLine + iLine + "\n";
                }
              });
            }
            fs.writeFileSync(pathForOutputFileName, changedLine);
            resolve("DONE");
          });
      });
  });
};

const generateDeltaFileCustom = () => {
  let baseFileContent = "",
    changedLine = "";
  return new Promise((resolve, reject) => {
    const baseFileReadstream = fs.createReadStream(directoryParentPath + "newAllWananProducts.csv");
    baseFileReadstream
      .on("data", (chunk) => {
        baseFileContent = baseFileContent + chunk;
      })
      .on("error", (err) => reject(err))
      .on("end", () => {
        const internLines = baseFileContent.toString().split("\n");
        changedLine = changedLine + internLines[0] + "\n";
        internLines.shift();

        const brandNames = fs.readFileSync("constants/wwtechBrands.json");
        const jsonBrands = JSON.parse(brandNames);

        const externLookup = {};
        jsonBrands.productIds.forEach((eLine) => (externLookup[String('"' + eLine + '"')] = true));

        internLines.forEach((iLine) => {
          if (externLookup[String(iLine.toString().split(";")[0])]) {
            changedLine = changedLine + iLine + "\n";
          }
        });

        fs.writeFileSync(directoryParentPath + "customOldProductsWanan.csv", changedLine);
        resolve("DONE");
      });
  });
};

const generateBrandName = async () => {
  console.time("createNewProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(fs.createReadStream(directoryParentPath + "newAllWananProducts.csv"), {
      delimiter: ";",
      header: true,
      complete: function (results) {
        const products = results.data;
        let brands = new Set();
        for (let product of products) {
          brands.add(product.department);
        }
        console.log(brands);
        console.timeEnd("createNewProducts time taken");
        resolve("DONE");
      },
    });
  });
};

const createNewProducts = async () => {
  console.time("createNewWananProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(fs.createReadStream(directoryParentPath + "toBeCreatedWanan.csv"), {
      delimiter: ";",
      header: true,
      complete: function (results) {
        const products = results.data;
        const promises = [];

        let a,
          j,
          temparray,
          chunk = 20;

        for (a = 0, j = products.length; a < j; a += chunk) {
          temparray = products.slice(a, a + chunk);
          promises.push(createProducts(temparray));
        }

        Promise.all(promises).then(() => {
          console.timeEnd("createNewWananProducts time taken");
          resolve("DONE");
        });
      },
    });
  });
};

const createProducts = async (products) => {
  const merchant = await Merchant.findOne({ _id: "6058e8c7e62908313810aa35" }).select(
    "_id name returnPolicy"
  );
  for (let product of products) {
    if (product.brand.match(/adidas|nike|timberland|champion/gi)) continue;
    product.variants = JSON.parse(product.variants);
    product.images = JSON.parse(product.images);
    product.description = product.description.replaceAll("\\n", " ");

    if (product.variants.length === 0) continue;
    product.isDraft = false;
    let uniqueCode =
      merchant.name.slice(0, 4).toUpperCase() +
      "-" +
      product.department.slice(0, 4).toUpperCase() +
      "-" +
      product.brand.slice(0, 4).toUpperCase() +
      "-" +
      product.item_name.match(/\b\w/g).join("").toUpperCase() +
      product.item_name.match(/\w\b/g).join("").toUpperCase();

    const primaryAlreadyAvailable = await Product.findOne({
      uniqueCode,
    }).select("id");

    if (primaryAlreadyAvailable) {
      product.primaryColor = false;
    } else {
      product.primaryColor = true;
    }
    product.color = product.colors;

    const brand = await Brand.findOne({ name: product.brand });
    if (brand) {
      product.brandSlug = brand.slug;
      product.productType = brand.brandType;
    } else {
      product.isDraft = true;
      product.productType = "LUXURY";
    }

    product.productSku = product.article_code;
    product.productId = product.product_id;
    product.gtin = product.product_id;
    product.category = product.department;
    product.uniqueCode = uniqueCode;
    product.merchant = merchant;
    product.returnPolicy = merchant.returnPolicy;
    if (product.gender === "Men") {
      product.gender = "MEN";
    } else if (product.gender === "Women") {
      product.gender = "WOMEN";
    }
    product.name = product.item_name;
    product.madein = product.made_in;
    product.articleAttributes = { composition: product.material };

    let images = [];
    for (let image of product.images) {
      let imagedata = await s3Controller.customUploadFileToS3(image);
      if (imagedata.url) {
        images.push(imagedata);
      }
    }
    product.images = images;

    let footwear = [
      "Ankle Boots",
      "Shoes (others)",
      "Sandals",
      "Sneakers",
      "Ballet Flats",
      "Flip Flops",
      "Loafers",
      "Slippers",
      "Boots",
      "Espadrillas",
      "Derby shoes",
      "Slip On",
      "Pumps",
    ];
    let tops = ["Sweaters"];
    let bottoms = ["Tights"];
    let healthbeauty = ["Beauty Case"];
    // let bags = ["Borse", "Zaini", "Marsupi", "Portafogli", "Valigie", "Trolley"];
    let bags = ["Bags", "Backpacks", "Suitcases", "Cross Body Bags", "Trolley"];
    let accessories = [
      "Bumbags",
      "Hats",
      "Belts",
      "Wallets",
      "Document Holders",
      "Ties",
      "Scarves",
      "Accessories (others)",
      "Bracelets",
      "Pendants",
      "Gift ideas",
      "Sunglasses",
      "Necklaces",
      "Keychain",
      "Earrings",
      "Foulards",
      "Gloves",
      "iPhone Covers",
      "Smartphone holders",
      "Papillon",
      "Rings",
      "Brooches",
      "Hair accessories",
      "iPad holders",
      "Braces",
      "Pocket Squares",
      "Cufflinks and tie clips",
      "Beach towels",
    ];

    if (healthbeauty.includes(product.department)) product.department = "health-and-beauty";
    else if (bottoms.includes(product.department)) product.department = "bottoms";
    else if (tops.includes(product.department)) product.department = "tops";
    else if (footwear.includes(product.department)) product.department = "footwear";
    else if (bags.includes(product.department)) product.department = "bags";
    else if (accessories.includes(product.department)) product.department = "accessories";
    else {
      product.department = "Not defined";
      product.isDraft = true;
    }

    // populating size from size_names
    let sizes = [];
    let size_names = "";
    for (let sizeName of product.variants) {
      product.rawPrice = Number(sizeName.retail_price);
      product.price = Math.ceil(product.rawPrice * 1.6);
      product.mrp = product.price;
      product.originalPrice = product.price;
      if (sizeName.size !== "One Size IT") sizeName.size = sizeName.size.split(" ")[0];
      else if (sizeName.size === "One Size IT") sizeName.size = "One Size";
      size_names = size_names + sizeName.size + ",";
      let size = {
        name: sizeName.size,
        quantity: sizeName.inventory,
        sku: sizeName.sku,
      };
      sizes.push(size);
    }
    product.size_names = size_names.slice(0, -1);
    product.sizes = sizes;

    await generateGenericTags(product);

    if (product.isDraft) {
      product.isDraftReason = "NEWLY_CREATED";
    } else {
      product.isDraftReason = null;
    }

    product.slug = product.name
      .replace(/[^a-z0-9]+/gi, "-")
      .replace(/^-*|-*$/g, "")
      .toLowerCase();

    new Product(product).save();
  }
  return;
};

const updateOldProducts = async () => {
  console.time("updateOldWananProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(fs.createReadStream(directoryParentPath + "updateWananStock.csv"), {
      delimiter: ";",
      header: true,
      complete: function (results) {
        const products = results.data;
        const promises = [];

        let a,
          j,
          temparray,
          chunk = 10;

        for (a = 0, j = products.length; a < j; a += chunk) {
          temparray = products.slice(a, a + chunk);
          promises.push(updateProducts(temparray));
        }

        Promise.all(promises).then(() => {
          console.timeEnd("updateOldWananProducts time taken");
          resolve("DONE");
        });
      },
    });
  });
};

const updateProducts = async (products) => {
  for (let product of products) {
    product.variants = JSON.parse(product.variants);

    const productDB = await Product.findOne({ productId: product.product_id });
    if (!productDB) continue;

    if (product.variants.length === 0) {
      productDB.isActive = false;
      productDB.size_names = "One Size";
      productDB.sizes = [];
      productDB.save();
      continue;
    }

    // populating size from size_names
    let sizes = [];
    let size_names = "";
    for (let sizeName of product.variants) {
      if (!sizeName.retail_price) {
        productDB.rawPrice = sizeName.retail_price;
        productDB.isDraft = true;
        productDB.isDraftReason = "RAW_PRICE_REMOVED";
      } else if (sizeName.retail_price && Number(sizeName.retail_price) !== productDB.rawPrice) {
        productDB.rawPrice = sizeName.retail_price;
        productDB.isDraft = true;
        productDB.isDraftReason = "RAW_PRICE_CHANGED";
      }

      if (sizeName.size !== "One Size IT") sizeName.size = sizeName.size.split(" ")[0];
      else if (sizeName.size === "One Size IT") sizeName.size = "One Size";
      size_names = size_names + sizeName.size + ",";
      let size = {
        name: sizeName.size,
        quantity: sizeName.inventory,
        sku: sizeName.sku,
      };
      sizes.push(size);
    }
    productDB.size_names = size_names.slice(0, -1);
    productDB.sizes = sizes;
    productDB.isActive = true;
    productDB.save();
  }
  return;
};

const deleteProducts = async () => {
  const products = await Product.find({
    merchant: "6064a3e940390d0b8363b11f",
  });

  for (let product of products) {
    // const product = await Product.findOne({
    //   _id: "606a09614b1967d852562053",
    // });

    //delete pics
    for (let image of product.images) {
      await s3Controller.customRemove(image.public_id);
    }

    //delete product additional

    await Product.deleteOne({ _id: product._id });
  }
  return;
};

const createNewProductsFromCSV = async () => {
  console.time("createNewProducts time taken");
  // Parse local CSV file
  const products = await Product.find({ merchant: "6058e8c7e62908313810aa35" });
  const promises = [];

  let a,
    j,
    temparray,
    chunk = 20;

  for (a = 0, j = products.length; a < j; a += chunk) {
    temparray = products.slice(a, a + chunk);
    promises.push(approveProducts(temparray));
  }

  Promise.all(promises).then(() => {
    console.timeEnd("createNewProducts time taken");
    return "Done";
  });
};

const getBrandsFromCSV = async (products) => {
  let brands = new Set();
  for (let productSheet of products) {
    brands.add(productSheet.Vendor);
  }
  for (let brand of brands) {
    if (brand === "Off White") brand = "Off-White";
    const brandDB = await Brand.findOne({ name: brand });
    if (!brandDB) {
      console.log(brand);
    }
  }
};

const approveProducts = async (products) => {
  for (let product of products) {
    if (product.rawPrice > 0 && product.images && product.images.length > 0) {
      product.price = Math.ceil(product.rawPrice * 1.56);
      product.mrp = product.price;
      product.isDraft = false;
    }
    await product.save();
  }
};

const createProductsFromCSV = async (products) => {
  // let handle = "trench-stampa-messaggio-mm6-maison-margiela";
  let handle = "cappellino-da-baseball-con-motivo-gucci-uomo";
  let product = {};
  let images = [];
  let sizes = [];
  let size_names = "";
  let newProduct = false;
  for (let productSheet of products) {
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

    // if (productSheet["Image Src"]) {
    //   images.push(productSheet["Image Src"]);
    // }

    // size logic
    if (productSheet["Variant SKU"]) {
      let sizeName = productSheet["Option1 Value"];
      // if (sizeName == "OS") {
      //   sizeName = "One Size";
      // }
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
    product.gender = "MEN";
    if (productSheet.Vendor === "Off White") productSheet.Vendor = "Off-White";
    const brand = await Brand.findOne({ name: productSheet.Vendor });
    product.brand = productSheet.Vendor;
    product.brandSlug = brand.slug;
    product.productType = brand.brandType;
    product.department = "tops";
    if (!productSheet.Type) productSheet.Type = "T Shirt";
    product.category = productSheet.Type;
    product.rawPrice = productSheet["Variant Price"];
    product.weight = productSheet["Variant Grams"];

    let uniqueCode =
      "WANAN LUXURY".slice(0, 4).toUpperCase() +
      "-" +
      product.department.slice(0, 4).toUpperCase() +
      "-" +
      product.brand.slice(0, 4).toUpperCase() +
      "-" +
      product.name.match(/\b\w/g).join("").toUpperCase() +
      product.name.match(/\w\b/g).join("").toUpperCase();

    const primaryAlreadyAvailable = await Product.findOne({
      uniqueCode,
    }).select("id");

    if (primaryAlreadyAvailable) {
      product.primaryColor = false;
    } else {
      product.primaryColor = true;
    }

    product.uniqueCode = uniqueCode;
    product.merchant = "6058e8c7e62908313810aa35";
    newProduct = true;
    // product.madein = "Turkey";
    // product.articleAttributes = { composition: product.material };
  }
  return;
};
