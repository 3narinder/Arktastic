const { validationResult } = require("express-validator");

// Loading models
const Customer = require("../models/customerModel.js");
const Order = require("../models/orderModel");
const Merchant = require("../models/merchantModel");
const { customerInvoice } = require("../utils/invoiceUtil");

exports.getOrder = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }
    const customer = await Customer.findOne({ user: req.user.id });
    const list = await Order.find({
      orderBy: customer._id,
      paymentApproved: true,
      paymentIntent: { $exists: true, $ne: null },
    })
      // .populate("orderProducts")
      .populate({
        path: "orderProducts",
        populate: {
          path: "products.product",
        },
      })
      .sort({ createdAt: -1 });

    res.json(list);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error while getting orders." });
  }
};

exports.getOrders = async (req, res) => {
  let params = {};
  let query = {};
  let sort = {};

  const {
    sortby = "createdAt",
    sortdirection = -1,
    pagenumber = 1,
    pagesize = 30,
    datestart,
    dateend,
    type,
    merchantId,
  } = req.query;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }
    sort[String(sortby)] = sortdirection;

    let merchant;
    if (merchantId) {
      merchant = await Merchant.findOne({ user: merchantId });
    } else {
      merchant = await Merchant.findOne({ user: req.user.id });
    }
    let typeq;

    let list = await Order.find({ $and: [params, query] })
      .populate({
        path: "orderProducts",
        match: {
          merchant: merchant,
        },
      })
      .sort(sort)
      .limit(Number(pagesize))
      .skip(pagesize * (pagenumber - 1));

    list = list.filter(function (el) {
      return el.orderProducts.length !== 0;
    });

    res.status(200).json(list);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting orders" });
  }
};

exports.getSingleOrder = async (req, res) => {
  try {
    const { orderid } = req.query;

    const singleOrder = await Order.findById(orderid)
      .populate("coupon", ["name", "discountAmount", "discountPercentage"])
      .populate({
        path: "orderBy",
        model: "Customer",
        select: ["user", "address", "purchaseCount"],
        populate: [
          { path: "address", model: "Address" },
          {
            path: "user",
            model: "User",
            select: ["firstName", "lastName", "email"],
          },
        ],
      })
      .populate({
        path: "orderProducts",
        model: "OrderProduct",
        select: [
          "products",
          "orderStatus",
          "merchant",
          "pickupAddress",
          "deliverAddress",
          "price",
          "weight",
          "width",
          "height",
          "length",
          "messageLogs",
        ],

        populate: [
          { path: "pickupAddress deliverAddress", model: "Address" },
          {
            path: "messageLogs",
            model: "Logger",
            populate: {
              path: "adminId",
              select: ["firstName"],
            },
          },
          {
            path: "merchant",
            modal: "Merchant",
            select: ["name", "mainContact"],
          },
          {
            path: "products.product",
            model: "Product",
            select: ["name", "brand", "color", "images", "gtin"],
          },
        ],
      });

    return res.status(200).json(singleOrder);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "There is an error while getting orders" });
  }
};

exports.getAllOrder = async (req, res) => {
  try {
    const { pagenumber = 1, pagesize = 30, user } = req.query;
    //customer query
    let query = { paymentApproved: true, paymentIntent: { $exists: true, $ne: null } };
    if (user) {
      const customer = await Customer.findOne({ user: user }).select("_id");
      query.orderBy = customer._id;
    }
    const allOrders = await Order.find(query)
      .sort({ createdAt: -1 })
      .limit(Number(pagesize))
      .skip(pagesize * (pagenumber - 1))
      .populate("coupon", ["name", "discountAmount", "discountPercentage"])
      .populate({
        path: "orderBy",
        model: "Customer",
        select: ["user", "address", "purchaseCount"],
        populate: [
          { path: "address", model: "Address" },
          {
            path: "user",
            model: "User",
            select: ["firstName", "lastName"],
          },
        ],
      })
      .populate({
        path: "orderProducts",
        model: "OrderProduct",
        select: [
          "products",
          "orderStatus",
          "merchant",
          "pickupAddress",
          "deliverAddress",
          "price",
          "weight",
          "width",
          "height",
          "length",
          "messageLogs",
          "processingStatus",
        ],
        populate: [
          { path: "pickupAddress deliverAddress", model: "Address" },
          { path: "messageLogs", model: "Logger", select: ["message", "createdAt", "actionType"] },
          {
            path: "merchant",
            modal: "Merchant",
            select: ["name", "mainContact"],
          },
          {
            path: "products.product",
            model: "Product",
            select: ["name", "brand", "color", "images"],
          },
        ],
      });

    const totalOrdersCount = await Order.countDocuments(query);

    return res.status(200).json({
      allOrders,
      totalOrdersCount,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "There is an error while getting orders" });
  }
};

exports.getOrderInvoice = async (req, res) => {
  try {
    let { orderId } = req.params;
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let singleOrder = await Order.findById(orderId)
      .populate("orderProducts")
      .populate({
        path: "orderProducts",
        model: "OrderProduct",
        populate: {
          path: "products.product",
          model: "Product",
          select: [
            "name",
            "brand",
            "color",
            "images",
            "weight",
            "price",
            "category",
            "totalStockCount",
          ],
        },
      })
      .populate({
        path: "orderProducts",
        model: "OrderProduct",
        populate: {
          path: "customer",
          model: "Customer",
          populate: {
            path: "user",
            model: "User",
            select: ["email", "firstName", "lastName", "gender"],
          },
        },
      })
      .populate({
        path: "orderProducts",
        model: "OrderProduct",
        populate: {
          path: "deliverAddress",
          model: "Address",
        },
      });

    await customerInvoice(singleOrder);
    await singleOrder.save();

    res.status(201).json({ message: "success" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error Creating customer profile" });
  }
};
