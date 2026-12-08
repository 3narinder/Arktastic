const { validationResult } = require("express-validator");

// Loading models
const Collection = require("../models/collectionModel.js");
const Product = require("../models/productModel.js");

const Logger = require("../models/loggerModel");

exports.getAllCollections = async (req, res) => {
  try {
    // Validation
    const { type } = req.query;
    let query = {};
    type && (query.collectionType = type);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    const collections = await Collection.find(query).sort({ collectionLocationTag: 1 });
    const totalCollectionCount = await Collection.countDocuments({});

    const response = {
      collections,
      totalCollectionCount,
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting collections." });
  }
};

exports.searchCollections = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }
    let query = req.params.query;

    let result = await Collection.find(
      { $text: { $search: query } },
      { score: { $meta: "textScore" } }
    ).sort({ score: { $meta: "textScore" } });

    return res.status(200).json(result);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting collections." });
  }
};

exports.createCollection = async (req, res) => {
  const {
    name,
    isActive,
    permalink,
    poster,
    collectionType,
    productFilters,
    productSettings,
    posterSettings,
  } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    console.log(req.body);
    let collection = await new Collection({
      name,
      isActive,
      permalink,
      poster,
      collectionType,
      productFilters,
      productSettings,
      posterSettings,
    }).save();

    // // LOGGER
    // await new Logger({
    //   actionType: "Create",
    //   adminId: req.user.id,
    //   message: `Collection created ${name}`,
    //   onModel: "Collection",
    //   items: collection,
    // }).save();

    return res.json(collection);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while creating collection." });
  }
};

exports.getSingleCollection = async (req, res) => {
  const id = req.params.id;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const collection = await Collection.findOne({ _id: id });

    if (collection) {
      new Logger({
        actionType: "Seen",
        adminId: req.user.id,
        items: collection._id,
        message: `Seen Collection ${collection.name}`,
        onModel: "Collection",
      }).save();

      return res.json(collection);
    } else {
      return res.status(404).json({ msg: "Collection not found" });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while reading collection." });
  }
};

exports.updateCollection = async (req, res) => {
  const id = req.params.id;
  const {
    name,
    isActive,
    permalink,
    poster,
    collectionType,
    productFilters,
    productSettings,
    posterSettings,
  } = req.body;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    console.log(posterSettings);
    const updateField = {
      name,
      isActive,
      permalink,
      poster,
      collectionType,
      productFilters,
      productSettings,
      posterSettings,
    };

    const collection = await Collection.findOneAndUpdate(
      { _id: id },
      {
        $set: updateField,
      },
      { new: true }
    );

    // LOGGER
    await new Logger({
      actionType: "Update",
      adminId: req.user.id,
      message: `Collection updated ${name}`,
      onModel: "Collection",
      items: collection,
    }).save();

    return res.json(collection);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while updating collection." });
  }
};

exports.deleteCollection = async (req, res) => {
  const id = req.params.id;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const deletedCollection = await Collection.deleteOne({ _id: id });

    // LOGGER
    await new Logger({
      actionType: "Delete",
      adminId: req.user.id,
      message: `Collection deleted`,
      onModel: "Collection",
      items: id,
    }).save();

    if (deletedCollection) {
      return res.json({ message: "Collection Deleted" });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while deleing collection." });
  }
};

exports.getCollectionBasedOnLocationTag = async (req, res) => {
  const collectionLocationTag = req.params.collectionLocationTag;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const collection = await Collection.findOne({ collectionLocationTag });

    if (collection) {
      return res.json(collection);
    } else {
      return res.status(404).json({ msg: "Collection not found" });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while reading collection." });
  }
};

exports.addProductsToCollection = async (req, res) => {
  let id = req.params.id;
  let { productIds, FiltersApplied } = req.body;
  //TODO:withfilterr
  let query = {};

  try {
    if (!req.body) {
      return res.status(400).json({ msg: "Add any parameter" });
    }
    let collection = await Collection.findById(id);
    !collection && res.status(500).json({ msg: "collection not found" });

    if (!FiltersApplied) {
      query._id = { $in: productIds };
    } else {
      let { mid, brand, draft, tag, status, ...rest } = FiltersApplied;
      brand && (query.brandSlug = brand);
      mid && (query.merchant = mid);
      tag && (query["productTag.name"] = tag.replaceAll("+", " "));

      status &&
        (status === "active"
          ? (query["isActive"] = true)
          : status === "draft" && (query["isActive"] = false));

      if (draft) {
        if (draft === "approved") {
          query["isDraft"] = false;
        } else if (draft !== "all") {
          query["isDraftReason"] = draft;
        }
      }

      query = { ...query, ...rest };
    }

    await Product.updateMany(query, {
      $addToSet: { productCollection: collection._id },
    });

    return res.status(200).json({ msg: "product add to collection successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "error while adding product to collection" });
  }
};

exports.removeProductsFromCollection = async (req, res) => {
  const id = req.params.id;
  const { productIds, FiltersApplied } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const collection = await Collection.findOne({ _id: id });
    if (!collection) {
      return res.status(500).json({ msg: "collection not found" });
    }
    let query = {};

    if (!FiltersApplied) {
      query._id = { $in: productIds };
    } else {
      let { mid, brand, draft, status, tag, ...rest } = FiltersApplied;
      brand && (query.brandSlug = brand);
      mid && (query.merchant = mid);
      tag && (query["productTag.name"] = tag.replaceAll("+", " "));

      status &&
        (status === "active"
          ? (query["isActive"] = true)
          : status === "draft" && (query["isActive"] = false));

      if (draft) {
        if (draft === "approved") {
          query["isDraft"] = false;
        } else if (draft !== "all") {
          query["isDraftReason"] = draft;
        }
      }

      query = { ...query, ...rest };
    }

    await Product.updateMany(query, { $pull: { productCollection: collection._id } });

    //    LOGGER
    // await new Logger({
    //   actionType: "Delete",
    //   adminId: req.user.id,
    //   message: `Product Deleted from Collection`,
    //   onModel: "Collection",
    //   items: id,
    // }).save();

    return res.status(200).json(collection);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while removing Product From Collection." });
  }
};

exports.removeAllProductsFromCollection = async (req, res) => {
  const id = req.params.id;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const collection = await Collection.findOne({ _id: id });
    if (!collection) {
      return res.status(500).json({ msg: "collection not found" });
    }
    await Product.updateMany(
      { productCollection: { $in: id } },
      { $pull: { productCollection: collection._id } }
    );

    await new Logger({
      actionType: "Delete",
      adminId: req.user.id,
      message: `All Products Deleted from Collection`,
      onModel: "Collection",
      items: id,
    }).save();

    return res.status(200).json(collection);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while removing Product From Collection." });
  }
};
