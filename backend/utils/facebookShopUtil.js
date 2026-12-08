const { google } = require("googleapis");

const Product = require("../models/productModel");
const { capitalizeSentence } = require("../utils/helpers");
const { app, dataSpecific, googleSheet } = require("../config/keys");

exports.calledBySchedular = async () => {
  try {
    let query = {};
    query.isDraft = false;
    query.isActive = true;
    query.merchant = ["607c8f816dc3a6cdf33ffed9", "6026b181fb8ffa0ac289a7c1"];

    let products = await Product.find(query).select([
      "price",
      "name",
      "description",
      "isActive",
      "images",
      "brand",
      "gender",
      "color",
      "slug",
      "merchant",
      "category",
      "mrp",
    ]);

    console.log("FaceBook shop products sync count :", products.length);

    let customProducts = [];
    for (let product of products) {
      try {
        let customProduct = {};

        customProduct.id = product._id;
        customProduct.title = capitalizeSentence(product.name.substring(0, 150));
        customProduct.price = product.mrp + " AUD";
        product.mrp;
        customProduct.image_link = product.images[0].url;
        if (product.images && product.images.length > 0) {
          customProduct.image_link = product.images[0].url;
          let additional_image_link = [];
          for (let i = 1; i < product.images.length; i++) {
            additional_image_link.push(product.images[Number(i)].url);
          }
          customProduct.additional_image_link = additional_image_link.join(",");
        }
        customProduct.description = product.description
          .replace(/<\/?[^>]+(>|$)/g, " ")
          .substring(0, 9999)
          .trim();
        customProduct.availability = product.isActive ? "in stock" : "out of stock";
        customProduct.condition = "new";
        customProduct.link = `${app.clientURL}/details/${product.slug}`;
        customProduct.brand = product.brand?.toLowerCase().substring(0, 100);
        if (product.merchant && product.merchant._id) {
          if (dataSpecific.koreanMerchantId == product.merchant._id) {
            customProduct.google_product_category = 473;
          } else if (dataSpecific.wwtechMerchantId == product.merchant._id) {
            if (product.category == "SUNGLASSES") {
              customProduct.google_product_category = 178;
            } else {
              customProduct.google_product_category = 201;
            }
          } else if (dataSpecific.candleMerchantId == product.merchant._id) {
            if (product.category == "SCENTED-CANDLES") {
              customProduct.google_product_category = 588;
            }
          }
        }

        customProduct.sale_price = product.price + " AUD";
        customProduct.gender = product.gender?.toLowerCase();
        customProduct.color = product.color?.toLowerCase().substring(0, 200);
        customProduct.shipping = "AU:::0.0 AUD";

        customProducts.push(Object.values(customProduct));
      } catch (error) {
        continue;
      }
    }

    await googleSheetAppend(customProducts);
  } catch (error) {
    console.error(error);
  }
};

const googleSheetAppend = async (values) => {
  try {
    const auth = new google.auth.GoogleAuth({
      keyFile: googleSheet.keyFileName,
      scopes: googleSheet.url,
    });

    // Create client instance for auth
    const client = await auth.getClient();

    // Instance of Google Sheets API
    const googleSheets = google.sheets({ version: "v4", auth: client });

    const spreadsheetId = googleSheet.facebookSpreadSheetId;

    // delete previous values
    await googleSheets.spreadsheets.values.clear({
      auth,
      spreadsheetId,
      range: "Sheet1!A2:O",
    });

    // Write row(s) to spreadsheet
    await googleSheets.spreadsheets.values.update({
      auth,
      spreadsheetId,
      range: "Sheet1!A2:O",
      valueInputOption: "USER_ENTERED",
      resource: {
        values,
      },
    });
  } catch (error) {
    console.error(error);
  }
};
