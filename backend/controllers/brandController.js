// Loading models
const { validationResult } = require("express-validator");
const Brand = require("../models/brandModel");
const Product = require("../models/productModel");
const Merchant = require("../models/merchantModel");
const Logger = require("../models/loggerModel");

exports.brandslist = async (req, res) => {
  let { string, brandtype, department } = req.query;
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }
    let searchq = { isActive: true };

    string && (searchq.name = { $regex: string, $options: "i" });

    brandtype && (searchq.brandType = brandtype.toUpperCase());
    department && (searchq.brandCategories = department);

    let brands = await Brand.find(searchq).sort({ name: "asc" });

    return res.json(brands);
  } catch (error) {
    console.error(error);
    res.status(500).send("Brands list fetch failed");
  }
};
exports.SingleBrand = async (req, res) => {
  const { name } = req.params;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    // console.log(name.toLowerCase().split(" ").join("-").replace(/[`~!@#$%^&*()_|+\=?;:'",.<>\{\}\[\]\\\/]/gi, ''))
    const brand = await Brand.findOne({ slug: name });

    return res.status(200).json(brand);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting single brand." });
  }
};

// admin
exports.adminBrandsCreate = async (req, res) => {
  const { name, brandType, brandCategories, image, poster, description, isActive } = req.body;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let brandBody = new Brand({
      name,
      brandType,
      brandCategories,
      image,
      poster,
      description,
      isActive,
    });
    let brand = await brandBody.save();
    // LOGGER
    await new Logger({
      actionType: "Create",
      adminId: req.user.id,
      message: `Brand is created ${name}, ${brandType}`,
      onModel: "Brand",
      items: brand,
    }).save();
    return res.status(200).json({ message: "brand added" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while creating brand." });
  }
};

exports.getAllBrands = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let brands = await Brand.find().sort({ name: 1 });

    return res.status(200).json(brands);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting brands." });
  }
};

exports.adminBrandsList = async (req, res) => {
  let sort = {};

  const {
    sortby = "createdAt",
    type,
    name,
    sortdirection = -1,
    pagenumber = 1,
    pagesize = 50,
  } = req.query;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    sort[String(sortby)] = sortdirection;
    let brands;
    let finalq = {};

    type && (finalq.brandType = type);

    if (name) {
      brands = await Brand.find({ slug: { $regex: name, $options: "i" } })
        .sort(sort)
        .limit(Number(pagesize))
        .skip(pagesize * (pagenumber - 1));
    } else {
      brands = await Brand.find(finalq)
        .sort(sort)
        .limit(Number(pagesize))
        .skip(pagesize * (pagenumber - 1));
    }
    //  console.log(brands);
    const totalBrandCount = await Brand.countDocuments();

    return res.status(200).json({ brands, totalBrandCount });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting brands." });
  }
};

exports.adminBrandUpdate = async (req, res) => {
  let { id } = req.params;
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    let brand = await Brand.findById(id);

    //Delete all products associated with the brand
    // if(req.body.isActive == false && req.body.isActive !== brand.isActive ){
    //     await Product.deleteMany(
    //       {brandSlug: brand.slug},
    //     )
    // }

    if (brand.brandType !== req.body.brandType) {
      await Product.updateMany(
        { brandSlug: brand.slug },
        {
          productType: req.body.brandType,
        }
      );
    }

    brand = await Brand.findOneAndUpdate(
      { _id: id },
      {
        $set: req.body,
      },
      {
        upsert: true,
        new: true,
      }
    );
    // LOGGER
    await new Logger({
      actionType: "Update",
      adminId: req.user.id,
      message: `Brand is updated ${req.body.name}, ${req.body.brandType}`,
      onModel: "Brand",
      items: brand,
    }).save();
    return res.json(brand);
  } catch (error) {
    console.error(error);
    res.status(500).send("Brand Update failed");
  }
};

exports.adminBrandSingle = async (req, res) => {
  const { id } = req.params;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const brand = await Brand.findById(id);

    return res.status(200).json(brand);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting single brand." });
  }
};

// MERCHANTS
exports.searchBrandByName = async (req, res) => {
  let { string } = req.params;
  string = string.split(" ").join("-");
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    let brand = await Brand.findOne({ slug: { $regex: string, $options: "i" } });

    return res.json(brand);
  } catch (error) {
    console.error(error);
    res.status(500).send("Brand search failed");
  }
};

exports.searchMultipleBrandByName = async (req, res) => {
  let { string } = req.params;
  // string = string.split(" ").join("-");
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    let brand = await Brand.find({ name: { $regex: string, $options: "i" } }).limit(10);

    return res.json(brand);
  } catch (error) {
    console.error(error);
    res.status(500).send("Brand search failed");
  }
};

exports.addToMerchant = async (req, res) => {
  const mid = req.params.id;
  const { brandSlug, brandId, cutAmount } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let checkbrand = await Brand.findOne({ slug: brandSlug });
    if (!checkbrand) {
      return res.status(400).json({ msg: "This brand does not exist in database" });
    }
    const merchant = await Merchant.findById(mid);
    if (!merchant) {
      return res.status(400).json({ msg: "no merchant found" });
    }

    let found = merchant.brands.find((brand, index) => {
      if (brand.brandSlug == brandSlug) return true;
    });
    if (found) {
      res.status(400).json({ msg: "The brand already exist" });
    } else {
      const newBrand = {
        brandSlug: brandSlug.toLowerCase().trim(),
        brandId,
        cutAmount,
      };
      // LOGGER
      await new Logger({
        actionType: "Update",
        adminId: req.user.id,
        message: `Added ${brandSlug} brand in ${mid}`,
        onModel: "Merchant",
        items: mid,
      }).save();
      merchant.brands.unshift(newBrand);
      return res.json(await merchant.save());
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while adding brand to merchant" });
  }
};

exports.removeFromMerchant = async (req, res) => {
  const mid = req.params.id;
  const { brandId } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const updatedMerchant = await Merchant.findOneAndUpdate(
      { _id: mid },
      { $pull: { brands: { _id: brandId } } },
      { new: true }
    ).populate("brands.brandId");
    // LOGGER
    await new Logger({
      actionType: "Delete",
      adminId: req.user.id,
      message: `Deleted ${brandId} brand from ${mid}`,
      onModel: "Merchant",
      items: mid,
    }).save();
    return res.json(updatedMerchant);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error remove brand from merchant" });
  }
};

exports.updateBrandsAccordingToProducts = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const products = await Product.find({ isActive: true, isDraft: false }).select(
      "category brandSlug"
    );
    const brands = await Brand.find({});
    const brandsMap = new Map();
    let valueSet;

    for (let product of products) {
      if (brandsMap.has(String(product.brandSlug))) {
        valueSet = brandsMap.get(String(product.brandSlug));
      } else {
        valueSet = new Set();
      }
      valueSet.add(product.category);
      brandsMap.set(String(product.brandSlug), valueSet);
    }

    for (let brand of brands) {
      if (brandsMap.has(String(brand.slug))) {
        brand.brandCategories = [...brandsMap.get(String(brand.slug))];
        brand.isActive = true;
      } else {
        brand.isActive = false;
      }
      await brand.save();
    }
    return res.json({ msg: "Done" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while updating brands." });
  }
};

exports.removeBrand = async (req, res) => {
  try {
    const { id } = req.params;

    const brand = await Brand.findById(id).select(["slug", "_id"]);
    if (!brand) return res.json({ msg: "no brand found" });

    await Merchant.updateMany(
      { "brands.brandId": id },
      { $pull: { brands: { brandId: id } } },
      { new: true }
    );

    await Brand.findByIdAndDelete(id);

    return res.json({ msg: "brand removed succesfully from all merchants" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while removing brand." });
  }
};
