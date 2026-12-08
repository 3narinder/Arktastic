// Loading models
const { validationResult } = require("express-validator");
const Review = require("../models/reviewModel.js");
const Customer = require("../models/customerModel.js");
const Product = require("../models/productModel.js");
const OrderProduct = require("../models/orderProductModel.js");

exports.getProductReviewList = async (req, res) => {
  let sort = {};
  let query = {};
  const { productId } = req.params;

  const {
    sortby = "createdAt",
    sortdirection = -1,
    pagenumber = 1,
    pagesize = 5,
    clientside = false,
  } = req.query;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    sort[String(sortby)] = sortdirection;

    query.product = productId;
    if (clientside) {
      query.isEnabled = true;
    }

    const reviews = await Review.find(query)
      .sort(sort)
      .limit(Number(pagesize))
      .skip(pagesize * (pagenumber - 1));

    const totalReviewCount = await Review.countDocuments(query);

    return res.status(200).json({ reviews, totalReviewCount });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting Reviews." });
  }
};

exports.checkForReviewEligibility = async (req, res) => {
  const { productId } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const customerId = await Customer.findOne({ user: req.user.id }).select("_id");

    // check if review exists for this combination
    const review = await Review.findOne({ product: productId, customer: customerId }).select(
      "isEnabled"
    );

    if (review) {
      if (review.isEnabled)
        return res.status(500).json({ msg: "Thanks For Writing Us Your Review" });
      else {
        return res
          .status(500)
          .json({ msg: "Review has been sent for moderation, may take few days to appear." });
      }
    }

    // check if customer has bought this product
    // const orderProduct = await OrderProduct.findOne({
    //   "products.product": productId,
    //   customer: customerId,
    //   paymentReceived: true,
    // }).select("_id");

    // if (!orderProduct) {
    //   return res.status(500).json({ msg: "You must buy this product before review." });
    // }

    return res.status(200).json({ message: "ok." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while checking review eligibility." });
  }
};

exports.getReviewList = async (req, res) => {
  let sort = {};
  let query = {};

  const {
    isenabled,
    sortby = "createdAt",
    sortdirection = -1,
    pagenumber = 1,
    pagesize = 30,
  } = req.query;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    sort[String(sortby)] = sortdirection;

    if (isenabled) query.isEnabled = isenabled;

    const reviews = await Review.find(query)
      .sort(sort)
      .limit(Number(pagesize))
      .skip(pagesize * (pagenumber - 1))
      .populate("product", ["images", "name", "rating", "merchant"])
      .populate({
        path: "customer",
        select: ["user"],
        populate: {
          path: "user",
          model: "User",
          select: ["firstName", "lastName", "email"],
        },
      });

    const totalReviewCount = await Review.countDocuments(query);

    return res.status(200).json({ reviews, totalReviewCount });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting Reviews." });
  }
};

exports.createReview = async (req, res) => {
  const { productId, title, rating, comment, isEnabled = false } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(400).json("Product is not there for this Id.");

    let review = new Review({
      product: productId,
      title,
      rating,
      isEnabled,
    });

    comment && (review.comment = comment);

    if (req.user.role === "ROLE_CUSTOMER") {
      let customerId = await Customer.findOne({ user: req.user.id }).select("_id");
      review.customerName = req.user.firstName + " " + req.user.lastName;
      review.customer = customerId;
      const orderProduct = await OrderProduct.findOne({
        "products.product": productId,
        customer: customerId,
        paymentReceived: true,
      }).select("_id");
      if (orderProduct) review.isVerified = true;
    } else if (req.body.customer) {
      review.customerName = req.body.customer.firstName + " " + req.body.customer.lastName;
      review.customer = req.body.customer.id;
    }

    await review.save();

    if (isEnabled) {
      if (product.numReviews === 0) {
        product.rating = rating;
        product.numReviews = 0;
      } else {
        let ratingMean =
          (product.rating * product.numReviews + Number(rating)) / (product.numReviews + 1);
        product.rating = ratingMean.toFixed(2);
      }
      product.numReviews++;
      await product.save();
    }
    res
      .status(200)
      .json({ message: "Review has been sent for moderation, may take upto 24 hours to appear." });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while adding review." });
  }
};

exports.getReview = async (req, res) => {
  try {
    // Validation

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const review = await Review.findById(req.params.reviewId)
      .populate("product", ["images", "price", "name", "color", "merchant"])
      .populate({
        path: "customer",
        select: ["user"],
        populate: {
          path: "user",
          model: "User",
          select: ["firstName", "lastName", "email"],
        },
      });
    return res.json(review);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error while getting single review." });
  }
};

exports.updateReview = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let review = await Review.findOneAndUpdate(
      { _id: req.params.reviewId },
      {
        $set: req.body,
      }
    );

    if (req.body.isEnabled && !review.isEnabled) {
      const product = await Product.findById(review.product);

      if (product.numReviews === 0) {
        product.rating = review.rating;
        product.numReviews = 0;
      } else {
        let ratingMean =
          (product.rating * product.numReviews + Number(review.rating)) / (product.numReviews + 1);
        product.rating = ratingMean.toFixed(2);
      }
      product.numReviews++;
      await product.save();
    }

    res.json({ msg: "Review updated successfuly." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error Updating category" });
  }
};
