const axios = require("axios");

const Customer = require("../models/customerModel.js");
const Order = require("../models/orderModel.js");
const OrderProduct = require("../models/orderProductModel.js");

const { zip, app } = require("../config/keys");
const { createOrderForCheckout, completeOrder } = require("../utils/paymentUtil");

exports.createZipCheckoutSession = async (req, res) => {
  let token = Math.floor(Math.random() * 10000000000);

  try {
    const customer = await Customer.findOne({ user: req.user.id })
      .select(["cart", "address", "user"])
      .populate("address")
      .populate("user")
      .populate("cart.products.product", ["name", "description", "images"]);

    if (!customer.cart) {
      return res.status(400).json("Issue with cart.");
    }

    const order = await createOrderForCheckout(customer, token, "zippay");

    let items = [];
    let totalAmount = 0;

    for (let product of customer.cart.products) {
      totalAmount = totalAmount + product.quantity * (product.price - product.discount);
      items.push({
        name: product.product.name,
        quantity: product.quantity,
        amount: product.price - product.discount,
        type: "sku",
        reference: product.product.description,
        image_uri: product.product.images[0].url,
      });
    }

    if (customer.cart.discounted) {
      totalAmount = totalAmount - customer.cart.discounted;
      items.push({
        name: "Coupon Discount",
        amount: -1 * customer.cart.discounted,
        quantity: 1,
        type: "discount",
      });
    }

    if (customer.cart.deliveryCharges > 0) {
      totalAmount = totalAmount + customer.cart.deliveryCharges;
      items.push({
        name: "Shipping Charges",
        amount: customer.cart.deliveryCharges,
        quantity: 1,
        type: "shipping",
      });
    }

    const data = JSON.stringify({
      shopper: {
        first_name: customer.user.firstName,
        last_name: customer.user.lastName,
        email: customer.user.email,
        billing_address: {
          line1: customer.address.street,
          city: customer.address.suburb,
          state: customer.address.stateIso,
          postal_code: customer.address.zipcode,
          country: customer.address.country,
          first_name: customer.user.firstName,
          last_name: customer.user.lastName,
        },
      },
      order: {
        reference: order._id,
        amount: totalAmount,
        currency: "AUD",
        shipping: {
          pickup: false,
          address: {
            line1: customer.address.street,
            city: customer.address.suburb,
            state: customer.address.stateIso,
            postal_code: customer.address.zipcode,
            country: customer.address.country,
          },
        },
        items: items,
      },
      config: {
        redirect_uri: `${app.clientURL}/redirect/zip?order_id=${String(order._id)}&token=${String(
          token
        )}`,
      },
    });

    var config = {
      method: "post",
      url: zip.url + "/checkouts",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${zip.apiKey}`,
        "Zip-Version": "2017-03-01",
      },
      data: data,
    };

    let response = await axios(config);
    return res.status(200).send(response.data.uri);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json(error.message);
  }
};

exports.completeZipPayment = async (req, res) => {
  try {
    const { order_id, token, result, checkoutId } = req.query;
    const io = req.app.get("io");

    if (result != "approved") {
      return res.status(404).json({ msg: "Zip login was not successful." });
    }

    const order = await Order.findOne({
      _id: order_id,
    })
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
      })
      .populate({
        path: "orderProducts",
        model: "OrderProduct",
        populate: {
          path: "merchant",
          model: "Merchant",
          select: ["companyName", "companyEmail"],
        },
      });

    if (!order) {
      return res.status(404).json({ msg: "order has been placed already." });
    }
    if (String(order.token) !== String(token)) {
      return res.status(404).json({ msg: "error with token." });
    }
    if (order.paymentReceived) {
      return res.json({ response: "done" });
    }

    let chargesId = await zipCompletePaymentCall(order, checkoutId);

    if (!chargesId) {
      return res.status(404).json({ msg: "error on payment partner side." });
    }

    await completeOrder(order, io);
    order.paymentApproved = true;
    order.paymentReceived = true;
    order.paymentIntent = chargesId;
    order.save();
    await OrderProduct.updateMany({ order: order._id }, { $set: { paymentReceived: true } });

    return res.json({ response: "done" });
  } catch (error) {
    console.error(error);
    res.status(500).json(error.message);
  }
};

const zipCompletePaymentCall = async (order, checkoutId) => {
  try {
    const data = JSON.stringify({
      authority: { type: "checkout_id", value: checkoutId },
      reference: order._id,
      amount: order.totalAmount,
      currency: "AUD",
    });

    var config = {
      method: "post",
      url: zip.url + "/charges",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${zip.apiKey}`,
        "Zip-Version": "2017-03-01",
      },
      data: data,
    };

    let response = await axios(config);
    return response.data.id;
  } catch (error) {
    console.error(error);
    return null;
  }
};
