/* eslint-disable security/detect-non-literal-fs-filename */
const axios = require("axios");
const fs = require("fs");
const Papa = require("papaparse");

const Product = require("../models/productModel");
const Merchant = require("../models/merchantModel");
const Brand = require("../models/brandModel");
const s3Controller = require("../controllers/s3Controller");
const keys = require("../config/keys");

const { generateGenericTags } = require("../utils/tags");
const { leam } = keys;
const { directoryParentPath } = keys.fileStorage;

exports.calledBySchedular = async () => {
  console.log("Started scheduled job for leam.");

  // step one to create csv of new products
  await createAllProductsCSV();

  // step two to compare it with old products csv
  await compareCSVs();

  // step three create newly received products
  await createNewProducts();

  // step four update new changes in products
  await updateOldProducts();

  // step five update isActive for removed products
  await removeOldProducts();

  // await getBrandsFromCSV();

  // return res.status(200).send("Done");
  return;
};

exports.orderPlacement = async (orderProduct) => {
  try {
    let orderItems = "";
    for (let product of orderProduct.products) {
      orderItems = orderItems + product.sku + ":" + product.quantity + ",";
    }
    orderItems = orderItems.slice(0, -1);

    await axios.get(
      leam.url + `/ApiV3/token/${leam.apiKey}/callType/putOrder/orderData/${orderItems}`
    );
  } catch (error) {
    console.error(error);
  }
};

const getBrandsFromCSV = async () => {
  let lifebrands = [
    "KENZO",
    "ALYX",
    "ROCKSTAR",
    "GANNI",
    "424",
    "THE NORTHFACE",
    "A-COLD-WALL",
    "JAMES PERSE",
    "BARENA",
    "CALVIN KLEIN 205W39NYC",
    "PT 01",
    "DEPARTMENT FIVE",
    "EGGS",
    "SELF PORTRAIT",
    "CLARKS",
    "MACALASTAIR",
    "DKNY",
    "NIKE",
    "PROENZA SCHOULER",
    "ALESSANDRO GHERARDI",
    "PROTO CYCLE",
    "J. BRAND",
    "FOR ALL MANKIND",
    "BAND OF OUTSIDERS",
    "MEMINE",
    "HYDROGEN JEANS",
    "HAUTE",
    "COMMON PROJECTS",
    "INCOTEX RED",
    "NOTIFY",
    "MOTHER",
    "GERMANS",
    "ROBERTO COLLINA",
    "JOHN SMEDLEY",
    "VANGHER",
    "CURRENT ELLIOT",
    "PENCE",
  ];

  let luxbrand = [
    "DSQUARED2",
    "TONELLO",
    "OFF WHITE",
    "MARCELO BURLON",
    "HERON PRESTON",
    "STELLA MCCARTNEY",
    "DOLCE&GABBANA",
    "THOM BROWNE",
    "ELLEME",
    "ZIMMERMANN",
    "813",
    "GOLDEN GOOSE",
    "JIL SANDER",
    "TORY BURCH",
    "MSGM",
    "ALESSANDRA RICH",
    "MARY KATRANTZOU",
    "TOD'S",
    "PLAN C",
    "ORIGINAL VINTAGE",
    "JIMMY CHOO",
    "THE ATTICO",
    "PALM ANGELS",
    "MARNI",
    "CELINE",
    "SALVATORE SANTORO",
    "PARIS TEXAS",
    "ZANELLATO",
    "FAY",
    "JEREMY SCOTT",
    "HERNO",
    "TAGLIATORE",
    "HOGAN",
    "CHURCH'S",
    "PRADA",
    "VERSACE",
    "ALANUI",
    "LANEUS",
    "6397",
    "GREG LAUREN",
    "UNRAVEL",
    "CASABLANCA",
    "SE BY ICHO",
    "ROBERTO CAVALLI",
    "NICHOLAS KIRKWOOD",
    "THE GIGI",
    "ALEXANDRE BIRMAN",
    "LUCHINO",
    "SOPHIE HULME",
    "PACIOTTI",
    "R13",
    "VALEXTRA",
    "BOYY",
    "MISSONI",
    "EMANUEL UNGARO",
    "DESA",
    "GIANVITO ROSSI",
    "CHLOE",
    "SERGIO ROSSI",
    "ARMA",
    "FRANCESCO RUSSO",
    "GIA COUTURE",
  ];

  for (let brand of lifebrands) {
    if (brand === "DOLCE&GABBANA") brand = "DOLCE & GABBANA";
    if (brand === "OFF WHITE") brand = "OFF-WHITE";
    const brandDB = await Brand.findOne({ name: brand });
    if (!brandDB) {
      let brandBody = new Brand({
        name: brand,
        brandType: "LIFESTYLE",
      });
      await brandBody.save();
      console.log(brand);
    }
  }

  for (let brand of luxbrand) {
    if (brand === "DOLCE&GABBANA") brand = "DOLCE & GABBANA";
    if (brand === "OFF WHITE") brand = "OFF-WHITE";
    const brandDB = await Brand.findOne({ name: brand });
    if (!brandDB) {
      let brandBody = new Brand({
        name: brand,
        brandType: "LUXURY",
      });
      await brandBody.save();
      console.log(brand);
    }
  }
};

const createAllProductsCSV = async () => {
  console.time("createAllLeamProductsCSV time taken");

  const response = await axios.get(leam.url + `/ApiV3/token/${leam.apiKey}/callType/allStockGroup`);
  if (response.data && response.data.products) {
    const products = response.data.products;

    // code to write json data to CSV
    const replacer = (key, value) => (value === null ? "" : value);
    const header = Object.keys(products[0]);
    const csv = [
      header.join(";"), // header row first
      ...products.map((row) =>
        header.map((fieldName) => JSON.stringify(row[String(fieldName)], replacer)).join(";")
      ),
    ].join("\r\n");

    fs.writeFileSync(directoryParentPath + "newAllLeamProducts.csv", csv);
  }
  console.timeEnd("createAllLeamProductsCSV time taken");
  return;
};

const compareCSVs = async () => {
  console.time("compareLeamCSVs time taken");

  await generateDeltaFile(
    directoryParentPath + "newAllLeamProducts.csv",
    directoryParentPath + "oldAllLeamProducts.csv",
    directoryParentPath + "updateLeamStock.csv"
  );

  await generateDeltaFile(
    directoryParentPath + "oldAllLeamProducts.csv",
    directoryParentPath + "newAllLeamProducts.csv",
    directoryParentPath + "toBeRemovedLeam.csv",
    true
  );

  console.timeEnd("compareLeamCSVs time taken");

  fs.unlinkSync(directoryParentPath + "oldAllLeamProducts.csv");
  fs.renameSync(
    directoryParentPath + "newAllLeamProducts.csv",
    directoryParentPath + "oldAllLeamProducts.csv"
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
              fs.writeFileSync(directoryParentPath + "toBeCreatedLeam.csv", changedLine);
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

const createNewProducts = async () => {
  console.time("createNewLeamProducts time taken");

  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(fs.createReadStream(directoryParentPath + "toBeCreatedLeam.csv"), {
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
          console.timeEnd("createNewLeamProducts time taken");
          resolve("DONE");
        });
      },
    });
  });
};

const createProducts = async (products) => {
  const merchant = await Merchant.findOne({ _id: "60c73c2aa8ec9f025a586cc5" }).select(
    "_id name returnPolicy"
  );
  for (let product of products) {
    if (!product.pic1 && !product.pic2 && !product.pic3 && !product.pic4 && !product.pic5) continue;
    if (!product.subcategory || !product.category) continue;
    if (!product.default_price || Number(product.default_price) === 0) continue;
    if (product.brand.match(/adidas|nike|timberland|champion/gi)) continue;

    product.available_size = JSON.parse(product.available_size);
    product.productId = product.product_id;
    product.productSku = product.style_code;
    product.gtin = product.style_code;
    product.articleAttributes = { composition: product.composition };

    let uniqueCode =
      merchant.name.slice(0, 4).toUpperCase() +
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

    product.merchant = merchant;
    product.returnPolicy = merchant.returnPolicy;

    if (product.brand === "DOLCE&GABBANA") product.brand = "DOLCE & GABBANA";
    if (product.brand === "OFF WHITE") product.brand = "OFF-WHITE";
    const brand = await Brand.findOne({ name: product.brand });
    if (brand) {
      product.brandSlug = brand.slug;
      product.productType = brand.brandType;
    } else {
      product.isDraft = true;
      product.productType = "LUXURY";
    }

    let tops = [
      "HRAVY JACKETS",
      "BODYSUITS",
      "VESTS",
      "TRACKSUIT",
      "RAINCOAT",
      "SWIMSUITS",
      "OUTERWEAR",
      "COATS",
      "TOPWEAR",
      "SHIRTs",
      "SWEATSHIRTS",
      "JACKET",
      "KNITWEAR",
      "POLO",
      "T-SHIRTS",
      "SHIRTS",
      "DRESSES",
    ];

    let bottoms = ["SOCKS AND TIGHTS", "SHORTS", "SKIRT", "TROUSERS", "BERMUDA", "JEANS"];

    let accessories = [
      "KEY HOLDERS",
      "FOULARDS",
      "BRACELETS",
      "NECKLACES",
      "HATS",
      "ACCESSORIES",
      "EARRINGS",
      "BELTS",
      "WALLETS",
    ];

    let footwear = [
      "SLIPPERS",
      "LACE-UP SHOES",
      "ESPADRILLES",
      "PUMPS",
      "BALLERINA FLATS",
      "LOAFERS",
      "SNEAKERS",
      "BOOTS",
      "SANDALS",
    ];

    let bags = ["CLUTCHES", "BAGS", "HANDBAGS", "SHOULDER BAGS", "CROSSBODY BAGS"];

    if (bottoms.includes(product.category)) product.department = "bottoms";
    else if (tops.includes(product.category)) product.department = "tops";
    else if (footwear.includes(product.category)) product.department = "footwear";
    else if (bags.includes(product.category)) product.department = "bags";
    else if (accessories.includes(product.category)) product.department = "accessories";
    else {
      product.department = "Not defined";
      product.isDraft = true;
    }

    //price related changes
    product.rawPrice = Number(product.price);
    product.mrp = Math.ceil(product.default_price * 1.6);

    // populating images
    let images = [];
    if (product.pic1) {
      images.push(leam.url + "/ApiV3/img/" + product.pic1);
    }
    if (product.pic2) {
      images.push(leam.url + "/ApiV3/img/" + product.pic2);
    }
    if (product.pic3) {
      images.push(leam.url + "/ApiV3/img/" + product.pic3);
    }
    if (product.pic4) {
      images.push(leam.url + "/ApiV3/img/" + product.pic4);
    }
    if (product.pic5) {
      images.push(leam.url + "/ApiV3/img/" + product.pic5);
    }
    let imagesDB = [];
    for (let image of images) {
      let imagedata = await s3Controller.customUploadFileToS3(image);
      if (imagedata.url) {
        imagesDB.push(imagedata);
      }
    }
    product.images = imagesDB;

    // populating size from size_names
    let sizes = [];
    let size_names = "";
    for (let sizeName of product.available_size) {
      if (sizeName.size == "QT") sizeName.size = "one size";
      size_names = size_names + sizeName.size + ",";
      let size = {
        name: sizeName.size,
        quantity: sizeName.qty,
        sku: sizeName.stock_id,
      };
      sizes.push(size);
    }
    product.size_names = size_names.slice(0, -1);
    product.sizes = sizes;

    await generateGenericTags(product);

    product.slug = product.name
      .replace(/[^a-z0-9]+/gi, "-")
      .replace(/^-*|-*$/g, "")
      .toLowerCase();

    new Product(product).save();
  }
  return;
};

const updateOldProducts = async () => {
  console.time("updateOldLeamProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(fs.createReadStream(directoryParentPath + "updateLeamStock.csv"), {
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
          console.timeEnd("updateOldLeamProducts time taken");
          resolve("DONE");
        });
      },
    });
  });
};

const updateProducts = async (products) => {
  for (let product of products) {
    const productDB = await Product.findOne({ productId: product.product_id });
    if (!productDB) continue;

    product.available_size = JSON.parse(product.available_size);

    if (!product.default_price || Number(product.default_price) === 0) {
      productDB.rawPrice = 0;
      productDB.isDraft = true;
      productDB.isDraftReason = "RAW_PRICE_REMOVED";
    } else if (product.default_price && Number(product.default_price) !== productDB.rawPrice) {
      productDB.rawPrice = Number(product.default_price);
      productDB.isDraft = true;
      productDB.isDraftReason = "RAW_PRICE_CHANGED";
    }

    let sizes = [];
    let size_names = "";
    let totalStock = 0;
    for (let sizeName of product.available_size) {
      totalStock = totalStock + sizeName.qty;
      if (sizeName.size == "QT") sizeName.size = "one size";
      size_names = size_names + sizeName.size + ",";
      let size = {
        name: sizeName.size,
        quantity: sizeName.qty,
        sku: sizeName.stock_id,
      };
      sizes.push(size);
    }
    if (totalStock === 0) {
      productDB.isActive = false;
    } else {
      productDB.isActive = true;
    }
    productDB.size_names = size_names.slice(0, -1);
    product.sizes = sizes;
    productDB.save();
  }
  return;
};

const removeOldProducts = async () => {
  console.time("removeOldLeamProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(fs.createReadStream(directoryParentPath + "toBeRemovedLeam.csv"), {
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
          promises.push(removeProducts(temparray));
        }

        Promise.all(promises).then(() => {
          console.timeEnd("removeOldLeamProducts time taken");
          resolve("DONE");
        });
      },
    });
  });
};
const removeProducts = async (products) => {
  for (let product of products) {
    const productDB = await Product.findOne({ productId: product.product_id });
    if (!productDB) continue;
    productDB.isActive = false;
    productDB.save();
  }
  return;
};

const changeRawPrice = async () => {
  let count = 0;
  const response = await axios.get(leam.url + `/ApiV3/token/${leam.apiKey}/callType/allStockGroup`);
  if (response.data && response.data.products) {
    for (let product of response.data.products) {
      let productDB = await Product.findOne({
        merchant: "60c73c2aa8ec9f025a586cc5",
        productId: product.product_id,
      });

      if (productDB) {
        productDB.rawPrice = product.price;
        await productDB.save();
        count++;
      }
    }
    console.log(count);
  }
};
