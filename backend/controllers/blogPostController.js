// Loading models
const { validationResult } = require("express-validator");
const BlogPost = require("../models/blogPostModel.js");

exports.create = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    // Todo: give option in dashboard to add fields individually in dashboard.

    const post = await new BlogPost({
      ...req.body,
      featuredImage: {
        url: "https://arktastic.s3.ap-southeast-2.amazonaws.com/local/pages/78169bf2-3815-4e98-a1e3-dbfb0e208358125cc149caa576ddb3a7242e.jpeg",
      },
    }).save();

    res.json(post);
  } catch (error) {
    console.error(error);
    res.status(500).send("Blog Post creation failed");
  }
};

exports.list = async (req, res) => {
  const {
    sortby = "createdAt",
    sortdirection = "desc",
    pagenumber = 1,
    pagesize = 20,
    category,
    includedraft,
  } = req.query;

  let sort = {};
  let query = {};

  !includedraft && (query["isActive"] = true);

  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    if (category) {
      query.category = category;
    }
    sort[String(sortby)] = sortdirection;

    const post = await BlogPost.find(query)
      .select(["featuredImage", "description", "category", "name", "createdAt", "_id", "slug"])
      .sort(sort)
      .limit(Number(pagesize))
      .skip(pagesize * (pagenumber - 1));

    res.json(post);
  } catch (error) {
    console.error(error);
    res.status(500).send("Fetching Blog list failed");
  }
};

exports.read = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let post = await BlogPost.findById(req.params.id);
    if (!post) return res.status(404).json({ msg: "No Blog post found." });
    res.json(post);
  } catch (error) {
    console.error(error);
    res.status(500).send("Fetching single Category failed");
  }
};

exports.readBySlug = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let post = await BlogPost.findOneAndUpdate(
      { slug: req.params.slug },
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!post) return res.status(404).json({ msg: "No Blog post found." });
    res.json(post);
  } catch (error) {
    console.error(error);
    res.status(500).send("Fetching single Blog Post failed");
  }
};

exports.update = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const updated = await BlogPost.findOneAndUpdate(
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
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const deleted = await BlogPost.findOneAndDelete({
      _id: req.params.id,
    });
    res.json(deleted);
  } catch (error) {
    console.error(error);
    res.status(500).send("BlogPost deletion failed");
  }
};

exports.generateSitemap = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    res
      .status(200)
      .json(await BlogPost.find({ isActive: true }).select(["_id", "slug", "category"]));
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting all posts." });
  }
};
