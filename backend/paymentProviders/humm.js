const crypto = require("crypto");

const Customer = require("../models/customerModel.js");
const Order = require("../models/orderModel.js");
const OrderProduct = require("../models/orderProductModel.js");

const { humm, app } = require("../config/keys");
const { createOrderForCheckout, completeOrder } = require("../utils/paymentUtil");

exports.createHummCheckoutSession = async (req, res) => {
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

    const order = await createOrderForCheckout(customer, token, "humm");

    const data = {
      x_account_id: humm.merchantNumber,
      x_amount: order.totalAmount.toFixed(2) + "",
      x_currency: "AUD",
      x_customer_billing_address1: customer.address.street,
      x_customer_billing_address2: "",
      x_customer_billing_city: customer.address.suburb,
      x_customer_billing_country: customer.address.countryIso,
      x_customer_billing_state: customer.address.stateIso,
      x_customer_billing_zip: customer.address.zipcode,
      x_customer_email: customer.user.email,
      x_customer_first_name: customer.user.firstName,
      x_customer_last_name: customer.user.lastName,
      x_description: "",
      x_reference: order._id,
      x_shop_country: "AU",
      x_shop_name: "Arktastic",
      x_test: "false",
      x_url_callback: `${app.clientURL}/api/payment/humm/completepayment`,
      x_url_cancel: `${app.clientURL}/cancel`,
      x_url_complete: `${app.clientURL}/redirect/humm`,
    };

    data.x_signature = generateSignature(data);

    return res.status(200).send(data);
  } catch (error) {
    console.error(error);
    return res.status(500).send({ msg: "Error while generating token." });
  }
};

const generateSignature = (postData) => {
  try {
    let plainText = "";
    for (const [key, value] of Object.entries(postData)) {
      plainText += key + value;
    }
    const hmac = crypto.createHmac("sha256", Buffer.from(humm.apiKey, "utf-8"));
    hmac.update(Buffer.from(plainText, "utf-8"));
    return hmac.digest("hex");
  } catch (error) {
    console.error(error);
    return "";
  }
};

exports.initiateHummPayment = async (req, res) => {
  try {
    if (!verifySignature(req.query)) {
      return res.status(500).json({ msg: "error with token." });
    }
    if (req.query.x_result != "completed") {
      return res.status(500).json({ msg: "humm payment was not successful." });
    }
    const order = await Order.findOneAndUpdate(
      {
        _id: req.query.x_reference,
      },
      {
        $set: { paymentApproved: true, paymentIntent: req.query.x_purchase_number },
      }
    );

    if (!order) {
      return res.status(500).json({ msg: "No order found." });
    }

    return res.json({ response: "done" });
  } catch (error) {
    console.error(error);
    res.status(500).json(error.message);
  }
};

exports.completeHummPayment = async (req, res) => {
  const { x_reference, x_result, x_purchase_number } = req.body;

  try {
    const io = req.app.get("io");

    if (x_result != "completed") {
      return res.json({ x_reference, x_result: "Declined - Humm payment was not successful." });
    }

    const order = await Order.findOne({
      _id: x_reference,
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
      return res.json({ x_reference, x_result: "Declined - Internal server error." });
    }
    if (!verifySignature(req.body)) {
      return res.json({ x_reference, x_result: "Declined - Error with Signature." });
    }
    if (order.paymentReceived) {
      return res.json({ x_reference: order._id, x_result: "Approved" });
    }

    await completeOrder(order, io);
    order.paymentApproved = true;
    order.paymentReceived = true;
    order.paymentIntent = x_purchase_number;
    order.save();
    await OrderProduct.updateMany({ order: order._id }, { $set: { paymentReceived: true } });

    return res.json({ x_reference: order._id, x_result: "Approved" });
  } catch (error) {
    console.log(error);
    return res.json({ x_reference, x_result: "Declined - Internal server error." });
  }
};

const verifySignature = (body) => {
  try {
    let sortedbody = {
      x_account_id: body.x_account_id,
      x_amount: body.x_amount,
      x_currency: body.x_currency,
      x_gateway_reference: body.x_gateway_reference,
      x_purchase_number: body.x_purchase_number,
      x_reference: body.x_reference,
      x_result: body.x_result,
      x_test: body.x_test,
      x_timestamp: body.x_timestamp,
    };
    const computedSignatureBuffer = Buffer.from(generateSignature(sortedbody), "hex");
    const retrievedSignatureBuffer = Buffer.from(body.x_signature, "hex");
    return crypto.timingSafeEqual(computedSignatureBuffer, retrievedSignatureBuffer);
  } catch (error) {
    console.error(error);
    return false;
  }
};
