const { validationResult } = require("express-validator");
const path = require("path");
const ejs = require("ejs");
const pdf = require("html-pdf");
const moment = require("moment");

const role = require("../middleware/roles");
const Merchant = require("../models/merchantModel");
const Product = require("../models/productModel");
const Logger = require("../models/loggerModel");
const Customer = require("../models/customerModel");
const OrderProduct = require("../models/orderProductModel");
const { environment, trustpilotEmailId } = require("../config/keys");
const { pdfBufferToS3 } = require("./s3Controller");
const { mailer, app } = require("../config/keys");

// sendgrid
const sgMail = require("@sendgrid/mail");
const {
  orderInitTemplate,
  orderStatusTemplate,
  thankYouEmail,
} = require("../constants/mails");
const { sendOrderStatusChangeEmail } = require("../utils/mailUtil");
const {
  returnEmailToAdmin,
  returnEmailToCustomer,
} = require("./emailController");
sgMail.setApiKey(String(mailer.apiKey));

exports.getOrderProducts = async (req, res) => {
  let params = {};
  let query = {};
  let sort = {};

  const {
    sortby = "createdAt",
    sortdirection = -1,
    pagenumber = 1,
    pagesize = 30,
    merchant,
    user,
    datestart,
    dateend,
    type,
    abandoned,
  } = req.query;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    if (req.user.role === role.ROLES.Merchant)
      params.merchant = await Merchant.findOne({ user: req.user.id }).select(
        "_id"
      );
    else if (merchant) {
      params.merchant = merchant;
    }
    //customer based filters
    if (user) {
      const customer = await Customer.findOne({ user: user }).select("_id");
      query.customer = customer._id;
    }
    // searchterm && (query.name = { $regex: searchterm, $options: "i" });
    datestart &&
      (query.createdAt = { $gte: new Date(datestart), $lt: new Date(dateend) });
    query.paymentReceived = true;
    type &&
      type !== "all" &&
      (query.orderStatus = type.charAt(0).toUpperCase() + type.slice(1));
    abandoned && (query.isPaid = false);

    sort[String(sortby)] = sortdirection;

    const orderProducts = await OrderProduct.find({
      $and: [params, query],
    })
      .populate("products.product", ["name", "brand", "color", "images"])
      .populate("merchant", ["name"])
      .populate("order", ["userProvider"])
      .populate("deliverAddress")
      .sort(sort)
      .limit(Number(pagesize))
      .skip(pagesize * (pagenumber - 1));

    const totalOrderProductsCount = await OrderProduct.countDocuments({
      $and: [params, query],
    });

    const response = {
      orderProducts: orderProducts,
      totalOrderProductsCount: totalOrderProductsCount,
    };
    return res.status(200).json(response);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ msg: "There is an error while getting orderProducts" });
  }
};

exports.InvoicesList = async (req, res) => {
  let params = {};
  let query = {};
  let sort = {};

  const {
    sortby = "createdAt",
    sortdirection = "desc",
    pagenumber = 1,
    pagesize = 30,
    datestart,
    dateend,
  } = req.query;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    // searchterm && (query.name = { $regex: searchterm, $options: "i" });
    datestart &&
      (query.createdAt = { $gte: new Date(datestart), $lt: new Date(dateend) });
    query.paymentReceived = true;

    sort[String(sortby)] = sortdirection;

    const orderProducts = await OrderProduct.find({
      $and: [params, query],
    })
      .populate("merchant")
      .populate("order", ["invoice"])
      .populate("products.product", ["name", "brand", "color", "images"])
      .sort(sort)
      .limit(Number(pagesize))
      .skip(pagesize * (pagenumber - 1));

    const totalOrderProductCount = await OrderProduct.countDocuments({
      $and: [params, query],
    });

    const response = {
      orderProducts: orderProducts,
      totalOrderProductCount: totalOrderProductCount,
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ msg: "There is an error while getting orderProducts" });
  }
};

exports.getSingleOrderProduct = async (req, res) => {
  const id = req.params.id;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const product = await OrderProduct.findById(id).populate([
      { path: "merchant pickupAddress deliverAddress order" },
      {
        path: "products.product",
        select: [
          "name",
          "brand",
          "color",
          "images",
          "weight",
          "price",
          "returnPolicy",
        ],
      },
      {
        path: "customer",
        populate: {
          path: "address user",
        },
      },
      {
        path: "messageLogs",
        populate: {
          path: "adminId",
          select: ["firstName"],
        },
      },
    ]);

    res.json(product);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ msg: "Error in getting single OrderProduct" });
  }
};

exports.getSingleOrderProductUser = async (req, res) => {
  const id = req.params.id;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const product = await OrderProduct.find({ order: id })
      .populate("products.product", [
        "name",
        "brand",
        "color",
        "images",
        "weight",
        "price",
        "slug",
        "productTag",
      ])
      .populate("order")
      .populate("deliverAddress")
      .populate({
        path: "customer",
        populate: {
          path: "address",
        },
      })
      .populate({
        path: "messageLogs",
        select: ["extras", "createdAt"],
      });
    res.json(product);
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ msg: "Error in getting single OrderProduct" });
  }
};

exports.changeStatus = async (req, res) => {
  const id = req.params.id;
  const { status, processingStatus } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const orderProduct = await OrderProduct.findById(id)
      .populate({
        path: "products.product",
        select: ["name", "brand", "slug", "images"],
      })
      .populate("merchant", ["companyEmail", "name", "returnPeriod"])
      .populate({
        path: "customer",
        populate: {
          path: "user",
          model: "User",
          select: ["email", "firstName", "lastName", "gender"],
        },
      });

    if (status) {
      orderProduct.orderStatus = status;

      //SENDING ORDER STATUS MAIL TO CUSTOMER
      await sendOrderStatusChangeEmail(status, orderProduct);

      if (environment.toLowerCase() === "live") {
        let link = app.clientURL + "/order/" + orderProduct._id;

        if (status === "Processing") {
          const mailOptions = {
            to: orderProduct.merchant.companyEmail,
            from: "no-reply@arktastic.com",
            subject: "Order processed",
            html: orderInitTemplate(
              orderProduct.invoiceID,
              link,
              orderProduct.merchant.name
            ),
          };

          await sgMail.send(mailOptions);
        }
      }
    }

    if (processingStatus) {
      orderProduct.processingStatus = processingStatus;
    }
    res.json(await orderProduct.save());
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error in changing order status" });
  }
};

exports.update = async (req, res) => {
  const id = req.params.id;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    // deliveryAgent,
    // deliveryCost,
    // deliveryLabelUrl,
    // deliveryOrderUrl,
    // deliveryReference,
    // trackingNumber,
    // trackingUrl,
    await OrderProduct.findOneAndUpdate(
      {
        _id: id,
      },
      {
        $set: req.body,
      },
      { upsert: true, new: true }
    );

    res.json({ message: "success" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error in updating orderProduct" });
  }
};

exports.returnRequest = async (req, res) => {
  const id = req.params.id;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    await OrderProduct.findOneAndUpdate(
      {
        _id: id,
      },
      {
        $set: { orderStatus: "Return Requested" },
      },
      { upsert: true, new: true }
    );
    await returnEmailToAdmin(res, id, req.body.email, req.body.reason);
    await returnEmailToCustomer(
      res,
      id,
      req.body.email,
      req.body.reason,
      req.body.firstName
    );

    res.json({ message: "success" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error in generating return request" });
  }
};

exports.acceptOrderProduct = async (req, res) => {
  const id = req.params.id;
  const { status = "Accepted" } = req.body;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let singleOrder = await OrderProduct.findOne({
      _id: id,
    })
      .populate("order")
      .populate("products.product", [
        "name",
        "brand",
        "color",
        "images",
        "weight",
        "price",
      ])
      .populate("merchant")
      .populate({
        path: "customer",
        populate: {
          path: "address",
        },
      });
    if (singleOrder.orderStatus !== "Order Placed") {
      return res.status(400).json({ msg: "order already accepted" });
    }
    let data = await ejs.renderFile(
      path.join(__dirname, "../views/", "merchantInvoice.ejs"),
      {
        singleOrder,
        moment,
        async: true,
      }
    );
    let options = {
      height: "1080px",
      width: "630px",
    };
    pdf.create(data, options).toBuffer(function (err, buffer) {
      if (err) {
        return console.log(err);
      }
      pdfBufferToS3(buffer.toString("base64")).then((data) => {
        singleOrder["invoice"] = data.url;
        singleOrder["orderStatus"] = status;
        singleOrder.save();
      });
    });
    let pIds = [];

    singleOrder.products.map((product) => {
      pIds.push(product.product._id);
    });

    return res.json({ message: "successfully accepted" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error in accepting OrderProduct" });
  }
};

exports.addOrderProductNotes = async (req, res) => {
  const { message } = req.body;
  const orderProductId = req.params.id;
  try {
    const logger = await new Logger({
      actionType: "Notes",
      adminId: req.user._id,
      message: message,
      onModel: "OrderProduct",
    }).save();

    return res.json(
      await OrderProduct.findByIdAndUpdate(
        orderProductId,
        {
          $push: { messageLogs: logger },
        },
        { new: true }
      ).populate([
        { path: "merchant pickupAddress deliverAddress order" },
        {
          path: "products.product",
          select: [
            "name",
            "brand",
            "color",
            "images",
            "weight",
            "price",
            "returnPolicy",
          ],
        },
        {
          path: "customer",
          populate: {
            path: "address user",
          },
        },
        {
          path: "messageLogs",
          populate: {
            path: "adminId",
            select: ["firstName"],
          },
        },
      ])
    );
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ msg: "Error in adding notes to OrderProduct" });
  }
};
