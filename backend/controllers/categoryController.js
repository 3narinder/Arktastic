// Loading models
const { validationResult } = require("express-validator");
const Category = require("../models/categoryModel.js");

exports.create = async (req, res) => {
  const { name, parent, primaryFields, additionalFields } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    // Todo: give option in dashboard to add fields individually in dashboard.
    const category = await new Category({
      name,
      parent,
      primaryFields,
      additionalFields,
    }).save();
    res.json(category);
  } catch (error) {
    console.error(error);
    res.status(500).send("Category creation failed");
  }
};

exports.list = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    const category = await Category.find({}).sort({ name: 1 });

    res.json(category);
  } catch (error) {
    console.error(error);
    res.status(500).send("Fetching Category list failed");
  }
};

exports.read = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let category = await Category.findOne({ slug: req.params.slug });

    res.json(category);
  } catch (error) {
    console.error(error);
    res.status(500).send("Fetching single Category failed");
  }
};

exports.update = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const updated = await Category.findOneAndUpdate(
      { slug: req.params.slug },
      { $set: req.body },
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).send("Category updation failed");
  }
};

exports.remove = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const deleted = await Category.findOneAndDelete({
      slug: req.params.slug,
    });
    res.json(deleted);
  } catch (error) {
    console.error(error);
    res.status(500).send("Category deletion failed");
  }
};

exports.search = async (req, res) => {
  let { string } = req.params;

  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }
    console.log(string);
    let sub = await Category.aggregate([
      { $match: { $text: { $search: string } } },
      { $sort: { score: { $meta: "textScore" } } },
      { $limit: 4 },
      {
        $project: {
          _id: 1,
          name: 1,
          slug: 1,
          parent: 1,
          primaryFields: 1,
          additionalFields: 1,
          score: { $meta: "textScore" },
        },
      },
    ]);

    return res.json(sub);
  } catch (error) {
    console.error(error);
    res.status(500).send("Category search failed");
  }
};
