const axios = require("axios");
const fs = require("fs");
const qs = require("qs");
const bcrypt = require("bcryptjs");
const Papa = require("papaparse");
const { google } = require("googleapis");
const content = google.content("v2.1");
const mongoose = require("mongoose");
const moment = require("moment");

const Product = require("./models/productModel");
const OrderProduct = require("./models/orderProductModel");
const Order = require("./models/orderModel");
const Brand = require("./models/brandModel.js");
const Address = require("./models/addressModel.js");
const Category = require("./models/categoryModel.js");
const OfferTag = require("./models/offerTagsModel.js");
const s3Controller = require("./controllers/s3Controller");
const User = require("./models/userModel.js");
const Customer = require("./models/customerModel.js");
const Enquiry = require("./models/enquiryModel.js");
const Email = require("./models/emailModel");
const Page = require("./models/pageModel.js");
const { wwtech, dataSpecific, fileStorage, app } = require("./config/keys");
const { allProductAdd } = require("./utils/googleShopUtil");
const { exportAttachmentMail, orderConfirmationCustomerMail } = require("./utils/mailUtil");
const { CustomerReviewTemplate } = require("./constants/mails");

exports.calledBySchedular = async (req, res) => {
  console.log("Started product update operation.");

  // const order = await Order.findOne({
  //   _id: "630f5612e3cda626addf5bc0",
  // })
  //   .populate("orderProducts")
  //   .populate({
  //     path: "orderProducts",
  //     model: "OrderProduct",
  //     populate: {
  //       path: "products.product",
  //       model: "Product",
  //       select: ["name", "brand", "color", "images", "weight", "price", "category"],
  //     },
  //   })
  //   .populate({
  //     path: "orderProducts",
  //     model: "OrderProduct",
  //     populate: {
  //       path: "customer",
  //       model: "Customer",
  //       populate: {
  //         path: "user",
  //         model: "User",
  //         select: ["email", "firstName", "lastName", "gender"],
  //       },
  //     },
  //   })
  //   .populate({
  //     path: "orderProducts",
  //     model: "OrderProduct",
  //     populate: {
  //       path: "deliverAddress",
  //       model: "Address",
  //     },
  //   })
  //   .populate({
  //     path: "orderProducts",
  //     model: "OrderProduct",
  //     populate: {
  //       path: "merchant",
  //       model: "Merchant",
  //       select: ["companyName", "companyEmail"],
  //     },
  //   });

  // await orderConfirmationCustomerMail(order);

  // await allProductAdd();
  // await updateOldProducts();
  // await updateCustomers();
  // await updateProductLeague();
  // await updateProductOfferTags();
  // await findDuplicateWwtechProducts();
  // await wwtechIssueCheck();
  // await googleSheet();
  // await googleShop();
  await extractData();
  // await deleteProducts();
  // await generatePages();
  // await convertPages();
  // await emailSchedule();
  // await generateBrandPages();
  // await extractOrderData();
  // await extractProductCustomerData();
  return res.status(200).send("Done");
};

const updateCustomers = async () => {
  const customers = await Customer.find({});
  for (let customer of customers) {
    try {
      customer.purchaseCount = await Order.countDocuments({
        paymentApproved: true,
        paymentReceived: true,
        orderBy: customer._id,
      });
      await customer.save();
    } catch (error) {
      console.log(JSON.stringify(customer));
      continue;
    }
  }
};

const updateOrderProducts = async () => {
  const orderProducts = await OrderProduct.find({}).populate("products.product", ["price"]);
  for (let orderProduct of orderProducts) {
    try {
      for (let product of orderProduct.products) {
        product.discount = 0;
        product.price = product.product.price;
      }
      await orderProduct.save();
    } catch (error) {
      console.log(JSON.stringify(orderProduct));
      continue;
    }
  }
};

const updateProductLeague = async () => {
  const products = await Product.find({
    merchant: "60c73c2aa8ec9f025a586cc5",
    isDraft: false,
  });

  let merchants = [
    dataSpecific.koreanMerchantId,
    dataSpecific.perfumeMerchantId,
    dataSpecific.candleMerchantId,
    dataSpecific.catchyTimeMerchantId,
    dataSpecific.wwtechMerchantId,
    dataSpecific.leamMerchantId,
  ];

  console.log(products.length);

  for (let product of products) {
    try {
      //to update profit group of product
      if (
        product.isDraft == false &&
        product.price > 0 &&
        merchants.includes(String(product.merchant))
      ) {
        let cp;
        if (
          product.merchant == dataSpecific.wwtechMerchantId ||
          product.merchant == dataSpecific.leamMerchantId
        ) {
          cp = product.rawPrice * 1.815;
        } else {
          cp = product.rawPrice * 1.1;
        }
        let profitPercentage = ((product.price - cp) / product.price) * 100;
        if (profitPercentage > 60) {
          product.league = "DIAMOND";
        } else if (profitPercentage > 40) {
          product.league = "PLATINUM";
        } else if (profitPercentage > 25) {
          product.league = "GOLD";
        } else if (profitPercentage > 10) {
          product.league = "SILVER";
        } else if (profitPercentage > 0) {
          product.league = "BRONZE";
        } else {
          product.league = "GARBAGE";
        }
        await product.save();
      }
    } catch (error) {
      continue;
    }
  }
};

const updateOldProducts = async () => {
  console.time("updateOldProducts time taken");
  // const products = await Product.find({}).select([
  //   "brand",
  //   "department",
  //   "category",
  //   "color",
  //   "size_names",
  //   "season",
  //   "sizes",
  //   "price",
  //   "isDraft",
  // ]);

  // console.log(products.length);

  const products = await Product.find({
    slug: /&|<|>|'/,
    // isActive: false,
    // tags: { $size: 0 },
    // slug: / /,
    // merchant: "6167b3e7d02f7e05ca02a15a",
    // brandSlug: { $exists: false },
    // _id: "60a25ed617bbb3ddd8eba74b",
    // "articleAttributes.productType": { $exists: true },
    // department: "BEAUTY",
    // subcategory: { $exists: true },
    // totalStockCount: { $gt: 0 },
    // isDraft: true,
    // updatedAt:{$lt:'2021-07-30T05:20:37.605+00:00'}
    // slug: "cluse-feroce-petite-gold-white-crocodile-pink-leather-watch-cw11213",
  }).select([
    "isActive",
    // "merchant",
    "totalStockCount",
    // "isDraft",
    // "isDraftReason",
    // "size_names",
    "sizes",
    "isUnlimitedStock",
    // "productId",
    // "productSku",
    // "brand",
    // "brandSlug",
    // "createdAt",
    // "subcategory",
    // "category",
    // "articleAttributes",
    // "department",
    // "mrp",
    // "productTag",
    // "originalPrice",
    // "price",
    // "discount",
    // "madein",
    // "year",
    // "productType",
    // "gender",
    "slug",
    // "specsFields",
  ]);

  console.log(products.length);

  return new Promise((resolve) => {
    const promises = [];

    let a,
      j,
      temparray,
      chunk = 50;

    for (a = 0, j = products.length; a < j; a += chunk) {
      temparray = products.slice(a, a + chunk);
      promises.push(updateProductSlug(temparray));
      // break;
    }

    Promise.all(promises).then(() => {
      console.timeEnd("updateOldProducts time taken");
      resolve("DONE");
    });
  });
};

const checkUnapprovedProductCause = async (products) => {
  let count = 0;
  for (let product of products) {
    const brand = await Brand.findOne({ name: product.brand });
    if (
      !(
        !brand ||
        product.department == "NOT DEFINED" ||
        product.isDraftReason == "RAW_PRICE_CHANGED" ||
        product.isDraftReason == "PROBLEM_WITH_PRODUCT_IMAGES"
      )
    ) {
      count++;
      console.log(product._id);
    }
  }
  console.log(count);
};

const increasePricing = async (products) => {
  for (let product of products) {
    try {
      product.mrp = Math.round(product.mrp * 0.8);
      // product.originalPrice = Math.round(product.originalPrice * 1.15);
      product.price = Math.round(product.price * 0.8);
      // product.productTag = "NEW";
      // if (product.productTag === "OFF") {
      //   product.discount = product.mrp - product.price;
      //   let percentage = Math.round((1 - product.price / product.mrp) * 100);
      //   product.discountDisplayLabel = percentage + " % OFF";
      // }
      await product.save();
    } catch (error) {
      // console.error(error);
      console.error(product._id);
    }
  }
};

const updateProductTags = async (products) => {
  for (let product of products) {
    await require("./utils/tags").generateGenericTags(product);
    await product.save();
  }
};

const updateProductSlug = async (products) => {
  for (let product of products) {
    console.log(product._id);
    product.slug = product.slug
      .replace(/[^a-z0-9']+/gi, "-")
      .replace(/^-*|-*$/g, "")
      .toLowerCase();
    product.slug = product.slug.replace(/'/gi, "");
    await product.save();
    // break;
  }
};

const updateProducts = async (products) => {
  for (let product of products) {
    if (product.images) {
      let images = [];
      for (let image of product.images) {
        if (!image.url) continue;
        let imagedata;
        try {
          imagedata = await s3Controller.customUploadFileToS3(image.url);
        } catch {
          console.log("Inside exception.");
          continue;
        }
        if (imagedata.url) {
          images.push(imagedata);
        }
      }
      product.images = images;
      await product.save();
    }
  }
};

const updateProductsStringCases = async (products) => {
  for (let product of products) {
    product.brand = product.brand.toUpperCase();
    product.category = product.category.toUpperCase();
    product.department = product.department.toUpperCase();
    if (product.color) product.color = product.color.toUpperCase();
    product.size_names = product.size_names.toUpperCase();
    if (product.season) product.season = product.season.toUpperCase();
    for (let size of product.sizes) {
      size.name = size.name.toUpperCase();
    }

    product.originalPrice = product.price;
    if (product.isDraft) {
      product.isDraftReason = "NEWLY_CREATED";
    } else {
      product.isDraftReason = null;
    }
    await product.save();
  }
};

const updateArticleAttributesInProducts = async () => {
  const brandNames = fs.readFileSync("constants/wwtechBrands.json");
  const jsonBrands = JSON.parse(brandNames);
  for (let id of jsonBrands.ids) {
    const products = await Product.find({
      merchant: "607c8f816dc3a6cdf33ffed9",
      productId: id,
    }).select(["isActive", "totalStockCount", "sizes", "productId", "articleAttributes"]);

    for (let product of products) {
      product.articleAttributes = { Delivery: "4-7 business days" };
      await product.save();
    }
    console.log(id);
  }
};

const wwtechIssueCheck = async (products) => {
  let i = 0;
  for (let product of products) {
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
        if (Number(response.data.rows[0].stock) > 0) {
          product.isActive = true;
          i++;
        } else {
          product.isActive = false;
        }
        product.sizes[0].quantity = Number(response.data.rows[0].stock);
      } else {
        product.isActive = false;
        product.sizes[0].quantity = 0;
      }
      await product.save();
    } catch (error) {
      console.log("error");
    }
  }
  console.log(i);
};

exports.wwtechPriceChecker = async (req, res) => {
  console.log("Started product update operation.");
  const products = await Product.find({
    // isActive: false,
    merchant: "607c8f816dc3a6cdf33ffed9",
    // totalStockCount: { $gt: 0 },
    isDraft: false,
  }).select(["price", "rawPrice"]);

  console.log(products.length);
  for (let product of products) {
    // console.log(product.rawPrice);
    let p = product.rawPrice * 1.61;
    p = p + 55;
    p = p * 1.2;
    // console.log(p);
    // console.log(product.price);
    // break;
    if (product.price <= p) {
      console.log(product._id);
    }
  }
  return res.status(200).send("Done");
};

const findDuplicateWwtechProducts = async () => {
  const brandNames = fs.readFileSync("constants/wwtechBrands.json");
  const jsonBrands = JSON.parse(brandNames);
  const idSet = new Set();
  const duplicateIds = [];
  jsonBrands.ids.forEach((eLine) => {
    if (idSet.has(eLine)) {
      duplicateIds.push(eLine);
    }
    idSet.add(eLine);
  });
  console.log(idSet.size);
  console.log(JSON.stringify(duplicateIds));
};

const createDummyCustomer = async (users) => {
  for (let userSheet of users) {
    let user = new User({
      email: userSheet.email + "@arktastic.com",
      firstName: userSheet.firstName,
      lastName: userSheet.lastName,
    });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash("qwerty", salt);
    await Customer.findOneAndUpdate(
      { user: user._id },
      { $set: {} },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
    user.isActivated = true;
    user.isFirstTime = false;
    await user.save();
    // break;
  }
};

const googleShop = async () => {
  const auth = new google.auth.GoogleAuth({
    // Scopes can be specified either as an array or as a single, space-delimited string.
    keyFile: "content-api-key.json",
    scopes: ["https://www.googleapis.com/auth/content"],
  });

  // Acquire an auth client, and bind it to all future calls
  const authClient = await auth.getClient();
  google.options({ auth: authClient });

  // Do the magic
  const res = await content.products.insert({
    merchantId: "523868655",
    // Request body metadata
    requestBody: {
      offerId: "book123",
      title: "A Tale of Two Cities",
      description: "A classic novel about the French Revolution",
      link: "http://my-book-shop.com/tale-of-two-cities.html",
      imageLink: "http://my-book-shop.com/tale-of-two-cities.jpg",
      contentLanguage: "en",
      targetCountry: "GB",
      channel: "online",
      availability: "in stock",
      condition: "new",
      googleProductCategory: "Media > Books",
      gtin: "9780007350896",
      price: {
        value: "2.50",
        currency: "GBP",
      },
      shipping: [
        {
          country: "GB",
          service: "Standard shipping",
          price: {
            value: "0.99",
            currency: "GBP",
          },
        },
      ],
      shippingWeight: {
        value: "200",
        unit: "grams",
      },
      // additionalImageLinks: [],
      // additionalSizeType: "my_additionalSizeType",
      // adsGrouping: "my_adsGrouping",
      // adsLabels: [],
      // adsRedirect: "my_adsRedirect",
      // adult: false,
      // ageGroup: "my_ageGroup",
      // availability: "my_availability",
      // availabilityDate: "my_availabilityDate",
      // brand: "my_brand",
      // canonicalLink: "my_canonicalLink",
      // channel: "my_channel",
      // color: "my_color",
      // condition: "my_condition",
      // contentLanguage: "my_contentLanguage",
      // costOfGoodsSold: {},
      // customAttributes: [],
      // customLabel0: "my_customLabel0",
      // customLabel1: "my_customLabel1",
      // customLabel2: "my_customLabel2",
      // customLabel3: "my_customLabel3",
      // customLabel4: "my_customLabel4",
      // description: "my_description",
      // displayAdsId: "my_displayAdsId",
      // displayAdsLink: "my_displayAdsLink",
      // displayAdsSimilarIds: [],
      // displayAdsTitle: "my_displayAdsTitle",
      // displayAdsValue: {},
      // energyEfficiencyClass: "my_energyEfficiencyClass",
      // excludedDestinations: [],
      // expirationDate: "my_expirationDate",
      // gender: "my_gender",
      // googleProductCategory: "my_googleProductCategory",
      // gtin: "my_gtin",
      // id: "my_id",
      // identifierExists: false,
      // imageLink: "my_imageLink",
      // includedDestinations: [],
      // installment: {},
      // isBundle: false,
      // itemGroupId: "my_itemGroupId",
      // kind: "my_kind",
      // link: "my_link",
      // linkTemplate: "my_linkTemplate",
      // loyaltyPoints: {},
      // material: "my_material",
      // maxEnergyEfficiencyClass: "my_maxEnergyEfficiencyClass",
      // maxHandlingTime: "my_maxHandlingTime",
      // minEnergyEfficiencyClass: "my_minEnergyEfficiencyClass",
      // minHandlingTime: "my_minHandlingTime",
      // mobileLink: "my_mobileLink",
      // mobileLinkTemplate: "my_mobileLinkTemplate",
      // mpn: "my_mpn",
      // multipack: "my_multipack",
      // offerId: "my_offerId",
      // pattern: "my_pattern",
      // pickupMethod: "my_pickupMethod",
      // pickupSla: "my_pickupSla",
      // price: {},
      // productDetails: [],
      // productHeight: {},
      // productHighlights: [],
      // productLength: {},
      // productTypes: [],
      // productWeight: {},
      // productWidth: {},
      // promotionIds: [],
      // salePrice: {},
      // salePriceEffectiveDate: "my_salePriceEffectiveDate",
      // sellOnGoogleQuantity: "my_sellOnGoogleQuantity",
      // shipping: [],
      // shippingHeight: {},
      // shippingLabel: "my_shippingLabel",
      // shippingLength: {},
      // shippingWeight: {},
      // shippingWidth: {},
      // shoppingAdsExcludedCountries: [],
      // sizeSystem: "my_sizeSystem",
      // sizeType: "my_sizeType",
      // sizes: [],
      // source: "my_source",
      // subscriptionCost: {},
      // targetCountry: "my_targetCountry",
      // taxCategory: "my_taxCategory",
      // taxes: [],
      // title: "my_title",
      // transitTimeLabel: "my_transitTimeLabel",
      // unitPricingBaseMeasure: {},
      // unitPricingMeasure: {},
    },
  });
  console.log(res.data);
};

const googleSheet = async () => {
  const auth = new google.auth.GoogleAuth({
    keyFile: "voltaic-athlete-326106-2b8a169ad7dd.json",
    scopes: "https://www.googleapis.com/auth/spreadsheets",
  });

  // Create client instance for auth
  const client = await auth.getClient();

  // Instance of Google Sheets API
  const googleSheets = google.sheets({ version: "v4", auth: client });

  const spreadsheetId = "1keWdNJ8Fb_nvI4vapuYhY-E0AqyzrtEEEvIP4-9bVMw";

  // Write row(s) to spreadsheet
  await googleSheets.spreadsheets.values.append({
    auth,
    spreadsheetId,
    range: "Sheet1!A:E",
    valueInputOption: "USER_ENTERED",
    resource: {
      values: [
        ["6026b181fb8ffa0ac289a7c1", "6026b181fb8ffa0ac289a7c1", 4, new Date()],
        ["6026b181fb8ffa0ac289a7c1", "6026b181fb8ffa0ac289a7c1", 7, new Date()],
      ],
    },
  });
};

const updateProductGtin = async (products) => {
  for (let product of products) {
    // product.gtin = product.sizes[0].sku;
    // product.gtin = product.productId;
    product.gtin = product.productSku;
    await product.save();
  }
};

const updateProductSubCategory = async (products) => {
  for (let product of products) {
    // console.log(product.articleAttributes);
    // product.category = product.subcategory.toUpperCase();
    // product.subcategory = "";
    product.subcategory = product.articleAttributes
      .get("productType")
      .toLowerCase()
      .trim()
      .replace(/\s/g, "-");
    // console.log(product.subcategory);
    product.articleAttributes.delete("productType");
    product.articleAttributes.delete("productCategory");
    await product.save();
    // console.log(product.articleAttributes);
    // break;
  }
};

const updateProductAttributesAndSpecs = async (products) => {
  for (let product of products) {
    if (product.articleAttributes) {
      for (const [key, value] of product.articleAttributes.entries()) {
        product.articleAttributes.set(key, value.toLowerCase().trim().split(" ").join("-"));
      }
    }
    if (product.specsFields) {
      for (const [key, value] of product.specsFields.entries()) {
        product.specsFields.set(key, value.toLowerCase().trim().split(" ").join("-"));
      }
    }
    if (product.articleAttributes || product.specsFields) await product.save();
    // break;
  }
};

const updateProductOfferTags = async () => {
  const offertags = await OfferTag.find({});
  for (let offertag of offertags) {
    console.log(offertag);
    let products = await Product.find({ productTag: offertag.name });
    if (products.length >= 1) {
      // console.log(products[0]._id);
      await Product.updateMany(
        { productTag: offertag.name },
        {
          $set: { productTag: offertag },
        }
      );

      // break;
    }
  }
};

const extractData = async () => {
  const user = await User.find({}).select("id");

  // const customers = await Customer.find({ user, purchaseCount: { $gte: 2 } })
  const customers = await Customer.find({ user })
    .populate(["user", "address"])
    .populate("cart.products.product", ["name", "category"]);
  // .sort({ createdAt: -1 });
  // .skip(1)
  // .limit(60);
  console.log(customers.length);
  let customs = [];
  let obj = {};
  for (let customer of customers) {
    if (!customer.user) continue;
    if (customer.user.provider === "guest") continue;
    if (!customer?.address?.phoneNumber?.number) continue;
    // if (!customer.address || !customer.address.phoneNumber) {
    //   console.log(customer.id);
    //   continue;
    // }
    // let items = [];
    // const orders = await OrderProduct.find({
    //   paymentReceived: true,
    //   customer: customer._id,
    // }).populate("products.product", ["name", "description", "price", "madein", "brandSlug"]);
    // for (let orderProduct of orders) {
    //   let articles = [];
    //   for (let product of orderProduct.products) {
    //     if (!product.product) continue;
    //     let deliveryProductDetails = {
    //       name: product.product.name,
    //       quantity: product.quantity,
    //       price: product.product.price,
    //       purchaseDate: orderProduct.createdAt,
    //       brand: product.product.brandSlug,
    //     };
    //     articles.push(deliveryProductDetails);
    //   }
    //   items = [...items, ...articles];
    // }

    let custom = {};

    if (!obj[customer.address.phoneNumber.number]) {
      obj[customer.address.phoneNumber.number] = "1";
      // custom.name = customer.user.firstName + " " + customer.user.lastName;
      custom.firstName = customer.user.firstName?.toLowerCase();
      custom.lastName = customer.user.lastName?.toLowerCase();
      // custom.customerValue = customer.user._id;
      custom.email = customer.user.email;
      // custom.gender = customer.user.gender;
      custom.purchaseCount = customer.purchaseCount;

      // if (!customer.address) {
      //   customs.push(custom);
      //   continue;
      // }
      // custom.phoneNumber = customer.address.phoneNumber;
      custom.phoneNumber =
        customer.address.phoneNumber.countryCode + " " + customer.address.phoneNumber.number;
      // custom.state = customer.address.state;
      // custom.suburb = customer.address.suburb;
      // custom.street = customer.address.street;
      // custom.zipcode = customer.address.zipcode;
      // custom.registrationDate = customer.createdAt;
      // custom.cart = JSON.stringify(customer.cart);
      // custom.provider = customer.user.provider;
      // custom.items = JSON.stringify(items);

      customs.push(custom);
    }

    // break;
  }

  console.log(customs.length);
  console.log(JSON.stringify(customs[0]));

  let a = Papa.unparse(JSON.stringify(customs), {
    delimiter: ",",
    header: true,
    skipEmptyLines: false,
  });
  fs.writeFileSync(fileStorage.directoryParentPath + "customers.csv", a);
};

const deleteProducts = async () => {
  // const products = await Product.find({
  //   merchant: "60dd827a83c12d09a52944c3",
  // }).select("images");

  // console.log(products.length);

  // let publicIds = [];

  // for (let product of products) {
  //   // console.log(product.id);
  //   for (let image of product.images) {
  //     publicIds.push(image.public_id);
  //   }
  // }

  // console.log(publicIds.length);
  // await s3Controller.removeMultipleImages(publicIds);

  await Product.deleteMany({
    merchant: "60dd827a83c12d09a52944c3",
  });
};

exports.addSpecsFieldsFromSheet = async (req, res) => {
  // const { file } = req.files;

  try {
    new Promise((resolve) => {
      // Papa.parse(fs.createReadStream(file.path), {
      Papa.parse(
        // fs.createReadStream("/Users/princemehmi/Documents/codeStorage/addressesSheet.csv"),
        fs.createReadStream("/Users/princemehmi/Documents/codeStorage/usersSheet.csv"),
        {
          delimiter: ",",
          header: true,
          complete: function (results) {
            const csvProducts = results.data;
            const promises = [];
            promises.push(updateAddressPhoneNumber(csvProducts));

            Promise.all(promises).then(() => {
              resolve("DONE");
              return res.status(200).json("ok");
            });
          },
        }
      );
    });
  } catch (error) {
    console.log(error);
  }
};

const updateAddressPhoneNumber = async (csvAddresses) => {
  let i = 0;
  for (let csvAddress of csvAddresses) {
    console.log(i++);
    try {
      let newObj = {};
      newObj.countryCode = "+91";

      //address model update
      newObj.number = csvAddress.phoneNumber;
      // console.log(newObj);
      // break;

      // await Enquiry.updateOne(
      //   { _id: mongoose.Types.ObjectId(csvAddress._id) },
      //   {
      //     $set: { phoneNumber: newObj },
      //   }
      // );

      // await Address.updateOne(
      //   { _id: mongoose.Types.ObjectId(csvAddress._id) },
      //   {
      //     $set: { phoneNumber: newObj },
      //   }
      // );

      // user model update
      // newObj.number = csvAddress.phoneNumber.replace(/\+61/,"");
      await User.updateOne(
        { _id: mongoose.Types.ObjectId(csvAddress._id) },
        {
          $set: { phoneNumber: newObj },
        }
      );
    } catch (error) {
      console.log(csvAddress._id);
      continue;
    }
  }
};

const UpdateProductsFromCSV = async (csvProducts) => {
  // let filterable = ["watchMovement", "watchDial", "watchGlass", "strap"];
  let filterable = ["frameShape", "frameType", "lensEffect"];
  // let filterable = ["keyIngredient", "productCategory", "productType", "skinType"];
  // let nonFilterable = ["ingredient", "height"];
  let nonFilterable = [
    "includedAccessories",
    "frameColor",
    "frameMaterial",
    "filterCategory",
    "lensColour",
    "UVProtection",
    "lensMaterial",
    "lensHeight",
    "lensWidth",
    "frameWidth",
    "bridgeWidth",
    "templeLength",
  ];
  // // let nonFilterable = [
  //   "collection",
  //   "dialColour",
  //   "caseType",
  //   "caseMaterial",
  //   "strapColour",
  //   "waterResistance",
  //   "modelNumber",
  //   "warranty",
  //   "warrantyType",
  //   "specialFeatures",
  // ];
  let i = 0;
  for (let csvProduct of csvProducts) {
    console.log(i++);
    try {
      const product = await Product.findById(mongoose.Types.ObjectId(csvProduct.ID));
      if (!product) continue;

      let attributes = {};
      for (let key of filterable) {
        if (csvProduct[String(key)]) {
          attributes[String(key)] = csvProduct[String(key)].toLowerCase();
        }
      }
      product.articleAttributes = attributes;
      let specs = {};
      for (let key of nonFilterable) {
        if (csvProduct[String(key)]) {
          if (key == "warranty") {
            specs[String(key)] = csvProduct[String(key)] + " Years";
          } else specs[String(key)] = csvProduct[String(key)].toLowerCase();
        }
      }
      product.specsFields = specs;

      product.department = csvProduct.productType;

      await product.save();
    } catch (error) {
      console.log(csvProduct.ID);
      continue;
    }
  }
};

exports.UpdateProductsFromDB = async (req, res) => {
  const products = await Product.find({
    // _id: "6071729c46d0eb352657b9a4",
    merchant: "6026b181fb8ffa0ac289a7c1",
  }).select(["articleAttributes"]);

  console.log(products.length);

  let filterable = ["keyIngredient", "productCategory", "productType", "skinType"];
  let nonFilterable = ["ingredient"];

  // let i = 0;
  for (let product of products) {
    // console.log(i++);

    try {
      let attributes = new Map();
      for (let key of filterable) {
        if (key == "keyIngredient" && product.articleAttributes.has("ingredient")) {
          attributes.set(String(key), product.articleAttributes.get("ingredient").toLowerCase());
        } else if (key == "productCategory" && product.articleAttributes.has("productcategory")) {
          attributes.set(
            String(key),
            product.articleAttributes.get("productcategory").toLowerCase()
          );
        } else if (key == "productType" && product.articleAttributes.has("producttype")) {
          attributes.set(String(key), product.articleAttributes.get("producttype").toLowerCase());
        } else if (key == "skinType" && product.articleAttributes.has("skintype")) {
          attributes.set(String(key), product.articleAttributes.get("skintype").toLowerCase());
        }
      }
      let specs = new Map();
      for (let key of nonFilterable) {
        if (key == "ingredient" && product.articleAttributes.has("composition")) {
          specs.set(String(key), product.articleAttributes.get("composition").toLowerCase());
        }
      }
      product.articleAttributes = attributes;
      product.specsFields = specs;

      await product.save();
    } catch (error) {
      // console.log(error);
      console.log(product.id);
      continue;
    }
  }
  return res.status(200).json("ok");
};

exports.UpdateProductsValuesToLowerCase = async (req, res) => {
  const products = await Product.find({
    // _id: "6071729c46d0eb352657b9a4",
    merchant: "6026b181fb8ffa0ac289a7c1",
  }).select(["articleAttributes"]);

  console.log(products.length);

  let i = 0;
  for (let product of products) {
    // console.log(i++);
  }
};

exports.extractWatchData = async (req, res) => {
  const products = await Product.find({
    merchant: "607c8f816dc3a6cdf33ffed9",
    department: "WATCHES",
  }).select("gtin");
  console.log(products.length);
  let map = new Map();
  let valueSet;
  for (let product of products) {
    if (map.has(String(product.gtin))) {
      valueSet = map.get(String(product.gtin));
    } else {
      valueSet = 0;
    }
    ++valueSet;
    map.set(String(product.gtin), valueSet);
  }

  let arr = [];

  map.forEach((value, key) => {
    let obj = {};
    obj["ID"] = key;
    obj["Count"] = value;
    arr.push(obj);
  });
  console.log(JSON.stringify(arr));
  let a = Papa.unparse(JSON.stringify(arr), {
    delimiter: ",",
    header: true,
    skipEmptyLines: false,
  });
  fs.writeFileSync(fileStorage.directoryParentPath + "koreanStockUpdatedProducts.csv", a);

  // await exportAttachmentMail("KoreanStockUpdate", "prince.mehmi@arktastic.com");

  return res.status(200).json("ok");
};

exports.updateDescription = async (req, res) => {
  // const { file } = req.files;

  try {
    let ids = [
      "607c93c5dd22e53be7aee3b9",
      "61442ef03374073719a4fb0b",
      "607c93eedd22e53be7aef033",
      "60d9b9d07cd94fa39d151b02",
      "61304c4ddb79bd758f67cf66",
      "61442eee3374073719a4faff",
      "613b1091a59d1a83444da6c6",
      "613b1091a59d1a83444da6c6",
      "61b10ed7e6ef295e95af76f1",
      "61b10ec8e6ef295e95af5b19",
      "61b10ecae6ef295e95af5e75",
      "607c93b0dd22e53be7aedc90",
      "607c93b2dd22e53be7aedd6b",
      "607c9443dd22e53be7af09fa",
      "607c93addd22e53be7aedb52",
      "607c93c4dd22e53be7aee398",
      "607c93d2dd22e53be7aee7be",
      "61b10ec9e6ef295e95af5d05",
      "607c93cddd22e53be7aee656",
      "607c93f5dd22e53be7aef23d",
      "607c93acdd22e53be7aedb04",
      "607c93b8dd22e53be7aedfed",
      "607c93abdd22e53be7aedaef",
      "607c93bddd22e53be7aee155",
      "61b10ec9e6ef295e95af5c31",
      "607c93f8dd22e53be7aef327",
      "607c93b9dd22e53be7aee04d",
      "61b10ec9e6ef295e95af5d09",
      "607c93addd22e53be7aedb8b",
      "61adc30bb9060074cd0ca382",
      "613b1092a59d1a83444da6d0",
      "61319dcbc624779b87655f91",
      "607c93aedd22e53be7aedbcd",
      "61b10ed3e6ef295e95af6f02",
      "61adc30eb9060074cd0ca39e",
      "61304c4fdb79bd758f67cf72",
      "61b10ed0e6ef295e95af699b",
      "607c93b9dd22e53be7aee053",
      "607c93b6dd22e53be7aedf1e",
      "60b7ff754e86d0779cb1b32b",
      "61b10ecbe6ef295e95af6075",
      "618198d6a14b7582539220e4",
      "607c93bedd22e53be7aee1bb",
      "61b10ec9e6ef295e95af5dfd",
      "61442efe3374073719a4fb68",
      "60b7ff714e86d0779cb1b125",
      "607c93b9dd22e53be7aee041",
      "60b7ff8f4e86d0779cb1c06d",
      "607c9430dd22e53be7af0442",
      "607c946add22e53be7af15df",
      "60b7ff784e86d0779cb1b485",
      "607c93b1dd22e53be7aedcf3",
      "61b10ec9e6ef295e95af5d61",
      "619872d17e365e410b0fc218",
      "607c9421dd22e53be7aeffe4",
      "607c93dfdd22e53be7aeeb96",
      "61b10ee4e6ef295e95af9020",
    ];

    for (let id of ids) {
      const product = await Product.findById(mongoose.Types.ObjectId(id));
      if (!product) continue;
      await Product.updateMany(
        {
          merchant: mongoose.Types.ObjectId("607c8f816dc3a6cdf33ffed9"),
          // isDraft: false,
          // isActive: true,
          brand: product.brand,
          department: "WATCHES",
        },
        {
          $set: {
            description: product.description,
          },
        }
      );
    }

    return res.status(200).json("ok");
  } catch (error) {
    console.log(error);
  }
};

const generatePages = async () => {
  //  let a =  await Product.distinct('gender', {department:"BEAUTY",category:"HAIR AND BODY"})

  let products = await Product.find({
    isDraft: false,
    isActive: true,
    // department: "ACCESSORIES",
  }).select(["gender", "subcategory", "category", "brandSlug", "department"]);

  console.log(products.length);
  let map = new Map();
  let arr = [];
  // let allowed = ["fragrances", "sets", "sunglasses", "t-shirts", "watches"];
  // let allowed = ["dress", "fragrances", "hoodies", "sunglasses", "watches"];
  let allowed = ["scarves", "sunglasses", "sweaters", "watches"];
  let ignored = [];

  for (let product of products) {
    let first;
    let flag = false;
    if (product.gender && allowed.includes(product.category.toLowerCase())) {
      // if (product.gender) {
      if (product.gender == "UNISEX") {
        ignored.push(product);
        continue;
      }
      let url = `/${product.gender}-${product.category}/`.toLowerCase();
      first = url;
      flag = true;
      let query = {
        url,
        category: product.category.toLowerCase(),
        gender: product.gender.toLowerCase(),
        subcategory: "",
        brandSlug: "",
        department: product.department.toLowerCase(),
      };

      if (!map.has(String(url))) {
        map.set(String(url), query);
        arr.push(query);
      }
    } else {
      let url = `/${product.category}/`.toLowerCase();
      first = url;
      let query = {
        url,
        category: product.category.toLowerCase(),
        gender: "",
        subcategory: "",
        brandSlug: "",
        department: product.department.toLowerCase(),
      };

      if (!map.has(String(url))) {
        map.set(String(url), query);
        arr.push(query);
      }
    }

    if (product.subcategory) {
      let url = `${first}${product.subcategory}`.toLowerCase();
      let query = {
        url,
        category: product.category.toLowerCase(),
        subcategory: product.subcategory.toLowerCase(),
        department: product.department.toLowerCase(),
      };

      if (flag) query.gender = product.gender?.toLowerCase();

      if (!map.has(String(url))) {
        map.set(String(url), query);
        arr.push(query);
      }
    }

    if (product.brandSlug) {
      let url = `${first}${product.brandSlug}`.toLowerCase();
      let query = {
        url,
        category: product.category.toLowerCase(),
        brandSlug: product.brandSlug.toLowerCase(),
        department: product.department.toLowerCase(),
      };

      if (flag) query.gender = product.gender?.toLowerCase();

      if (!map.has(String(url))) {
        map.set(String(url), query);
        arr.push(query);
      }
    }

    if (product.brandSlug && product.subcategory) {
      let url = `${first}${product.subcategory}/${product.brandSlug}`.toLowerCase();
      let query = {
        url,
        category: product.category.toLowerCase(),
        subcategory: product.subcategory.toLowerCase(),
        brandSlug: product.brandSlug.toLowerCase(),
        department: product.department.toLowerCase(),
      };

      if (flag) query.gender = product.gender?.toLowerCase();

      if (!map.has(String(url))) {
        map.set(String(url), query);
        arr.push(query);
      }
    }
  }

  console.log(ignored.length);

  // ignored = [];

  for (let product of ignored) {
    if (product.subcategory) {
      let url = `/men-${product.category}/${product.subcategory}`.toLowerCase();
      if (!map.has(String(url))) {
        url = `/women-${product.category}/${product.subcategory}`.toLowerCase();
        if (!map.has(String(url))) {
          url = `/${product.category}/${product.subcategory}`.toLowerCase();
          let query = {
            url,
            category: product.category.toLowerCase(),
            gender: product.gender?.toLowerCase(),
            subcategory: product.subcategory.toLowerCase(),
            department: product.department.toLowerCase(),
          };

          if (!map.has(String(url))) {
            map.set(String(url), query);
            arr.push(query);
          }
        }
      }
    }

    if (product.brandSlug) {
      let url = `/men-${product.category}/${product.brandSlug}`.toLowerCase();
      if (!map.has(String(url))) {
        url = `/women-${product.category}/${product.brandSlug}`.toLowerCase();
        if (!map.has(String(url))) {
          url = `/${product.category}/${product.brandSlug}`.toLowerCase();
          let query = {
            url,
            category: product.category.toLowerCase(),
            gender: product.gender?.toLowerCase(),
            brandSlug: product.brandSlug.toLowerCase(),
            department: product.department.toLowerCase(),
          };

          if (!map.has(String(url))) {
            map.set(String(url), query);
            arr.push(query);
          }
        }
      }
    }

    if (product.brandSlug && product.subcategory) {
      let url =
        `/men-${product.category}/${product.subcategory}/${product.brandSlug}`.toLowerCase();
      if (!map.has(String(url))) {
        url =
          `/women-${product.category}/${product.subcategory}/${product.brandSlug}`.toLowerCase();
        if (!map.has(String(url))) {
          url = `/${product.category}/${product.subcategory}/${product.brandSlug}`.toLowerCase();

          let query = {
            url,
            category: product.category.toLowerCase(),
            gender: product.gender?.toLowerCase(),
            subcategory: product.subcategory.toLowerCase(),
            brandSlug: product.brandSlug.toLowerCase(),
            department: product.department.toLowerCase(),
          };

          if (!map.has(String(url))) {
            map.set(String(url), query);
            arr.push(query);
          }
        }
      }
    }
  }

  let a = Papa.unparse(JSON.stringify(arr), {
    delimiter: ",",
    header: true,
    // skipEmptyLines: false,
  });
  fs.writeFileSync(fileStorage.directoryParentPath + "urlCSV.csv", a);

  console.log(JSON.stringify(arr[0]));
  // console.log(
  //   Array.from(map.entries(), ([k, v]) => `\n  ${k}: ${v}`)
  //     .sort()
  //     .join("") + "\n"
  // );

  // arr = [];

  for (let i = 0; i < arr.length; i++) {
    let slugRaw = arr[i].url.split("/");
    let slug = [];
    for (let j = 0; j < slugRaw.length; j++) {
      if (slugRaw[j].length > 0) {
        slug.push(slugRaw[j]);
      }
    }

    let query = {
      category: arr[i].category,
    };

    let str = "";

    if (arr[i].brandSlug && arr[i].brandSlug != "") {
      query.brandSlug = arr[i].brandSlug?.toLowerCase();
      str += arr[i].brandSlug + " ";
    }
    if (arr[i].subcategory && arr[i].subcategory != "") {
      query.subcategory = arr[i].subcategory?.toLowerCase();
      str += arr[i].subcategory + " ";
    }
    if (arr[i].gender && arr[i].gender != "") {
      query.gender = arr[i].gender?.toLowerCase();
      str += arr[i].gender + " ";
    }

    str += arr[i].category + " ";

    // ${arr[i].brandSlug} ${arr[i].brandSlug} ${arr[i].gender} ${arr[i].category}
    let title =
      arr[i].department == "beauty"
        ? `Buy ${str}Products Online | Arktastic`
        : `Buy ${str}Online | Arktastic`;

    let page = await Page.find({ url: arr[i].url });
    if (!page || page.length == 0) {
      let newPage = new Page({
        url: arr[i].url,
        slug: slug,
        name: arr[i].url.split("-").join(" ").split("/").join(" ").trim(),
        metaTitle: title
          .toLowerCase()
          .split(" ")
          .map((word) => {
            return word[0].toUpperCase() + word.substring(1);
          })
          .join(" "),
        metaDescription:
          "Discover Global Shopping Experience Under One Destination. Arktastic Brings Verified Sellers To Shop Across Beauty, Watches, Sunglasses & Sustainable Products.",
        department: arr[i].department,
        isActive: true,
        pageType: "normal",
        redirection: "",
        structure: [
          {
            id: "100",
            settings: {
              type: "fluid",
              label: "",
            },
            styling: {
              main: {
                background: "#ffffff",
                paddingTop: "0px",
                paddingBottom: "0px",
                paddingLeft: "0px",
                paddingRight: "0px",
              },
            },
            rows: [
              {
                id: "1111",
                containerId: "100",
                classes: {},
                styling: {
                  main: {
                    paddingTop: "5px",
                    paddingBottom: "5px",
                    paddingLeft: "0px",
                    paddingRight: "0px",
                    marginTop: "5px",
                    marginBottom: "5px",
                    marginLeft: "0px",
                    marginRight: "0px",
                  },
                },
                settings: {
                  cols: {},
                  type: "regular",
                },
                columns: [
                  {
                    id: "2222222",
                    containerId: "100",
                    rowId: "1111",
                    settings: {
                      type: "",
                    },
                    elements: [
                      {
                        id: "252525252525",
                        columnId: "2222222",
                        rowId: "1111",
                        containerId: "100",
                        element: "Catalogue",
                        styling: {
                          div: {
                            paddingTop: "0px",
                            paddingBottom: "0px",
                            paddingLeft: "0px",
                            paddingRight: "0px",
                          },
                        },
                        content: { query },
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      });
      await newPage.save();
    }
    // if (i == 5) break;
  }
};

const convertPages = async () => {
  let query = { url: "/watches-store", department: "store" };
  let pages = await Page.find(query);

  console.log(pages.length);

  for (let page of pages) {
    for (let container of page.structure) {
      for (let row of container.rows) {
        for (let column of row.columns) {
          for (let el of column.elements) {
            if (el.element === "Image") {
              console.log("IMAGE URL=>", el.content.image.url);
              let url = await s3Controller.customUploadFileToS3(el.content.image.url);
              el.content.image.url = url.url;
              console.log("IMAGE URL=>", el.content.image.url);
            } else if (el.element === "Slider") {
              console.log(el.content.images);
              for (let img of el.content.images) {
                let url = await s3Controller.customUploadFileToS3(img.url);
                img.url = url.url;
                img.public_id = url.public_id;
              }
              console.log(el.content.images);
            }
          }
        }
      }
    }

    console.log(JSON.stringify(page));

    await Page.updateOne(query, {
      $set: page,
    });
    // await page.save();
  }
};

const emailSchedule = async () => {
  const orders = await Order.find({
    paymentApproved: true,
    paymentIntent: { $exists: true, $ne: null },
  })
    .sort({ createdAt: -1 })
    .populate("orderProducts")
    .populate({
      path: "orderProducts",
      model: "OrderProduct",
      populate: {
        path: "products.product",
        model: "Product",
        select: ["name", "brand", "images"],
      },
    })
    .populate({
      path: "orderBy",
      populate: {
        path: "user",
        model: "User",
        select: ["email", "firstName", "lastName", "gender"],
      },
    });

  console.log(orders.length);

  let yellow = [];
  for (let order of orders) {
    let flag = true;
    for (let orderProduct of order.orderProducts) {
      if (orderProduct.orderStatus != "Delivered") {
        flag = false;
      }
    }
    if (flag) {
      yellow.push(order);
    }
  }

  console.log(yellow.length);

  let map = new Map();
  for (let order of yellow) {
    if (order.orderBy == null) continue;

    if (!map.has(String(order.orderBy.id))) {
      map.set(String(order.orderBy.id), order);
    } else {
      console.log(order.orderBy.id);
    }
  }

  console.log(map.size);

  for (const [key, value] of map) {
    console.log(key + " = " + value.createdAt);
  }

  for (const value of map.values()) {
    try {
      let products = [];
      for (let orderProduct of value.orderProducts) {
        products.push(...orderProduct.products);
      }

      if (value.orderBy.user == null) continue;

      const mail = {
        to: value.orderBy.user.email,
        from: "no-reply@arktastic.com",
        subject: `${value.orderBy.user.firstName}, Did we earn your trust?`,
        html: CustomerReviewTemplate(
          value.orderBy.user.firstName,
          products,
          value._id,
          "https://www.arktastic.com"
        ),
      };

      // [mail, singleOrder.orderBy.user.firstName];

      let obj = Email({});

      obj.mail = mail;
      obj.userName = value.orderBy.user.firstName;
      obj.reference = value._id;
      obj.onModel = "Order";

      // extra config & scheduling
      obj.mailType = "REVIEW";
      // days will come from system settings
      obj.scheduledAt = moment(new Date()).add(1, "hour");
      await obj.save();
      // break;
    } catch (error) {
      continue;
    }
  }
};

const generateBrandPages = async () => {
  let products = await Product.find({
    isDraft: false,
    isActive: true,
    // department: "ACCESSORIES",
  }).select(["brandSlug"]);

  console.log(products.length);
  let map = new Map();
  let arr = [];

  for (let product of products) {
    if (product.brandSlug) {
      let url = `/${product.brandSlug}`.toLowerCase();
      let query = {
        url,
        brandSlug: product.brandSlug.toLowerCase(),
      };

      if (!map.has(String(url))) {
        map.set(String(url), query);
        arr.push(query);
      }
    }
  }

  let a = Papa.unparse(JSON.stringify(arr), {
    delimiter: ",",
    header: true,
    // skipEmptyLines: false,
  });
  fs.writeFileSync(fileStorage.directoryParentPath + "brandUrlCSV.csv", a);

  for (let i = 0; i < arr.length; i++) {
    let slugRaw = arr[i].url.split("/");
    let slug = [];
    for (let j = 0; j < slugRaw.length; j++) {
      if (slugRaw[j].length > 0) {
        slug.push(slugRaw[j]);
      }
    }

    let query = {};

    let str = "";

    if (arr[i].brandSlug && arr[i].brandSlug != "") {
      query.brandSlug = arr[i].brandSlug?.toLowerCase();
      str += arr[i].brandSlug + " ";
    }

    // ${arr[i].brandSlug} ${arr[i].brandSlug} ${arr[i].gender} ${arr[i].category}
    let title = `Buy ${str}Products Online | Arktastic`;

    let page = await Page.find({ url: arr[i].url });
    if (!page || page.length == 0) {
      let newPage = new Page({
        url: arr[i].url,
        slug: slug,
        name: arr[i].url.split("-").join(" ").split("/").join(" ").trim(),
        metaTitle: title
          .toLowerCase()
          .split(" ")
          .map((word) => {
            return word[0].toUpperCase() + word.substring(1);
          })
          .join(" "),
        metaDescription:
          "Discover Global Shopping Experience Under One Destination. Arktastic Brings Verified Sellers To Shop Across Beauty, Watches, Sunglasses & Sustainable Products.",
        department: "brand",
        isActive: true,
        pageType: "normal",
        redirection: "",
        structure: [
          {
            id: "100",
            settings: {
              type: "fluid",
              label: "",
            },
            styling: {
              main: {
                background: "#ffffff",
                paddingTop: "0px",
                paddingBottom: "0px",
                paddingLeft: "0px",
                paddingRight: "0px",
              },
            },
            rows: [
              {
                id: "1111",
                containerId: "100",
                classes: {},
                styling: {
                  main: {
                    paddingTop: "5px",
                    paddingBottom: "5px",
                    paddingLeft: "0px",
                    paddingRight: "0px",
                    marginTop: "5px",
                    marginBottom: "5px",
                    marginLeft: "0px",
                    marginRight: "0px",
                  },
                },
                settings: {
                  cols: {},
                  type: "regular",
                },
                columns: [
                  {
                    id: "2222222",
                    containerId: "100",
                    rowId: "1111",
                    settings: {
                      type: "",
                    },
                    elements: [
                      {
                        id: "252525252525",
                        columnId: "2222222",
                        rowId: "1111",
                        containerId: "100",
                        element: "Catalogue",
                        styling: {
                          div: {
                            paddingTop: "0px",
                            paddingBottom: "0px",
                            paddingLeft: "0px",
                            paddingRight: "0px",
                          },
                        },
                        content: { query },
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      });
      await newPage.save();
    }
    // break;
  }
};

const extractOrderData = async function () {
  // let orderProducts = await OrderProduct.find({
  //   paymentReceived: true,
  //   createdAt: { $gte: "2022-04-27T00:00:41.849+00:00" },
  // }).select("products");

  let orderProducts = await OrderProduct.find({
    paymentReceived: true,
    merchant: "6026b181fb8ffa0ac289a7c1",
    processingStatus: ["NOT_PROCESSED", "PARTIALLY_PROCESSED"],
    // Sept 26th to Oct 11th
    createdAt: { $gte: "2022-09-26T00:00:00.849+00:00" },
    // createdAt: { $gte: "2022-09-26T00:00:00.849+00:00", $lte: "2022-06-15T00:00:41.849+00:00" },
  });
  // .populate({
  //   path: "customer",
  //   populate: {
  //     path: "user",
  //     select: ["email", "firstName", "lastName"],
  //   },
  // })
  // .populate("deliverAddress")
  // .populate("products.product", ["name", "category"]);
  // .select(["customer", "deliverAddress"]);

  // console.log(JSON.stringify(orderProducts[0]));

  // let arr1 = [];
  // for (let orderProduct of orderProducts) {
  //   if (!orderProduct.customer || !orderProduct.customer.user) continue;
  //   let obj = {};
  //   obj["name"] =
  //     orderProduct.customer.user.firstName?.toLowerCase() +
  //     " " +
  //     orderProduct.customer.user.lastName?.toLowerCase();
  //   obj["email"] = orderProduct.customer.user.email;
  //   obj["purchaseCount"] = orderProduct.customer.purchaseCount;
  //   obj["phoneNumber"] =
  //     orderProduct.deliverAddress.phoneNumber.countryCode +
  //     " " +
  //     orderProduct.deliverAddress.phoneNumber.number;
  //   obj["product"] = JSON.stringify(orderProduct.products);
  //   arr1.push(obj);
  // }
  // let a1 = Papa.unparse(JSON.stringify(arr1), {
  //   delimiter: ",",
  //   header: true,
  //   skipEmptyLines: false,
  // });
  // fs.writeFileSync(fileStorage.directoryParentPath + "customOrderedProducts.csv", a1);

  console.log(orderProducts.length);

  let map = new Map();
  for (let orderProduct of orderProducts) {
    for (let product of orderProduct.products) {
      if (map.has(String(product.product))) {
        let n = map.get(String(product.product));
        n += product.quantity;
        map.set(String(product.product), n);
      } else {
        map.set(String(product.product), product.quantity);
      }
    }
  }

  console.log(map.size);

  let products = await Product.find({
    _id: [...map.keys()],
    merchant: "6026b181fb8ffa0ac289a7c1",
    // brand: "COSRX",
  }).select(["brand", "name", "gtin", "merchant"]);

  console.log(products.length);

  let set = new Set();
  products.forEach((product) => set.add(String(product.merchant)));
  console.log(set.size);

  let arr = [];
  for (let product of products) {
    // if (product.brand == "COSRX") {
    let obj = {};
    obj["id"] = product.id;
    obj["name"] = product.name;
    obj["gtin"] = product.gtin;
    obj["brand"] = product.brand;
    obj["quantity"] = map.get(String(product._id));
    // console.log(map.get(String(product._id)));
    arr.push(obj);
    // }
  }
  let a = Papa.unparse(JSON.stringify(arr), {
    delimiter: ",",
    header: true,
    skipEmptyLines: false,
  });
  fs.writeFileSync(fileStorage.directoryParentPath + "koreanOrderedProducts.csv", a);
};

const extractProductCustomerData = async function () {
  let products = await Product.find({
    soldCount: { $gt: 0 },
    isActive: true,
    isDraft: false,
  }).select(["name", "slug", "brand", "soldCount"]);

  let arr = [];
  for (let product of products) {
    try {
      let prod = {};

      prod.name = product.name;
      prod.brand = product.brand;
      prod.slug = product.slug;
      prod.soldCount = product.soldCount;

      let orderProducts = await OrderProduct.find({
        "products._id": product._id,
        paymentReceived: true,
      })
        .populate({
          path: "customer",
          populate: {
            path: "user",
            select: ["email", "firstName", "lastName"],
          },
        })
        .populate("deliverAddress");
      // .populate("products.product", ["name", "category"]);
      // .select(["customer", "deliverAddress"]);

      let arr1 = [];
      for (let orderProduct of orderProducts) {
        if (!orderProduct.customer || !orderProduct.customer.user) continue;
        let obj = {};
        obj["name"] =
          orderProduct.customer.user.firstName?.toLowerCase() +
          " " +
          orderProduct.customer.user.lastName?.toLowerCase();
        obj["email"] = orderProduct.customer.user.email;
        obj["phoneNumber"] =
          orderProduct.deliverAddress.phoneNumber.countryCode +
          " " +
          orderProduct.deliverAddress.phoneNumber.number;
        arr1.push(obj);
      }

      if (arr1.length == 0) continue;
      prod.customers = JSON.stringify(arr1);
      arr.push(prod);
    } catch (error) {
      console.error(error);
    }
  }

  let a1 = Papa.unparse(JSON.stringify(arr), {
    delimiter: ",",
    header: true,
    skipEmptyLines: false,
  });
  fs.writeFileSync(fileStorage.directoryParentPath + "productsCustomerData.csv", a1);
};
