// Loading models
const { validationResult } = require("express-validator");
const moment = require("moment");
const Coupon = require("../models/couponModel.js");
const Customer = require("../models/customerModel.js");
const Order = require("../models/orderModel.js");
const sgMail = require("@sendgrid/mail");
const { customerGiftCardTemplate } = require("../constants/mails.js");
const User = require("../models/userModel");

exports.create = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    if (req.body.couponType == "GIFT_CARD") {
      req.body.name = Math.random().toString(20).substr(2, 8);
    }

    let coupon = await Coupon.findOne({ name: req.body.name });
    if (coupon) {
      return res.status(400).json({ msg: "Coupon Already Exists" });
    }

    res.json(await new Coupon(req.body).save());
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error creating coupon" });
  }
};

exports.list = async (req, res) => {
  const { pagenumber = 1, pagesize = 30 } = req.query;
  try {
    const couponList = await Coupon.find()
      .sort({ createdAt: 1 })
      .limit(Number(pagesize))
      .skip(pagesize * (pagenumber - 1));

    const totalCouponCount = await Coupon.countDocuments({});
    res.json({
      couponList,
      totalCouponCount,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error getting coupons" });
  }
};

exports.applyTempCartCoupon = async (coupon, cart, errors, newlyApplied) => {
  try {
    const isValidCoupon = await Coupon.findOne({ name: coupon.toUpperCase() });

    if (isValidCoupon === null) {
      errors.push("Invalid coupon code");
      if (!newlyApplied) {
        cart.coupon = undefined;
        cart.couponMessage = undefined;
        cart.discounted = 0;
      }
      return;
    }

    if (moment(isValidCoupon.startDate).diff(moment(new Date()), "days") > 0) {
      errors.push("coupon is not activated yet");
      if (!newlyApplied) {
        cart.coupon = undefined;
        cart.couponMessage = undefined;
        cart.discounted = 0;
      }
      return;
    }

    if (moment(isValidCoupon.expiryDate).diff(moment(new Date()), "days") <= 0) {
      errors.push("coupon has been expired");
      if (!newlyApplied) {
        cart.coupon = undefined;
        cart.couponMessage = undefined;
        cart.discounted = 0;
      }
      return;
    }

    if (isValidCoupon.couponType === "GIFT_CARD") {
      errors.push("Invalid coupon code");
      if (!newlyApplied) {
        cart.coupon = undefined;
        cart.couponMessage = undefined;
        cart.discounted = 0;
      }
      return;
    }

    if (cart.cartTotal < isValidCoupon.minCartAmount) {
      errors.push(`You must have ${isValidCoupon.minCartAmount} AUD in cart to use this coupon`);
      if (!newlyApplied) {
        cart.coupon = undefined;
        cart.couponMessage = undefined;
        cart.discounted = 0;
      }
      return;
    }

    let discount, afterCouponPrice;
    if (isValidCoupon.couponType === "PERCENTAGE") {
      // percentage
      discount = (cart.cartTotal * isValidCoupon.discountPercentage) / 100;
    } else if (isValidCoupon.couponType === "FLAT" || isValidCoupon.couponType === "GIFT_CARD") {
      // FLAT calculate
      discount = isValidCoupon.discountAmount;
    } else {
      // invalid coupon type
      errors.push("Not a valid coupon type");
      return;
    }

    // calculation for discount price
    discount > isValidCoupon.allowedMaxDiscount && (discount = isValidCoupon.allowedMaxDiscount);
    afterCouponPrice = (cart.cartTotal - discount).toFixed(2);

    cart.cartTotal = afterCouponPrice;

    cart.coupon = isValidCoupon.name;
    cart.couponMessage = isValidCoupon.message;
    cart.discounted = discount.toFixed(2);
  } catch (error) {
    console.error(error);
    errors.push("Error while adding coupon");
  }
};

exports.applyCoupon = async (coupon, customer, errors, newlyApplied) => {
  try {
    const isValidCoupon = await Coupon.findOne({ name: coupon.toUpperCase() });

    if (isValidCoupon === null) {
      errors.push("Invalid coupon code");
      if (!newlyApplied) {
        customer.cart.coupon = undefined;
        customer.cart.couponMessage = undefined;
        customer.cart.discounted = 0;
      }
      return;
    }

    if (moment(isValidCoupon.startDate).diff(moment(new Date()), "days") > 0) {
      errors.push("coupon is not activated yet");
      if (!newlyApplied) {
        customer.cart.coupon = undefined;
        customer.cart.couponMessage = undefined;
        customer.cart.discounted = 0;
      }
      return;
    }

    if (moment(isValidCoupon.expiryDate).diff(moment(new Date()), "days") <= 0) {
      errors.push("coupon has been expired");
      if (!newlyApplied) {
        customer.cart.coupon = undefined;
        customer.cart.couponMessage = undefined;
        customer.cart.discounted = 0;
      }
      return;
    }

    if (
      isValidCoupon.couponType === "GIFT_CARD" &&
      String(isValidCoupon.user) != String(customer.user)
    ) {
      errors.push("Invalid coupon code");
      if (!newlyApplied) {
        customer.cart.coupon = undefined;
        customer.cart.couponMessage = undefined;
        customer.cart.discounted = 0;
      }
      return;
    }

    const orders = await Order.find({
      orderBy: customer._id,
      paymentReceived: true,
      coupon: isValidCoupon._id,
    }).select("coupon");
    if (orders.length >= isValidCoupon.usageTimes) {
      errors.push("You have used this coupon maximum times");
      if (!newlyApplied) {
        customer.cart.coupon = undefined;
        customer.cart.couponMessage = undefined;
        customer.cart.discounted = 0;
      }
      return;
    }

    if (customer.cart.cartTotal < isValidCoupon.minCartAmount) {
      errors.push(`You must have ${isValidCoupon.minCartAmount} AUD in cart to use this coupon`);
      if (!newlyApplied) {
        customer.cart.coupon = undefined;
        customer.cart.couponMessage = undefined;
        customer.cart.discounted = 0;
      }
      return;
    }

    if (
      isValidCoupon.couponType == "GIFT_CARD" &&
      Number(isValidCoupon.discountAmount + 5) > Number(customer.cart.cartTotal)
    ) {
      errors.push(
        `You must add $${(isValidCoupon.discountAmount + 5 - customer.cart.cartTotal).toFixed(
          2
        )} worth of products in cart to use this giftcard or coupon`
      );
      if (!newlyApplied) {
        customer.cart.coupon = undefined;
        customer.cart.couponMessage = undefined;
        customer.cart.discounted = 0;
      }
      return;
    }

    let discount, afterCouponPrice;
    if (isValidCoupon.couponType === "PERCENTAGE") {
      // percentage
      discount = (customer.cart.cartTotal * isValidCoupon.discountPercentage) / 100;
    } else if (isValidCoupon.couponType === "FLAT" || isValidCoupon.couponType === "GIFT_CARD") {
      // FLAT calculate
      discount = isValidCoupon.discountAmount;
    } else {
      // invalid coupon type
      errors.push("Not a valid coupon type");
      return;
    }

    // calculation for discount price
    discount > isValidCoupon.allowedMaxDiscount && (discount = isValidCoupon.allowedMaxDiscount);
    afterCouponPrice = (customer.cart.cartTotal - discount).toFixed(2);

    customer.cart.cartTotal = afterCouponPrice;

    customer.cart.coupon = isValidCoupon.name;
    customer.cart.couponMessage = isValidCoupon.message;
    customer.cart.discounted = discount.toFixed(2);
  } catch (error) {
    console.error(error);
    errors.push("Error while adding coupon");
  }
};

exports.removeCoupon = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const customer = await Customer.findOne({ user: req.user.id }).select("cart");

    customer.cart.cartTotal = customer.cart.cartTotal + customer.cart.discounted;
    customer.cart.coupon = undefined;
    customer.cart.discounted = undefined;

    await customer.save();
    res.json({ message: "coupon removed" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while removing coupon" });
  }
};

exports.read = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    res.json(await Coupon.findById(req.params.id));
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error reading coupon" });
  }
};

exports.update = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    res.json(
      await Coupon.findOneAndUpdate(
        { _id: req.params.id },
        {
          $set: req.body,
        },
        {
          upsert: true,
          new: true,
        }
      )
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error Updating coupon" });
  }
};

exports.deleteCoupon = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    res.json(await Coupon.findOneAndDelete({ _id: req.params.id }));
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error Deleting coupon" });
  }
};

exports.sendGiftCard = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    let { email, giftprice, minCartAmount, expiryDate } = req.body;

    let name = Math.random().toString(20).substr(2, 8).toUpperCase();

    let isCoupon = await Coupon.findOne({ name });
    let user = await User.findOne({ email });

    if (isCoupon) {
      return res.status(400).json({ msg: "Giftcard Already Exists, please retry" });
    }
    let coupon = new Coupon({
      name,
      discountAmount: giftprice,
      user: user._id,
      couponType: "GIFT_CARD",
      minCartAmount: 0,
      startDate: Date.now(),
      allowedMaxDiscount: giftprice,
      expiryDate: moment(expiryDate),
    });

    await coupon.save();

    const mailOptions = {
      to: email,
      // to: customer.email,
      from: "no-reply@arktastic.com",
      subject: "Your gift card from arktastic",
      html: customerGiftCardTemplate(giftprice, name, moment(expiryDate).format("MMMM DD, YYYY")),
    };

    await sgMail.send(mailOptions);

    return res.status(200).json({ msg: "gift card sended successfully to customer" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error creating coupon" });
  }
};
