const Customer = require("../models/customerModel.js");
const Order = require("../models/orderModel.js");
const OrderProduct = require("../models/orderProductModel.js");

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const { createOrderForCheckout, deleteOrder, completeOrder } = require("../utils/paymentUtil");
const { app } = require("../config/keys");
const { addReportAsync } = require("../controllers/reportController.js");

exports.createStripeCheckoutSession = async (req, res) => {
  let paymentType = req.params.type;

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

    const order = await createOrderForCheckout(customer, token, "stripe");
    let totalQuantity = customer.cart.products
      .map((item) => item.quantity)
      .reduce((prev, next) => prev + next);

    let discount = 0;
    discount = customer.cart.discounted ? (customer.cart.discounted * 100) / totalQuantity : 0;

    let lineItems = [];

    lineItems = customer.cart.products.map((item) => ({
      price_data: {
        currency: "AUD",
        product_data: {
          name: item.product.name,
        },
        unit_amount_decimal: Math.floor((item.price - item.discount) * 100 - discount),
      },
      quantity: item.quantity,
    }));

    let price_data = {
      currency: "AUD",
      product_data: {
        name: "Shipping Charges",
      },
      unit_amount_decimal: customer.cart.deliveryCharges * 100,
    };

    customer.cart.deliveryCharges > 0 && lineItems.push({ price_data, quantity: 1 });

    // Session Object
    let sessionObj = {
      payment_method_types: [paymentType],
      line_items: lineItems,
      mode: "payment",
      customer_email: req.user.email,
      payment_intent_data: {
        metadata: {
          order_id: String(order._id),
        },
        shipping: {
          name: req.user.firstName + " " + req.user.lastName,
          address: {
            line1: customer.address.street,
            city: customer.address.city,
            state: customer.address.stateIso,
            country: customer.address.countryIso,
            postal_code: customer.address.zipcode,
          },
        },
      },
      metadata: {
        order_id: String(order._id),
      },

      success_url: `${app.clientURL}/success?session_id={CHECKOUT_SESSION_ID}&token=${String(
        token
      )}`,
      cancel_url: `${app.clientURL}/cancel?session_id={CHECKOUT_SESSION_ID}`,
    };
    if (paymentType == "wechat_pay") {
      sessionObj["payment_method_options"] = {
        wechat_pay: {
          client: "web",
        },
      };
    }

    const session = await stripe.checkout.sessions.create(sessionObj);

    res.json({ id: session.id });
  } catch (error) {
    console.error(error);
    return res.status(500).json(error.message);
  }
};

exports.deletePaymentIntent = async (req, res) => {
  const session = await stripe.checkout.sessions.retrieve(req.query.session_id);

  try {
    if (!session) {
      return res.status(404).json({ msg: "order has been placed already." });
    }

    await deleteOrder(session.metadata.order_id);

    return res.json("cache cleaned");
  } catch (error) {
    console.error(error);
    return res.status(500).json(error.message);
  }
};

exports.completeStripePayment = async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.retrieve(req.query.session_id);

    if (!session) {
      return res.status(404).json({ msg: "order has been placed already." });
    }

    const order = await Order.findOne({
      _id: session.metadata.order_id,
    });

    if (!order) {
      return res.status(404).json({ msg: "order has been placed already." });
    }
    if (String(order.token) !== req.query.token) {
      return res.status(404).json({ msg: "error with token." });
    }

    order.paymentIntent = session.id;
    await order.save();
    return res.json({ response: "done" });
  } catch (error) {
    console.error(error);
    res.status(500).json(error.message);
  }
};

exports.stripeWebhookReceiver = async (req, res) => {
  const io = req.app.get("io");
  const event = req.body;
  try {
    const paymentIntent = event.data.object;
    // Handle the event
    switch (event.type) {
      case "checkout.session.completed": {
        console.log("Checkout session done");
        break;
      }
      case "payment_intent.succeeded": {
        const order = await Order.findOne({
          _id: paymentIntent.metadata.order_id,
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

        if (order && order.paymentApproved == false) {
          await completeOrder(order, io);
          order.paymentApproved = true;
          order.paymentReceived = true;
          await order.save();
          await OrderProduct.updateMany({ order: order._id }, { $set: { paymentReceived: true } });
        }

        break;
      }
      case "payment_intent.payment_failed": {
        deleteOrder(paymentIntent.metadata.order_id);
        break;
      }
      // ... handle other event types
      default:
        // deleteOrder(paymentIntent);
        console.log(`Unhandled event type ${event.type}`);
    }

    // Return a 200 response to acknowledge receipt of the event
    return res.json({ received: true });
  } catch (error) {
    console.error(error);
    res.status(500).json(error.message);
  }
};
