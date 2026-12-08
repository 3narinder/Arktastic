// Loading models
const { validationResult } = require("express-validator");
const OfferTag = require("../models/offerTagsModel");
const Product = require("../models/productModel.js");
// const Logger = require("../models/loggerModel");

exports.createTag = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    let offerTag = new OfferTag(req.body);
    res.status(201).json(await offerTag.save());
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error creating tag" });
  }
};

exports.listTags = async (req, res) => {
  try {
    res.json(await OfferTag.find({ createdAt: -1 }));
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error generating tags" });
  }
};

exports.readTag = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    res.json(await OfferTag.findById(req.params.id));
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error getting tag" });
  }
};

exports.removeProductTagAndDeleteTag = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    const offerTag = await OfferTag.findById(req.params.id);
    if (!offerTag) {
      res.status(500).json({ msg: "offer tag not found" });
    }
    await Product.updateMany({ "productTag.name": offerTag.name }, [
      {
        $set: {
          productTag: null,
          price: "$originalPrice",
        },
      },
    ]);
    res.json(await OfferTag.findByIdAndDelete(req.params.id));
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error removing category" });
  }
};

//--------------------NEW------------//

exports.addTagtoProducts = async (req, res) => {
  const id = req.params.id;
  let { productIds, offerTagExclude, FiltersApplied } = req.body;
  let query = {};
  try {
    if (!req.body) {
      return res.status(400).json({ msg: "Add any parameter" });
    }

    let offerTag = await OfferTag.findById(id);
    !offerTag && res.status(500).json({ msg: "OfferTag not found" });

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
    if (offerTagExclude) {
      query["productTag.name"] = { $nin: offerTagExclude };
    }

    if (offerTag.tagType === "SALE") {
      await Product.updateMany(query, [
        {
          $set: {
            productTag: offerTag,
            price: {
              $round: [
                {
                  $multiply: [
                    { $subtract: [1, offerTag.decreasePercentage] },
                    `$${offerTag?.decreaseField}`,
                  ],
                },
                2,
              ],
            },
          },
        },
      ]);
    } else {
      await Product.updateMany(query, [
        {
          $set: {
            price: "$originalPrice",
            productTag: offerTag,
          },
        },
      ]);
    }

    return res.status(200).json(offerTag);
    // await new Logger({
    //   actionType: "Delete",
    //   adminId: req.user.id,
    //   message: `OfferTag Added in Multiple Product`,
    //   onModel: "offerTag",
    //   items: id,
    // }).save();
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "error while adding offer tag to products" });
  }
};

exports.removeTagFromProducts = async (req, res) => {
  const id = req.params.id;
  const { productIds, FiltersApplied } = req.body;
  try {
    let query = {};
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let offerTag = await OfferTag.findById(id);
    !offerTag && res.status(500).json({ msg: "OfferTag not found" });

    if (!FiltersApplied) {
      query._id = productIds;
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

    await Product.updateMany(query, [
      {
        $set: {
          productTag: null,
          price: "$originalPrice",
        },
      },
    ]);

    res.status(200).json({ msg: "offerTag Products updated" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error while removing Tags From Products." });
  }
};

exports.removeTagFromAllProducts = async (req, res) => {
  const id = req.params.id;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let offerTag = await OfferTag.findById(id);
    !offerTag && res.status(500).json({ msg: "OfferTag not found" });

    await Product.updateMany({ "productTag._id": offerTag._id }, [
      {
        $set: {
          productTag: null,
          price: "$originalPrice",
        },
      },
    ]);

    return res.status(200).json(offerTag);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while removing Product From Collection." });
  }
};

exports.updateTagsAndProductsTag = async (req, res) => {
  const id = req.params.id;
  // const { data } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let offerTag = await OfferTag.findByIdAndUpdate(id, { $set: req.body }, { new: true });
    !offerTag && res.status(500).json({ msg: "OfferTag not found" });

    if (offerTag.tagType === "SALE") {
      await Product.updateMany({ "productTag._id": offerTag._id }, [
        {
          $set: {
            productTag: offerTag,
            price: {
              $round: [
                {
                  $multiply: [
                    { $subtract: [1, offerTag.decreasePercentage] },
                    `$${offerTag?.decreaseField}`,
                  ],
                },
                2,
              ],
            },
          },
        },
      ]);
    } else {
      await Product.updateMany({ "productTag._id": offerTag._id }, [
        {
          $set: {
            price: "$originalPrice",
            productTag: offerTag,
          },
        },
      ]);
    }

    return res.status(200).json("ok");
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while Updating Product From Tag Update." });
  }
};
