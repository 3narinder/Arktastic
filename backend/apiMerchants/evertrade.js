/* eslint-disable security/detect-non-literal-fs-filename */
const fs = require("fs");
const Papa = require("papaparse");
const Client = require("ftp");
const xml2js = require("xml2js");

const Product = require("../models/productModel");
const OrderProduct = require("../models/orderProductModel");
const Merchant = require("../models/merchantModel");
const Logger = require("../models/loggerModel");
const s3Controller = require("../controllers/s3Controller");
const { productUpdateToGoogleShop } = require("../utils/googleShopUtil");

// importing keys
const keys = require("../config/keys");
const { directoryParentPath } = keys.fileStorage;
const { evertrade, dataSpecific } = keys;

exports.calledBySchedular = async () => {
  console.log("Started scheduled job for EverTrade.");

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

  // return res.json({ msg: "Done" });
  return;
};

exports.orderPlacement = async (orderProductId) => {
  try {
    let items = [];

    const orderProduct = await OrderProduct.findOne({
      _id: orderProductId,
    }).populate("products.product", ["productId"]);

    for (let product of orderProduct.products) {
      let item = {
        Model: product.product.productId,
        Qty: product.quantity,
      };
      items.push(item);
    }

    let a = Papa.unparse(JSON.stringify(items), {
      delimiter: ";",
      header: true,
      skipEmptyLines: false,
    });

    let fileName = "arktastic_order_" + orderProductId + ".csv";

    fs.writeFileSync(directoryParentPath + fileName, a);

    // upload this csv to ftp server
    // await uploadFileToFTPServer(fileName);
  } catch (error) {
    console.error(error);
  }
};

const uploadFileToFTPServer = async (fileName) => {
  return new Promise((resolve) => {
    const c = new Client();
    c.on("ready", function () {
      fs.readFile(directoryParentPath + fileName, function (err, data) {
        c.put(data, fileName, function (err) {
          if (err) throw err;
          c.end();
          resolve("Done");
        });
      });
    });
    c.connect({
      host: evertrade.host,
      port: 21,
      user: evertrade.orderUsername,
      password: evertrade.orderPassword,
    });
  });
};

const downloadXML = async () => {
  return new Promise((resolve) => {
    const c = new Client();
    c.on("ready", function () {
      c.get(evertrade.fileName, function (err, stream) {
        if (err) throw err;
        stream.once("close", function () {
          c.end();
          resolve("Done");
        });
        stream.pipe(fs.createWriteStream(directoryParentPath + evertrade.fileName));
      });
    });
    c.connect({
      host: evertrade.host,
      port: 21,
      user: evertrade.catalogUsername,
      password: evertrade.catalogPassword,
    });
  });
};

const parseToJson = async () => {
  const parser = new xml2js.Parser();
  return new Promise((resolve) => {
    fs.readFile(directoryParentPath + evertrade.fileName, function (err, data) {
      // fs.readFile("/Users/princemehmi/Documents/evertrade/database_v1.2.xml", function (err, data) {
      parser.parseString(data, function (err, result) {
        resolve(result);
      });
    });
  });
};

const createAllProductsCSV = async () => {
  console.time("createAllEverTradeProductsCSV time taken");
  try {
    await downloadXML();
    let products = await parseToJson();

    let a = Papa.unparse(JSON.stringify(products.produits.product), {
      delimiter: ";",
      header: true,
      skipEmptyLines: false,
    });

    fs.writeFileSync(directoryParentPath + "newAllEverTradeProducts.csv", a);
    console.timeEnd("createAllEverTradeProductsCSV time taken");
  } catch (error) {
    console.log(JSON.stringify(error));
  }
};

const compareCSVs = async () => {
  console.time("compareEverTradeCSVs time taken");

  await generateDeltaFile(
    directoryParentPath + "newAllEverTradeProducts.csv",
    directoryParentPath + "oldAllEverTradeProducts.csv",
    directoryParentPath + "updateEverTradeStock.csv"
  );

  await generateDeltaFile(
    directoryParentPath + "oldAllEverTradeProducts.csv",
    directoryParentPath + "newAllEverTradeProducts.csv",
    directoryParentPath + "toBeRemovedEverTrade.csv",
    true
  );

  console.timeEnd("compareEverTradeCSVs time taken");

  fs.unlinkSync(directoryParentPath + "oldAllEverTradeProducts.csv");
  fs.renameSync(
    directoryParentPath + "newAllEverTradeProducts.csv",
    directoryParentPath + "oldAllEverTradeProducts.csv"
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
            externLines.forEach((eLine) => (externLookup[eLine.toString().split(";")[2]] = true));
            const toBeCreated = {};

            internLines.forEach((iLine, index) => {
              if (!externLookup[iLine.toString().split(";")[2]]) {
                if (index !== 0) toBeCreated[String(iLine)] = true;
                changedLine = changedLine + iLine + "\n";
              }
            });

            if (!isReverse) {
              fs.writeFileSync(directoryParentPath + "toBeCreatedEverTrade.csv", changedLine);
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
  console.time("createNewEverTradeProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(fs.createReadStream(directoryParentPath + "toBeCreatedEverTrade.csv"), {
      delimiter: ";",
      header: true,
      complete: function (results) {
        const products = results.data;
        const promises = [];

        promises.push(createProducts(products));
        // LOGGER
        new Logger({
          actionType: "everTradeNewProductCreate",
          onModel: "Product",
          message: `created ${products.length} new products`,
        }).save();

        Promise.all(promises).then(() => {
          console.timeEnd("createNewEverTradeProducts time taken");
          resolve("DONE");
        });
      },
    });
  });
};

const createProducts = async (products) => {
  const merchant = await Merchant.findOne({ _id: dataSpecific.evertradeMerchantId }).select(
    "_id name returnPolicy"
  );

  for (let product of products) {
    try {
      if (product.quantity === 0) continue;
      if (product.availability != "IN STOCK") continue;
      if (product.online != "YES") continue;

      const existingProduct = await Product.findOne({
        merchant: dataSpecific.evertradeMerchantId,
        productId: product.model,
      }).select("id");
      if (existingProduct) continue;

      product.brandSlug = product.brand
        .replace(/[^a-z0-9]+/gi, "-")
        .replace(/^-*|-*$/g, "")
        .toLowerCase();

      product.department = "accessories";
      product.name =
        product.brand + " " + product.code + " " + product.model + " " + product.barcode;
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
      product.rawPrice = product.unit_price;
      product.mrp = product.public_price;
      product.productSku = product.code;
      product.productId = product.model;
      product.gtin = product.barcode;
      product.uniqueCode = uniqueCode;

      product.merchant = merchant;
      product.returnPolicy = merchant.returnPolicy;

      product.productType = "LIFESTYLE";
      product.category = "sunglasses";

      let women = ["Women", "Female", "Woman"];
      let unisex = ["Unisex", "Kids"];
      if (women.includes(product.target)) product.gender = "WOMEN";
      else if (unisex.includes(product.target)) product.gender = "UNISEX";
      else product.gender = "MEN";

      let specsFields = {};
      specsFields["frameMaterial"] = product.material;
      specsFields["bridgeWidth"] = product.bridge_size;
      specsFields["templeLength"] = product.temple_size;
      specsFields["UVProtection"] = product.uv_protection > 0 ? "yes" : "no";
      product.specsFields = specsFields;

      product.images = await downloadAndUploadFTPImage(product.image_names.split(","));

      // populating size from size_names
      let sizes = [];
      let size = {
        name: product.size ? product.size : "one size",
        quantity: product.quantity,
        sku: product.code,
      };
      sizes.push(size);
      product.size_names = product.size ? product.size : "one size";
      product.sizes = sizes;
      product.price = 0;
      product.discount = 0;

      product.slug = product.name
        .replace(/[^a-z0-9]+/gi, "-")
        .replace(/^-*|-*$/g, "")
        .toLowerCase();

      new Product(product).save();
      // break;
    } catch (error) {
      console.error(error);
    }
  }
  return;
};

const downloadAndUploadFTPImage = async (imagesName) => {
  return new Promise((resolve, reject) => {
    try {
      const c = new Client();
      c.on("ready", function () {
        let images = [];
        for (const [i, imageName] of imagesName.entries()) {
          try {
            c.get(imageName, function (err, stream) {
              if (err) resolve(images);
              else {
                stream.once("close", function () {
                  if (url) {
                    images.push({
                      public_id,
                      url,
                    });
                  }
                  c.end();
                  if (i === imagesName.length - 1) resolve(images);
                });
                const { writeStream, promise, public_id, url } = s3Controller.uploadFromStream();
                stream.pipe(writeStream);
              }
            });
          } catch (error) {
            continue;
          }
        }
      });
      c.connect({
        host: evertrade.host,
        port: 21,
        user: evertrade.imageUsername,
        password: evertrade.imagePassword,
      });
    } catch (error) {
      reject(error);
    }
  });
};

const updateOldProducts = async () => {
  console.time("updateOldEverTradeProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(fs.createReadStream(directoryParentPath + "updateEverTradeStock.csv"), {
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

        // LOGGER
        new Logger({
          actionType: "everTradeProductUpdate",
          onModel: "Product",
          message: `updated ${products.length} new products`,
        }).save();

        Promise.all(promises).then(() => {
          console.timeEnd("updateOldEverTradeProducts time taken");
          resolve("DONE");
        });
      },
    });
  });
};

const updateProducts = async (products) => {
  for (let product of products) {
    const productDB = await Product.findOne({
      merchant: dataSpecific.evertradeMerchantId,
      productId: product.model,
    });
    if (!productDB) continue;

    if (product.quantity <= 0) {
      productDB.isActive = false;
      productDB.size_names = product.size ? product.size : "one size";
      if (productDB.sizes && productDB.sizes.length > 0) {
        productDB.sizes[0].quantity = 0;
      }
      if (productDB.googleShopFlag) await productUpdateToGoogleShop(productDB, true);
      await productDB.save();
      continue;
    }

    if (Number(product.unit_price) > productDB.rawPrice + 4) {
      productDB.rawPrice = product.unit_price;
      productDB.isDraft = true;
      productDB.isDraftReason = "RAW_PRICE_CHANGED";
    }

    if (productDB.sizes && productDB.sizes.length > 0) {
      productDB.sizes[0].quantity = Number(product.quantity);
      productDB.isActive = true;
      if (productDB.googleShopFlag) await productUpdateToGoogleShop(productDB, true);
      await productDB.save();
    } else {
      let sizes = [];
      let size = {
        name: product.size ? product.size : "one size",
        quantity: product.quantity,
        sku: product.code,
      };
      sizes.push(size);
      productDB.size_names = product.size ? product.size : "one size";
      productDB.sizes = sizes;
      productDB.isActive = true;
      if (productDB.googleShopFlag) await productUpdateToGoogleShop(productDB, true);
      await productDB.save();
    }
  }
  return;
};

const removeOldProducts = async () => {
  console.time("removeOldEverTradeProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(fs.createReadStream(directoryParentPath + "toBeRemovedEverTrade.csv"), {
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

        // LOGGER
        new Logger({
          actionType: "everTradeProductRemove",
          onModel: "Product",
          message: `Removed ${products.length} new products`,
        }).save();

        Promise.all(promises).then(() => {
          console.timeEnd("removeOldEverTradeProducts time taken");
          resolve("DONE");
        });
      },
    });
  });
};

const removeProducts = async (products) => {
  for (let product of products) {
    const productDB = await Product.findOne({
      merchant: dataSpecific.evertradeMerchantId,
      productId: product.model,
    });

    if (!productDB) continue;
    productDB.isActive = false;
    if (productDB.sizes && productDB.sizes.length > 0) {
      productDB.sizes[0].quantity = 0;
    }
    if (productDB.googleShopFlag) await productUpdateToGoogleShop(productDB, true);
    await productDB.save();
  }
  return;
};
