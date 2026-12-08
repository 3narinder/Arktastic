// Loading models
const { validationResult } = require("express-validator");
const mongoose = require("mongoose");
const { isEmptyObj } = require("../utils/helpers");
const Product = require("../models/productModel");
const Merchant = require("../models/merchantModel.js");
const Category = require("../models/categoryModel");
const Collection = require("../models/collectionModel.js");

const role = require("../middleware/roles");
const { addReport } = require("./reportController");

// FACET LOGIC
const getFacet = (string, type, genMatch = {}) => {
  let output = [];

  if (type === "bucket") {
    output.push({
      $bucketAuto: {
        groupBy: `$${string}`,
        buckets: 5,
      },
    });
  } else if (string == "sizes.name") {
    output.push(
      { $unwind: "$sizes" },
      {
        $group: {
          _id: "$sizes.name",
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1, _id: -1 } }
    );
  } else {
    output.push(
      {
        $group: {
          _id: `$${string}`,
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1, _id: -1 } }
    );
  }

  if (!isEmptyObj(genMatch)) {
    output.unshift({ $match: genMatch });
  }
  return output;
};

const populateFilters = async (query, loop, search) => {
  let generateFacets = {
    query: {},
    facets: {},
    specialFacets: {},
  };

  // Generating facets for all filters
  for (let item of loop) {
    // removed from query while creating filters to enable muti select
    if (item !== "gender" && query[item]) {
      if (item !== "gender") {
        let { [item]: remove, ...rest } = query;

        delete rest["$text"];
        generateFacets.specialFacets[item.replace(".", "")] = getFacet(
          item,
          item == "price" ? "bucket" : "general",
          rest
        );
      }
    } else {
      // added in query while creating filters
      generateFacets.query = query;
      generateFacets.facets[item.replace(".", "")] = getFacet(
        item,
        item == "price" ? "bucket" : "general",
        null
      );
    }
  }

  // Regular facets
  let filters_all = await Product.aggregate([
    { $match: generateFacets.query },
    {
      $facet: generateFacets.facets,
    },
  ]);

  // Selected facets
  let filters_specials;
  let aggregateSpecials = [
    {
      $facet: generateFacets.specialFacets,
    },
  ];

  // Search results imrovements
  // Add seach on Parent level to improve results
  query["$text"] &&
    aggregateSpecials.unshift({ $match: { $text: { $search: search } } });

  if (!isEmptyObj(generateFacets.specialFacets)) {
    filters_specials = await Product.aggregate(aggregateSpecials);
  }

  return (filters = {
    ...(filters_specials && filters_specials[0]),
    ...filters_all[0],
  });
};

exports.searchProducts = async (req, res) => {
  let { search, gender } = req.query;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    let query = { isActive: true, isDraft: false };
    search?.includes("men") && (gender = "men");
    search?.includes("women") && (gender = "women");

    search && (query["$text"] = { $search: search });
    gender && (query["gender"] = gender.toUpperCase());

    let products = await Product.aggregate([
      { $match: query },
      { $sort: { score: { $meta: "textScore" } } },
      { $limit: 4 },
      {
        $project: {
          _id: 1,
          name: 1,
          brand: 1,
          price: 1,
          images: 1,
          size_names: 1,
          rating: 1,
          mrp: 1,
          slug: 1,
          productTag: 1,
          // p_tag: 1,
          score: { $meta: "textScore" },
        },
      },
    ]);

    addReport(
      "SearchMetrics",
      search,
      { results: products.length || 0 },
      { "metrics.count": 1 }
    );

    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Products not found" });
  }
};

exports.getDashboardProducts = async (req, res) => {
  let {
    search,
    gender,
    brandSlug,
    collection,
    department,
    category,
    type,
    // pricemin,
    // pricemax,
    sortby = "createdAt",
    sortdir = 1,
    pagenumber = 1,
    subcategory,
    strap,
    skin,
    style,
    merchant,
    draft,
    routine,
    status,
    league,
    tag,
    pagesize = 30,
    ingredient,
    sizename,
    productcategory,
    producttype,
    gtin,
    isUnlimitedStock,
    lookup,
  } = req.query;
  try {
    // TODO
    // Price MIN TO DO
    // pricemin && (query.price = { $gte: Number(pricemin), $lte: Number(pricemax) });

    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    // sort
    let sort = {};
    sort[String(sortby)] = Number(sortdir);

    // query
    let query = {};

    let adminCall = false;

    // if merchant is coming from query
    // then make adminCall to true
    if (merchant || lookup) {
      adminCall = true;
    }
    // if role is merchant fill merchant
    if (req.user.role === role.ROLES.Merchant)
      merchant = (await Merchant.findOne({ user: req.user.id }).select("_id"))
        ._id;

    // QUERY BUILDING
    department && (query.department = department.toUpperCase());
    routine && (query.routine = mongoose.Types.ObjectId(routine));
    type && (query.productType = type.toUpperCase());
    gender && (query.gender = gender.toUpperCase());
    category && (query.category = category.toUpperCase());
    tag && (query["productTag.name"] = tag);
    subcategory && (query.subcategory = subcategory);
    gtin && (query.gtin = gtin);
    collection && (query.productCollection = collection);
    brandSlug && (query.brandSlug = { $in: brandSlug.split(",") });
    strap && (query["articleAttributes.strap"] = strap);
    skin && (query["articleAttributes.skin"] = skin);
    style && (query["articleAttributes.style"] = style);
    ingredient && (query["articleAttributes.keyIngredient"] = ingredient);
    productcategory &&
      (query["articleAttributes.productCategory"] = productcategory);
    producttype && (query["articleAttributes.productType"] = producttype);
    isUnlimitedStock &&
      isUnlimitedStock === "true" &&
      (query.isUnlimitedStock = true);

    // adding search to query
    search && (query["$text"] = { $search: search });

    // DASHBOARD SPECIALS
    merchant && (query.merchant = mongoose.Types.ObjectId(merchant));
    league && (query.league = league.toUpperCase());

    // ROLE BASED DRAFT AND ACTIVE CHECKS
    if (adminCall && draft === "approved") {
      query["isDraft"] = false;
    } else {
      draft !== "all" && draft && (query["isDraftReason"] = draft);
    }
    status !== "all" &&
      status &&
      (query["isActive"] = status === "draft" ? false : true);

    console.log(query);
    let productsAggregate = [
      {
        $match: query,
      },
      { $skip: Number(pagesize) * (Number(pagenumber) - 1) },
      { $limit: Number(pagesize) },
      {
        $project: {
          _id: 1,
          name: 1,
          brand: 1,
          gender: 1,
          department: 1,
          category: 1,
          price: 1,
          images: 1,
          rating: 1,
          // productCollection: 1,
          productTag: 1,
          size_names: 1,
          sizes: 1,
          productType: 1,
          counter: 1,
          createdAt: 1,
          merchant: 1,
          rawPrice: 1,
          originalPrice: 1,
          mrp: 1,
          productSku: 1,
          isActive: 1,
          isDraft: 1,
          isDraftReason: 1,
          isActiveFalseDate: 1,
          isUnlimitedStock: 1,
          description: 1,
          updatedAt: 1,
          totalStockCount: 1,
          soldCount: 1,
          // league: 1,
          score: { $meta: "textScore" },
        },
      },
    ];

    // search sort addition
    search &&
      sortby &&
      sortby !== "createdAt" &&
      productsAggregate.splice(1, 0, {
        $sort: { score: { $meta: "textScore" } },
      });

    search
      ? productsAggregate.splice(1, 0, {
          $sort: { score: { $meta: "textScore" } },
        })
      : productsAggregate.splice(1, 0, { $sort: sort });

    !search &&
      delete productsAggregate[productsAggregate.length - 1]["$project"].score;

    // products aggregation
    let products = await Product.aggregate(productsAggregate);

    let totalProducts = await Product.countDocuments(query);

    // FACETS
    let loop = [
      "department",
      "category",
      "brandSlug",
      "price",
      "productTag.name",
    ];

    if (query["department"] || query["search"]) {
      loop.push("subcategory");
    }
    if (query?.category == "WATCHES") {
      loop.push("articleAttributes.strap");
    }
    if (query["$text"] || query.brandSlug) {
      loop.push("articleAttributes.skinType");
      // loop.push("articleAttributes.keyIngredient");
      loop.push("articleAttributes.strap");
      loop.push("articleAttributes.productCategory");
      loop.push("articleAttributes.productType");
    }
    if (query?.department == "HEALTH-AND-BEAUTY") {
      loop.push("articleAttributes.skinType");
      loop.push("articleAttributes.keyIngredient");
      loop.push("articleAttributes.productCategory");
      loop.push("articleAttributes.productType");
    }

    await populateFilters(query, loop, search);
    return res.status(200).json({ products, totalProducts, filters });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting products" });
  }
};

exports.getAllProducts = async (req, res) => {
  let {
    q,
    gender,
    brandSlug,
    department,
    category,
    sizes,
    type,
    pricemin,
    pricemax,
    sortby = "counter",
    sortdirection = -1,
    page = 1,
    subcategory,
    pagesize,
    productTagname,
  } = req.query;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    // sort
    let sort = {};
    sort[String(sortby)] = Number(sortdirection);

    // query
    let query = {
      isDraft: false,
      isActive: true,
    };
    // Handling Collections
    // let collectionId;
    // collection &&
    //   (collectionId = await Collection.findOne({ permalink: collection }).select("_id"));

    department && (query.department = department.toUpperCase());
    type && (query.productType = type.toUpperCase());

    gender && (query.gender = gender.toUpperCase());
    category && (query.category = category.toUpperCase());
    productTagname && (query["productTag.name"] = productTagname);
    subcategory && (query.subcategory = subcategory);

    pricemin &&
      (query.price = { $gte: Number(pricemin), $lte: Number(pricemax) });
    brandSlug && (query.brandSlug = { $in: brandSlug.split(",") });
    sizes && (query["sizes.name"] = { $in: sizes.split(",") });

    q && (query["$text"] = { $search: q });
    let categoryDb;

    if (category) {
      categoryDb = await Category.findOne({ slug: category });
      //  ----------------- Temporary fix for department ------------------
      // issue without department category not working properly
      // query["department"] = categoryDb.parent.toUpperCase();
    }

    Object.keys(req.query).forEach((key) => {
      if (key.startsWith("filter_")) {
        query[`articleAttributes.${key.replace("filter_", "")}`] =
          req.query[key];
      }
    });

    // adding search to query
    const pageSize = parseInt(pagesize) || 32;
    let productsAggregate = [
      {
        $match: query,
      },

      { $skip: pageSize * (page - 1) },
      { $limit: pageSize },
      {
        $project: {
          _id: 1,
          name: 1,
          brand: 1,
          price: 1,
          images: 1,
          size_names: 1,
          category: 1,
          rating: 1,
          mrp: 1,
          slug: 1,
          productTag: 1,
          // p_tag: 1,

          // score: { $meta: "textScore" },
        },
      },
    ];

    // search sort addition
    // search sort addition
    q &&
      sortby &&
      sortby !== "counter" &&
      productsAggregate.splice(1, 0, {
        $sort: { score: { $meta: "textScore" } },
        $sort: sort,
      });

    q
      ? productsAggregate.splice(1, 0, {
          $sort: { score: { $meta: "textScore" } },
        })
      : productsAggregate.splice(1, 0, { $sort: sort });

    !q &&
      delete productsAggregate[productsAggregate.length - 1]["$project"].score;

    // products aggregation
    let products = await Product.aggregate(productsAggregate);

    // FACETS
    let loop = [
      "gender",
      "subcategory",
      "brandSlug",
      "price",
      "productTag.name",
      "sizes.name",
    ];
    q?.length > 0 && loop.unshift("category");
    department?.length > 0 && loop.unshift("category");
    brandSlug?.length > 0 && !category && loop.unshift("category");

    // if (query["department"] || query["search"]) {
    //   loop.push("subcategory");
    // }
    if (category) {
      if (categoryDb) {
        if (typeof categoryDb.primaryFields != "undefined") {
          Object.keys(categoryDb.primaryFields).map((key) => {
            loop.push(`articleAttributes.${key}`);
          });
        }
      }
    }

    //  -------- will add primaryFields in brands later on for special brand pages

    // --------- only hardcoded part for search
    if (query["$text"]) {
      loop.push("articleAttributes.skinType");
      loop.push("articleAttributes.strap");
      loop.push("articleAttributes.productType");
      loop.push("articleAttributes.frameShape");
      loop.push("articleAttributes.frameType");
      loop.push("articleAttributes.lensEffect");
    }

    await populateFilters(query, loop, q);
    let totalProducts = await Product.countDocuments(query);
    res.status(200).json({ products, totalProducts, filters });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Products not found" });
  }
};

// exports.getProductsSigma = async (req, res) => {
//   let { q, pagesize = 20, page = 1 } = req.query;
//   try {
//     // Validation
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json(errors.array()[0]);
//     }

//     // query
//     let query = {
//       isDraft: false,
//       isActive: true,
//     };

//     q && (query["$text"] = { $search: q });

//     // adding search to query
//     const pageSize = parseInt(pagesize);

//     let productsAggregate = [
//       {
//         $match: query,
//       },

//       { $skip: pageSize * (page - 1) },
//       { $limit: pageSize },
//       {
//         $project: {
//           _id: 1,
//           name: 1,
//           images: 1,
//           category: 1,
//           price: 1,
//           description: 1,
//           score: 1,
//         },
//       },
//       { $sort: { score: { $meta: "textScore" } } },
//     ];

//     // products aggregation
//     let products = await Product.aggregate(productsAggregate);

//     let totalProducts = await Product.countDocuments(query);
//     res.status(200).json({ products, totalProducts });
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({ msg: "Products not found" });
//   }
// };

exports.seoProducts = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    res
      .status(200)
      .json(
        await Product.find({ isDraft: false, isActive: true }).select("slug")
      );
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Products not found" });
  }
};
