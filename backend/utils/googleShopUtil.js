const { google } = require("googleapis");
const content = google.content("v2.1");

// const Product = require("../models/productModel");
const { capitalizeSentence } = require("../utils/helpers");
const { app, googleShop, dataSpecific } = require("../config/keys");

// exports.allProductAdd = async () => {
//   const products = await Product.find({
//     merchant: "6026b181fb8ffa0ac289a7c1",
//     isDraft: false,
//   });

//   console.log(products.length);

//   await productInsertToGoogleShop(products);
// };

// pass either array of products or single product
exports.productInsertToGoogleShop = async (products) => {
  try {
    const auth = new google.auth.GoogleAuth({
      // Scopes can be specified either as an array or as a single, space-delimited string.
      keyFile: googleShop.apiKeyFileName,
      scopes: [googleShop.callbackURL],
    });

    // Acquire an auth client, and bind it to all future calls
    const authClient = await auth.getClient();
    google.options({ auth: authClient });

    if (products instanceof Array) {
      let entries = [];
      for (let product of products) {
        try {
          let batchEntry = {
            batchId: Math.floor(Math.random() * 100000000),
            merchantId: googleShop.merchantID,
            method: "insert",
            product: await googleProductCreation(product, true),
          };
          entries.push(batchEntry);
        } catch (error) {
          continue;
        }
      }
      const res = await content.products.custombatch({
        requestBody: { entries },
      });
      console.log(res.data);
    } else {
      // Do the magic
      const res = await content.products.insert({
        merchantId: googleShop.merchantID,
        // Request body metadata
        requestBody: await googleProductCreation(products, true),
      });
      console.log(res.data);
    }
  } catch (error) {
    console.error(error);
  }
};

exports.productDeleteFromGoogleShop = async (products) => {
  try {
    const auth = new google.auth.GoogleAuth({
      // Scopes can be specified either as an array or as a single, space-delimited string.
      keyFile: googleShop.apiKeyFileName,
      scopes: [googleShop.callbackURL],
    });

    // Acquire an auth client, and bind it to all future calls
    const authClient = await auth.getClient();
    google.options({ auth: authClient });

    if (products instanceof Array) {
      let entries = [];
      for (let product of products) {
        try {
          let batchEntry = {
            batchId: Math.floor(Math.random() * 100000000),
            merchantId: googleShop.merchantID,
            method: "delete",
            productId: `online:en:AU:${product._id}`,
          };
          entries.push(batchEntry);
        } catch (error) {
          continue;
        }
      }
      const res = await content.products.custombatch({
        entries,
      });
      console.log(res.data);
    } else {
      // Do the magic
      const res = await content.products.delete({
        merchantId: googleShop.merchantID,
        productId: `online:en:AU:${products.id}`,
      });
      console.log(res.data);
    }
  } catch (error) {
    console.error(error);
  }
};

exports.productUpdateToGoogleShop = async (products, stockFlag) => {
  try {
    const auth = new google.auth.GoogleAuth({
      // Scopes can be specified either as an array or as a single, space-delimited string.
      keyFile: googleShop.apiKeyFileName,
      scopes: [googleShop.callbackURL],
    });

    let updateMask;
    if (stockFlag) {
      updateMask = "availability";
    } else {
      updateMask =
        "title,description,gtin,price,salePrice,productWeight,availability,gender,link,image_link,additionalImageLinks,brand,color";
    }

    // Acquire an auth client, and bind it to all future calls
    const authClient = await auth.getClient();
    google.options({ auth: authClient });

    if (products instanceof Array) {
      let entries = [];
      for (let product of products) {
        if (product.googleShopFlag) {
          try {
            let batchEntry = {
              batchId: Math.floor(Math.random() * 100000000),
              merchantId: googleShop.merchantID,
              method: "update",
              productId: `online:en:AU:${products._id}`,
              updateMask,
              product: await googleProductCreation(product, false),
            };
            entries.push(batchEntry);
          } catch (error) {
            continue;
          }
        }
      }
      if (entries.length > 0) {
        const res = await content.products.custombatch({
          entries,
        });
        console.log(res.data);
      }
    } else {
      if (products.googleShopFlag) {
        // Do the magic
        const res = await content.products.update({
          merchantId: googleShop.merchantID,
          productId: `online:en:AU:${products.id}`,
          updateMask,
          // Request body metadata
          requestBody: await googleProductCreation(products, false),
        });
        console.log(res.data);
      }
    }
  } catch (error) {
    console.error(error);
  }
};

const googleProductCreation = async (product, createFlag) => {
  let customProduct = {};

  if (createFlag) {
    customProduct.id = product.id;
    customProduct.offerId = product.id;
    customProduct.targetCountry = "AU";
    customProduct.contentLanguage = "en";
    customProduct.channel = "online";
    customProduct.condition = "new";
    customProduct.shipping = [
      {
        country: "AU",
        service: "Standard shipping",
        price: {
          value: "0",
          currency: "AUD",
        },
      },
    ];
  }

  if (product.merchant && product.merchant._id) {
    if (dataSpecific.koreanMerchantId == product.merchant._id) {
      customProduct.googleProductCategory = 473;
    } else if (dataSpecific.wwtechMerchantId == product.merchant._id) {
      if (product.category == "SUNGLASSES") {
        customProduct.googleProductCategory = 178;
      } else {
        customProduct.googleProductCategory = 201;
      }
    }
  }

  customProduct.title = capitalizeSentence(product.name.substring(0, 150));
  customProduct.description = product.description
    ?.replace(/<\/?[^>]+(>|$)/g, " ")
    .substring(0, 9999)
    .trim();
  customProduct.link = `${app.clientURL}/details/${product.slug}`;
  // customProduct.link = `https://www.arktastic.com/details/${product.slug}`;

  if (product.images && product.images.length > 0) {
    customProduct.image_link = product.images[0].url;
    customProduct.additionalImageLinks = [];
    for (let i = 1; i < product.images.length; i++) {
      customProduct.additionalImageLinks.push(product.images[Number(i)].url);
    }
  }

  customProduct.brand = product.brand?.toLowerCase().substring(0, 100);
  customProduct.color = product.color?.toLowerCase().substring(0, 200);
  customProduct.gtin = product.gtin;
  customProduct.gender = product.gender?.toLowerCase();
  customProduct.price = {
    value: product.mrp,
    currency: "AUD",
  };
  customProduct.salePrice = {
    value: product.price,
    currency: "AUD",
  };
  customProduct.productWeight = {
    value: product.weight,
    unit: "g",
  };
  if (product.isDraft) customProduct.availability = "out_of_stock";
  else customProduct.availability = product.isActive ? "in_stock" : "out_of_stock";

  return customProduct;
};
