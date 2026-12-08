const { validationResult } = require("express-validator");

const Merchant = require("../models/merchantModel.js");
const User = require("../models/userModel.js");
const OrderProduct = require("../models/orderProductModel.js");
const Notification = require("../models/notificationModel.js");
const { environment, arktasticDelivery } = require("../config/keys");
const { sendleJWTGenerator } = require("../deliveryAgents/sendle");
const { payoutCalculation } = require("../utils/payoutUtil");
const { arktasticJWTGenerator } = require("../deliveryAgents/arktastic");
const jwt = require("jsonwebtoken");
const { sendOrderStatusChangeEmail } = require("../utils/mailUtil.js");

// used to trigger shipment for item delivery
exports.addShipment = async (req, res) => {
  const io = req.app.get("io");
  const {
    orderProduct_id,
    weight,
    height,
    length,
    width,
    scheduledPickupDate,
    deliveryAgent,
    isKoreanAddress,
  } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    const merchant = await Merchant.findOne({ user: req.user.id });
    if (!merchant) {
      return res.status(400).json({ msg: "Invalid Merchant." });
    }

    let orderProduct = await OrderProduct.findOne({ _id: orderProduct_id })
      .populate("products.product", ["name", "description", "price", "madein", "brandSlug"])
      .populate({
        path: "customer",
        model: "Customer",
        populate: {
          path: "user",
          model: "User",
        },
      })
      .populate("pickupAddress merchant deliverAddress");

    if (!orderProduct) {
      return res.status(400).json({ msg: "Invalid orderProduct." });
    }

    if (orderProduct.orderStatus !== "Accepted") {
      return res.status(400).json({ msg: "Shipment has been already Booked." });
    }

    orderProduct.weight = weight;
    orderProduct.height = height;
    orderProduct.length = length;
    orderProduct.width = width;
    orderProduct.scheduledPickupDate = scheduledPickupDate;
    orderProduct.deliveryAgent = deliveryAgent;

    switch (orderProduct.deliveryAgent) {
      // case "SMARTTRACK":
      //   orderProduct = await require("../deliveryAgents/smartTrack").addShipment(orderProduct);
      //   break;
      // case "DIRECTCOURIERS":
      //   orderProduct = await require("../deliveryAgents/directCouriers").addShipment(orderProduct);
      //   break;
      case "SENDLE":
        orderProduct = await require("../deliveryAgents/sendle").addShipment(orderProduct);
        orderProduct.orderStatus = "Shipment Booked";
        break;
      case "SHIPENGINE":
        orderProduct = await require("../deliveryAgents/shipEngine").addShipment(orderProduct);
        orderProduct.orderStatus = "Shipment Booked";
        break;
      case "HEYWORLD":
        orderProduct = await require("../deliveryAgents/heyWorld").addShipment(orderProduct);
        orderProduct.orderStatus = "Shipment Booked";
        break;
      case "ARKTASTIC":
        orderProduct = await require("../deliveryAgents/arktastic").addShipment(
          orderProduct,
          isKoreanAddress
        );
        orderProduct.orderStatus = "Shipment Booked";

        // for (let admin of await User.find({ role: "ROLE_ADMIN" }).select("_id")) {
        //   await Notification({
        //     title: "Shipment for OrderProduct Initiated by : " + orderProduct.merchant.name,
        //     itemId: orderProduct._id,
        //     subject: "Shipment Initiated",
        //     receiverId: admin,
        //   }).save();
        //   io.emit("updateOrderProduct", admin);
        // }
        break;
      default:
        return res.status(400).json({ msg: "Invalid Delivery Agent." });
    }

    // orderProduct.markModified("orderProduct.trackingNumber");

    // payout calculation
    await payoutCalculation(orderProduct);

    res.send(await orderProduct.save());
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: error });
  }
};

exports.getStatus = async (req, res) => {
  const { orderProduct_id } = req.body;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    const orderProduct = await OrderProduct.findOne({
      _id: orderProduct_id,
    });

    if (!orderProduct) {
      return res.status(400).json({ msg: "Invalid orderProduct." });
    } else if (!orderProduct.trackingNumber) {
      return res.status(400).json({ msg: "OrderProduct doesn't have tracking number." });
    }

    if (orderProduct.deliveryAgent === "SENDLE" && environment.toLowerCase() === "live") {
      return res.send(await sendleJWTGenerator(orderProduct));
    } else if (orderProduct.deliveryAgent === "ARKTASTIC") {
      return res.send(await arktasticJWTGenerator(orderProduct));
    }
    
    return res.send(orderProduct.trackingUrl);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: error });
  }
};

// exports.getStatus = async (req, res) => {
//   const { orderProduct_id } = req.body;

//   try {
//     // Validation
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({ errors: errors.array()[0] });
//     }

//     const orderProduct = await OrderProduct.findOne({
//       _id: orderProduct_id,
//     });

//     if (!orderProduct) {
//       return res.status(400).json({ msg: "Invalid orderProduct." });
//     }

//     let response;

//     switch (orderProduct.deliveryAgent) {
//       case "SMARTTRACK":
//         response = await require("../deliveryAgents/smartTrack").trackingStatus(orderProduct);
//         break;
//       case "DIRECTCOURIERS":
//         response = await require("../deliveryAgents/directCouriers").trackingStatus(orderProduct);
//         break;
//       case "SENDLE":
//         response = await require("../deliveryAgents/sendle").trackingStatus(orderProduct);
//         break;
//       case "HEYWORLD":
//         response = await require("../deliveryAgents/heyWorld").trackingStatus(orderProduct);
//         break;
//       default:
//         return res.status(400).json({ msg: "Invalid Delivery Agent." });
//     }

//     console.log(response);

//     return res.send(response);
//   } catch (error) {
//     return res.status(500).json({ msg: error });
//   }
// };

async function updateStatusAndSendMail(status, trackingNumber) {
  let orderProduct = await OrderProduct.findOne({ trackingNumber })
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

  if (!orderProduct) {
    throw new Error("orderProduct Not Found");
  }

  let isMailSent = await sendOrderStatusChangeEmail(status, orderProduct);
  if (!isMailSent) {
    throw new Error("Error While Sending Status Change Mail");
  }
  orderProduct.orderStatus = status;
  await orderProduct.save();
  return { updated: true };
}

exports.arktasticWebhookReceiver = async function (req, res) {
  try {
    const { trackingNumber, status } = req.body;
    const { authorization } = req.headers;

    let hash = jwt.verify(authorization, arktasticDelivery.privateKey);

    if (!hash) {
      return res.status(400).json({ msg: "wrong credentials" });
    }
    if (Date.now() >= hash.exp * 1000) {
      return res.status(400).json({ msg: "Token Expired" });
    }

    if (hash.apiKey != arktasticDelivery.apiKey) {
      return res.status(400).json({ msg: "wrong authorization" });
    }

    switch (status) {
      case "BOOKING": {
        res.status(201).json(await updateStatusAndSendMail("Shipment Booked", trackingNumber));
        break;
      }

      case "PICKUP": {
        res.status(201).json(await updateStatusAndSendMail("Dispatched", trackingNumber));
        break;
      }

      case "IN_TRANSIT": {
        res.status(201).json(await updateStatusAndSendMail("On its way", trackingNumber));
        break;
      }

      case "DELIVERED": {
        res.status(201).json(await updateStatusAndSendMail("Delivered", trackingNumber));
        break;
      }

      case "OUT_FOR_DELIVERY": {
        res.status(201).json(await updateStatusAndSendMail("Out For Delivery", trackingNumber));
        break;
      }

      default:
        console.log(`Unhandled status type ${status}`);
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: error });
  }
};
