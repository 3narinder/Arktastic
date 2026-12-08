const axios = require("axios");
const qs = require("qs");

const Product = require("../models/productModel");
const { productUpdateToGoogleShop } = require("../utils/googleShopUtil");
const { wwtech, leam, dataSpecific } = require("../config/keys");

exports.getSingleProductStock = async (productId, responseData) => {
  const product = await Product.findById(productId).select([
    "isDraft",
    "isActive",
    "merchant",
    "totalStockCount",
    "sizes",
    "productId",
    "category",
    "googleShopFlag",
    "name",
    "price",
    "mrp",
    "weight",
    "isUnlimitedStock",
  ]);
  let stockCount;

  switch (String(product.merchant)) {
    case dataSpecific.wwtechMerchantId:
      stockCount = await wwtechStockCall(product);
      break;
    case dataSpecific.wannaMerchantId:
      stockCount = await wananStockCall(product);
      break;
    case dataSpecific.leamMerchantId:
      stockCount = await leamStockCall(product);
      break;
    default:
      stockCount = product.sizes;
  }

  if (product.isUnlimitedStock) {
    for (let size of product.sizes) {
      size.quantity = dataSpecific.unlimitedStockLimit;
    }
    stockCount = product.sizes;
  }

  responseData[String(productId)] = stockCount;
};

const wwtechStockCall = async (product) => {
  try {
    const data = qs.stringify({
      data: `{"uid": "${wwtech.uid}","pid": "${wwtech.pid}","lid": "${wwtech.lid}","key": "${wwtech.key}","api_version": "${wwtech.api_version}","request": "get_item","id_product":"${product.productId}","display_brand_name":true,"display_reference":true,"display_name":true,"display_stock":true,"display_weight":true,"display_retail_price":true,"display_discount":true,"display_price":true,"display_id_supplier":true,"display_speed_shipping":true,"display_ean":true,"display_currency":true,"display_icon_path":true,"display_image_path":true,"display_image_last_update":true}`,
    });
    const config = {
      method: "post",
      url: wwtech.url + "/api/",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      data: data,
    };

    let response = await axios(config);
    if (response.data.num_rows == 1) {
      product.sizes[0].quantity = response.data.rows[0].stock;
      if (Number(response.data.rows[0].stock) == 0) product.isActive = false;
      if (product.googleShopFlag) await productUpdateToGoogleShop(product, true);
      product.save();
    } else {
      product.sizes[0].quantity = 0;
      product.isActive = false;
      if (product.googleShopFlag) await productUpdateToGoogleShop(product, true);
      product.save();
    }
    return product.sizes;
  } catch (error) {
    console.error("Error while fetching live stock from WWTech.");
    product.sizes[0].quantity = 0;
    return product.sizes;
  }
};

const wananStockCall = async (product) => {
  try {
    let skus = [];
    for (let size of product.sizes) {
      skus.push(size.sku);
    }
    const data = JSON.stringify({ skus });
    const config = {
      method: "post",
      url: "https://api.wanstock.com/stock-checker",
      headers: {
        "Content-Type": "application/json",
      },
      data: data,
    };
    let response = await axios(config);
    let totalCount = 0;
    for (let size of product.sizes) {
      size.quantity = response.data[size.sku];
      totalCount = totalCount + size.quantity;
    }
    if (totalCount == 0) product.isActive = false;

    product.save();
    return product.sizes;
  } catch (error) {
    console.error("Error while fetching live stock from Wanan.");
    for (let size of product.sizes) {
      size.quantity = 0;
    }
    return product.sizes;
  }
};

const leamStockCall = async (product) => {
  try {
    const response = await axios.get(
      leam.url +
        `/ApiV3/token/${leam.apiKey}/callType/singleProductCheck/productID/${product.productId}`
    );

    let totalCount = 0;
    for (let size of product.sizes) {
      for (let apiSize of response.data.products[0].available_size) {
        if (size.name == apiSize.size) {
          size.quantity = apiSize.qty;
          totalCount = totalCount + size.quantity;
          break;
        }
      }
    }
    if (totalCount == 0) product.isActive = false;

    product.save();
    return product.sizes;
  } catch (error) {
    console.error("Error while fetching live stock from Leam.");
    for (let size of product.sizes) {
      size.quantity = 0;
    }
    return product.sizes;
  }
};
