// Loading models
const { validationResult } = require("express-validator");

const Product = require("../models/productModel.js");
const Department = require("../models/departmentModel.js");
const Category = require("../models/categoryModel.js");

exports.create = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const { name } = req.body;
    let department = await Department.findOne({ name });
    if (department) {
      return res.status(400).json({ msg: "This Department Already Exists" });
    } else {
      res.json(await new Department({ name }).save());
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error creating department" });
  }
};

exports.list = async (req, res) => {
  try {
    const departmentList = await Department.find({}).sort({ createdAt: 1 });
    res.json(departmentList);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error generating department" });
  }
};

exports.listCategories = async (req, res) => {
  try {
    const categories = await Category.find({ parent: req.params.slug }).sort({ createdAt: 1 });
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error generating department" });
  }
};

exports.searchDepartment = async (req, res) => {
  let { string } = req.params;
  // string = string.split(" ").join("-");
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    let department = await Department.find({ name: { $regex: string, $options: "i" } }).limit(10);

    return res.status(200).json(department);
  } catch (error) {
    console.error(error);
    res.status(500).send("department search failed");
  }
};

exports.read = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let department = await Department.findOne({ slug: req.params.slug }).exec();
    // res.json(department);
    const products = await Product.find({ department }).populate("department").exec();

    res.json({
      department,
      products,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error generating department and products" });
  }
};

exports.update = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const { name } = req.body;
    const updated = await Department.findOneAndUpdate(
      { slug: req.params.slug },
      { name },
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error Updating department" });
  }
};

exports.remove = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const deleted = await Department.findOneAndDelete({ slug: req.params.slug });
    res.json(deleted);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error removing department" });
  }
};
