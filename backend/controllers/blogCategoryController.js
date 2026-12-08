// Loading models
const { validationResult } = require("express-validator");
const BlogCategory = require("../models/blogCategoryModel");

exports.create = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    res.json(await new BlogCategory(req.body).save());
  } catch (error) {
    console.error(error);
    res.status(500).send("Blog Category creation failed");
  }
};

exports.list = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    const cats = await BlogCategory.find({}).sort({ name: 1 });

    res.json(cats);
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

    let category = await BlogCategory.findById(req.params.id);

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

    const updated = await BlogCategory.findOneAndUpdate(
      { _id: req.params.id },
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
    console.log(req.params);
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const deleted = await BlogCategory.findOneAndDelete({
      _id: req.params.id,
    });
    res.json(deleted);
  } catch (error) {
    console.error(error);
    res.status(500).send("BlogPost deletion failed");
  }
};
