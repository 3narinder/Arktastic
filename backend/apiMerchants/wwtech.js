/* eslint-disable security/detect-non-literal-fs-filename */
const axios = require("axios");
const fs = require("fs");
const qs = require("qs");
const Papa = require("papaparse");

const Product = require("../models/productModel");
const OrderProduct = require("../models/orderProductModel");
const Merchant = require("../models/merchantModel");
const s3Controller = require("../controllers/s3Controller");
const Logger = require("../models/loggerModel");
const { productUpdateToGoogleShop } = require("../utils/googleShopUtil");

// importing keys
const keys = require("../config/keys");
const { directoryParentPath } = keys.fileStorage;
const { wwtech } = keys;

exports.calledBySchedular = async () => {
  console.log("Started scheduled job for WWIT.");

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
    })
      .populate("products.product", ["name", "productId", "price"])
      .populate({
        path: "customer",
        model: "Customer",
        populate: {
          path: "user",
          model: "User",
        },
      })
      .populate("pickupAddress deliverAddress");

    for (let product of orderProduct.products) {
      let item = {
        id_product: product.product.productId,
        qty: product.quantity,
        user_first_name: orderProduct.customer.user.firstName,
        user_last_name: orderProduct.customer.user.lastName,
        user_address: orderProduct.deliverAddress.street,
        user_city: orderProduct.deliverAddress.suburb,
        user_country:
          orderProduct.deliverAddress.countryIso == "NZ" ? "167" : "45",
        user_zipcode: orderProduct.deliverAddress.zipcode,
        user_state: orderProduct.deliverAddress.state,
        user_phone: orderProduct.deliverAddress.phoneNumber.number,
        user_mobile: orderProduct.deliverAddress.phoneNumber.number,
        user_mail: orderProduct.customer.user.email,
        user_retail_price: product.product.price,
        user_price: product.product.price,
        internal_note: Buffer.from(
          "Please send our custom invoice in the package. Thanks."
        ).toString("base64"),
      };
      items.push(item);
    }

    let orderData = {
      uid: wwtech.uid,
      pid: wwtech.pid,
      lid: wwtech.lid,
      key: wwtech.key,
      api_version: wwtech.api_version,
      request: "add_items_to_basket",
      items: items,
    };
    const cartData = qs.stringify({
      data: JSON.stringify(orderData),
    });
    const cartConfig = {
      method: "post",
      url: wwtech.url + "/api/",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      data: cartData,
    };

    let response = await axios(cartConfig);

    if (response.data.success) {
      if (orderProduct.products.length > 1) {
        let basketIds = "";
        let basketId = response.data.items[0].id_basket;
        for (let item of response.data.items) {
          basketIds = basketIds + item.id_basket + ";";
        }
        basketIds = basketIds.slice(0, -1);
        const bundleData = qs.stringify({
          data: `{"uid": "${wwtech.uid}","pid": "${wwtech.pid}","lid": "${wwtech.lid}","key": "${wwtech.key}","api_version": "${wwtech.api_version}","request": "add_bundle","items":"${basketIds}","shipping_item":"${basketId}"}`,
        });

        const bundleConfig = {
          method: "post",
          url: wwtech.url + "/api/",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          data: bundleData,
        };

        response = await axios(bundleConfig);

        if (response.data.success) {
          console.log("Bundle created Successfully in WWtech.");
        } else {
          console.log("Issue while creating bundle.");
        }
      }

      // response.items[0].id_basket;
      // response.items[0].net_price;
      const checkoutData = qs.stringify({
        data: `{"uid": "${wwtech.uid}","pid": "${wwtech.pid}","lid": "${wwtech.lid}","key": "${wwtech.key}","api_version": "${wwtech.api_version}","request": "checkout"}`,
      });
      const checkoutConfig = {
        method: "post",
        url: wwtech.url + "/api/",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        data: checkoutData,
      };

      response = await axios(checkoutConfig);

      if (response.data.success) {
        console.log("Order placed Successfully to WWtech.");
      } else {
        console.log("Issue while checkout in WWtech.");
      }

      // if (response.success) {
      //   for (let item of response.items) {
      //     const statusChangeData = qs.stringify({
      //       data: `{"uid": "118503","pid": "1","lid": "2","key": "yjw5mP6Yi637uH2jbBMH9Ym5945ySf4825QtKdH0aZ1PPTuezwNUCDvDKca091q1","api_version": "1.0.0","request": "update_order_status","id_order":${item.id_order_api},"order_status":1,"shipping_company":"FEDEX"}`,
      //     });
      //     const statusChangeconfig = {
      //       method: "post",
      //       url: "https://dev.dropshippingb2b.com/api/",
      //       headers: {
      //         "Content-Type": "application/x-www-form-urlencoded",
      //       },
      //       data: statusChangeData,
      //     };

      //     response = await axios(statusChangeconfig);
      //   }
      // }
    } else {
      console.log("Issue while adding product to cart in WWtech.");
    }
  } catch (error) {
    console.error(error);
  }
};

const createAllProductsCSV = async () => {
  console.time("createAllWWtechProductsCSV time taken");
  try {
    const data = qs.stringify({
      data: `username=${wwtech.username}&password=${wwtech.password}&pid=${wwtech.pid}&lid=${wwtech.lid}&version=2`,
    });
    const config = {
      method: "post",
      url: wwtech.url + "/export/csv.php",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      data: data,
      responseType: "stream",
    };

    const brandNames = fs.readFileSync("constants/wwtechBrands.json");
    const jsonBrands = JSON.parse(brandNames);

    const response = await axios(config);

    let baseFileContent = "";
    return new Promise((resolve, reject) => {
      response.data
        .on("data", (chunk) => {
          baseFileContent = baseFileContent + chunk;
        })
        .on("error", (err) => {
          console.timeEnd("createAllProductsCSV time taken");
          reject(err);
        })
        .on("end", () => {
          // const idSet = new Set();
          // const duplicateIds = [];
          const eachLine = baseFileContent.toString().split("\n");
          let changedLine = "";
          eachLine.forEach((iLine) => {
            if (jsonBrands.allBrands.includes(iLine.toString().split(";")[1])) {
              // if (idSet.has(iLine.toString().split(";")[3])) {
              //   duplicateIds.push(iLine.toString().split(";")[3]);
              // }
              // idSet.add(iLine.toString().split(";")[3]);
              changedLine = changedLine + iLine + "\n";
            }
          });
          // console.log(idSet.size);
          // console.log(duplicateIds);
          fs.writeFileSync(
            directoryParentPath + "newAllDropShippingProducts.csv",
            changedLine
          );
          console.timeEnd("createAllWWtechProductsCSV time taken");
          resolve("DONE");
        });
    });
  } catch (error) {
    console.log("error");
  }
};

const compareCSVs = async () => {
  console.time("compareWWtechCSVs time taken");

  await generateDeltaFile(
    directoryParentPath + "newAllDropShippingProducts.csv",
    directoryParentPath + "oldAllDropShippingProducts.csv",
    directoryParentPath + "updateDropShippingStock.csv"
  );

  await generateDeltaFile(
    directoryParentPath + "oldAllDropShippingProducts.csv",
    directoryParentPath + "newAllDropShippingProducts.csv",
    directoryParentPath + "toBeRemovedDropShipping.csv",
    true
  );

  console.timeEnd("compareWWtechCSVs time taken");

  fs.unlinkSync(directoryParentPath + "oldAllDropShippingProducts.csv");
  fs.renameSync(
    directoryParentPath + "newAllDropShippingProducts.csv",
    directoryParentPath + "oldAllDropShippingProducts.csv"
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
        const secondaryFileReadstream = fs.createReadStream(
          pathToFileForComparison
        );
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
            externLines.forEach(
              (eLine) => (externLookup[eLine.toString().split(";")[3]] = true)
            );
            const toBeCreated = {};

            internLines.forEach((iLine, index) => {
              if (!externLookup[iLine.toString().split(";")[3]]) {
                if (index !== 0) toBeCreated[String(iLine)] = true;
                changedLine = changedLine + iLine + "\n";
              }
            });

            if (!isReverse) {
              fs.writeFileSync(
                directoryParentPath + "toBeCreatedDropShipping.csv",
                changedLine
              );
              changedLine = "";

              const externLookup = {};
              externLines.forEach(
                (eLine) => (externLookup[String(eLine)] = true)
              );

              internLines.forEach((iLine) => {
                if (
                  !externLookup[String(iLine)] &&
                  !toBeCreated[String(iLine)]
                ) {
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
    const baseFileReadstream = fs.createReadStream(
      directoryParentPath + "newAllDropShippingProducts.csv"
    );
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

        const idSet = new Set();
        const duplicateIds = [];
        const externLookup = {};
        jsonBrands.wwtech.forEach((eLine) => {
          externLookup[String(eLine)] = true;
          if (idSet.has(eLine)) {
            duplicateIds.push(eLine);
          }
          idSet.add(eLine);
        });
        console.log(idSet.size);
        console.log(duplicateIds);

        internLines.forEach((iLine) => {
          if (externLookup[String(iLine.toString().split(";")[3])]) {
            changedLine = changedLine + iLine + "\n";
          }
        });

        fs.writeFileSync(
          directoryParentPath + "customOldProductsWwtech.csv",
          changedLine
        );
        resolve("DONE");
      });
  });
};

const createNewProducts = async () => {
  console.time("createNewWWtechProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(
      fs.createReadStream(directoryParentPath + "toBeCreatedDropShipping.csv"),
      {
        delimiter: ";",
        header: true,
        complete: function (results) {
          const products = results.data;
          const promises = [];

          let a,
            j,
            temparray,
            chunk = 20;

          const brandNames = fs.readFileSync("constants/wwtechBrands.json");
          const jsonBrands = JSON.parse(brandNames);

          for (a = 0, j = products.length; a < j; a += chunk) {
            temparray = products.slice(a, a + chunk);
            promises.push(createProducts(temparray, jsonBrands));
          }

          // LOGGER
          new Logger({
            actionType: "wwtechNewProductCreate",
            onModel: "Product",
            message: `created ${products.length} new products`,
          }).save();

          Promise.all(promises).then(() => {
            console.timeEnd("createNewWWtechProducts time taken");
            resolve("DONE");
          });
        },
      }
    );
  });
};

const updateProductImages = async (products) => {
  for (let product of products) {
    if (product.image == "http://dev.wwt.it/immagini/noimage.jpg") continue;

    console.log("step 1");

    const productDB = await Product.findOne({
      merchant: keys.dataSpecific.wwtechMerchantId,
      productId: product.id_product,
    }).select([
      "isActive",
      "merchant",
      "totalStockCount",
      "isDraft",
      "isDraftReason",
      "size_names",
      "sizes",
      "productId",
      "productSku",
    ]);

    if (!productDB) {
      console.log("i am here");
      continue;
    }

    console.log("step 2");
    let images = [];
    let imagedata = await s3Controller.customUploadFileToS3(product.image);
    if (imagedata.url) {
      images.push(imagedata);
    }
    productDB.images = images;
    console.log("step 3");
    await productDB.save();
  }
};

const createProducts = async (products, jsonBrands) => {
  const merchant = await Merchant.findOne({
    _id: keys.dataSpecific.wwtechMerchantId,
  }).select("_id name returnPolicy");

  for (let product of products) {
    if (product.stock === 0) continue;
    if (product.image == "http://dev.wwt.it/immagini/noimage.jpg") continue;
    if (product.brand_name.match(/adidas|nike|timberland|champion/gi)) continue;
    const existingProduct = await Product.findOne({
      merchant: keys.dataSpecific.wwtechMerchantId,
      productId: product.id_product,
    }).select("id");
    if (existingProduct) continue;

    product.brand = product.brand_name;
    product.brandSlug = product.brand
      .replace(/[^a-z0-9]+/gi, "-")
      .replace(/^-*|-*$/g, "")
      .toLowerCase();

    product.department = "accessories";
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
    product.rawPrice = product.price;
    product.productSku = product.id_product;
    product.productId = product.id_product;
    product.uniqueCode = uniqueCode;
    product.gtin = product.ean;

    product.merchant = merchant;
    product.returnPolicy = merchant.returnPolicy;

    if (jsonBrands.luxuryBrand.includes(product.brand_name))
      product.productType = "LUXURY";
    else product.productType = "LIFESTYLE";

    if (jsonBrands.sunglasses.includes(product.brand_name))
      product.category = "sunglasses";
    else if (jsonBrands.watches.includes(product.brand_name))
      product.category = "watches";
    else if (jsonBrands.smartWatch.includes(product.brand_name))
      product.category = "smartwatches";

    product.gender = "MEN";
    product.description = product.attributes;

    let images = [];

    if (product.image) {
      let imagedata = await s3Controller.customUploadFileToS3(product.image);
      if (imagedata.url) {
        images.push(imagedata);
      }
    } else {
      if (product.image_1) {
        let imagedata = await s3Controller.customUploadFileToS3(
          product.image_1
        );
        if (imagedata.url) {
          images.push(imagedata);
        }
      }
      if (product.image_2) {
        let imagedata = await s3Controller.customUploadFileToS3(
          product.image_2
        );
        if (imagedata.url) {
          images.push(imagedata);
        }
      }
      if (product.image_3) {
        let imagedata = await s3Controller.customUploadFileToS3(
          product.image_3
        );
        if (imagedata.url) {
          images.push(imagedata);
        }
      }
      if (product.image_4) {
        let imagedata = await s3Controller.customUploadFileToS3(
          product.image_4
        );
        if (imagedata.url) {
          images.push(imagedata);
        }
      }
      if (product.image_5) {
        let imagedata = await s3Controller.customUploadFileToS3(
          product.image_5
        );
        if (imagedata.url) {
          images.push(imagedata);
        }
      }
    }

    product.images = images;

    // populating size from size_names
    let sizes = [];
    let size = {
      name: "one size",
      quantity: product.stock,
      sku: product.ean,
    };
    sizes.push(size);
    product.size_names = "one size";
    product.sizes = sizes;
    product.price = 0;
    product.discount = 0;

    product.slug = product.name
      .replace(/[^a-z0-9]+/gi, "-")
      .replace(/^-*|-*$/g, "")
      .toLowerCase();

    new Product(product).save();
  }
  return;
};

const updateOldProducts = async () => {
  console.time("updateOldWWtechProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(
      fs.createReadStream(directoryParentPath + "updateDropShippingStock.csv"),
      {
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
            actionType: "wwtechProductUpdate",
            onModel: "Product",
            message: `updated ${products.length} new products`,
          }).save();

          Promise.all(promises).then(() => {
            console.timeEnd("updateOldWWtechProducts time taken");
            resolve("DONE");
          });
        },
      }
    );
  });
};

const updateProducts = async (products) => {
  for (let product of products) {
    const productDB = await Product.findOne({ productId: product.id_product });
    if (!productDB) continue;

    if (product.stock <= 0) {
      productDB.isActive = false;
      productDB.size_names = "one size";
      if (productDB.sizes && productDB.sizes.length > 0) {
        productDB.sizes[0].quantity = 0;
      }
      if (productDB.googleShopFlag)
        await productUpdateToGoogleShop(productDB, true);
      await productDB.save();
      continue;
    }

    if (Number(product.price) > productDB.rawPrice + 4) {
      productDB.rawPrice = product.price;
      productDB.isDraft = true;
      productDB.isDraftReason = "RAW_PRICE_CHANGED";
    }

    if (productDB.sizes && productDB.sizes.length > 0) {
      productDB.sizes[0].quantity = Number(product.stock);
      productDB.isActive = true;
      if (productDB.googleShopFlag)
        await productUpdateToGoogleShop(productDB, true);
      await productDB.save();
    } else {
      let sizes = [];
      let size = {
        name: "one size",
        quantity: product.stock,
        sku: product.ean,
      };
      sizes.push(size);
      productDB.size_names = "one size";
      productDB.sizes = sizes;
      productDB.isActive = true;
      if (productDB.googleShopFlag)
        await productUpdateToGoogleShop(productDB, true);
      await productDB.save();
    }
  }
  return;
};

const removeOldProducts = async () => {
  console.time("removeOldDropShippingProducts time taken");
  // Parse local CSV file
  return new Promise((resolve) => {
    Papa.parse(
      fs.createReadStream(directoryParentPath + "toBeRemovedDropShipping.csv"),
      {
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
            actionType: "wwtechProductRemove",
            onModel: "Product",
            message: `Removed ${products.length} new products`,
          }).save();

          Promise.all(promises).then(() => {
            console.timeEnd("removeOldDropShippingProducts time taken");
            resolve("DONE");
          });
        },
      }
    );
  });
};

const removeProducts = async (products) => {
  for (let product of products) {
    const productDB = await Product.findOne({
      merchant: keys.dataSpecific.wwtechMerchantId,
      productId: product.id_product,
    });

    if (!productDB) continue;
    productDB.isActive = false;
    if (productDB.sizes && productDB.sizes.length > 0) {
      productDB.sizes[0].quantity = 0;
    }
    if (productDB.googleShopFlag)
      await productUpdateToGoogleShop(productDB, true);
    await productDB.save();
  }
  return;
};
