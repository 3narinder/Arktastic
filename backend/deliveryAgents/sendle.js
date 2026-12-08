/* eslint-disable security/detect-non-literal-fs-filename */
const axios = require("axios");
const jwt = require("jsonwebtoken");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");

const { pdfBufferToS3 } = require("../controllers/s3Controller");
const { sendle } = require("../config/keys");

exports.addShipment = async (orderProduct) => {
  try {
    let volume =
      (orderProduct.height / 100) * (orderProduct.length / 100) * (orderProduct.width / 100);

    let data = {
      // need to dicuss
      description: "Arktastic #" + String(orderProduct.invoiceID),
      weight: {
        value: orderProduct.weight,
        units: "g",
      },
      volume: {
        value: volume,
        units: "m3",
      },
      customer_reference:
        orderProduct.customer.user.firstName + " " + orderProduct.customer.user.lastName,
      metadata: { partner_id: "arktastic" },
      sender: {
        contact: {
          name: orderProduct.merchant.name,
          email: orderProduct.merchant.companyEmail,
          phone: orderProduct.merchant.mainContact,
        },
        address: {
          address_line1: orderProduct.pickupAddress.street,
          suburb: orderProduct.pickupAddress.suburb,
          state_name: orderProduct.pickupAddress.state,
          state_code: orderProduct.pickupAddress.stateIso,
          postcode: orderProduct.pickupAddress.zipcode,
          country: orderProduct.pickupAddress.country,
        },
        // instructions: "Knock loudly",
      },
      receiver: {
        contact: {
          name: orderProduct.customer.user.firstName + " " + orderProduct.customer.user.lastName,
          email: orderProduct.customer.user.email,
          phone: orderProduct.deliverAddress.phoneNumber.number,
        },
        address: {
          address_line1: orderProduct.deliverAddress.street,
          suburb: orderProduct.deliverAddress.suburb,
          state_name: orderProduct.deliverAddress.state,
          state_code: orderProduct.deliverAddress.stateIso,
          postcode: orderProduct.deliverAddress.zipcode,
          country: orderProduct.deliverAddress.country,
        },
        instructions: "Authority to Leave",
      },
    };

    if (orderProduct.scheduledPickupDate) {
      data.pickup_date = orderProduct.scheduledPickupDate;
    } else {
      data.first_mile_option = "drop off";
    }

    let config = {
      method: "post",
      url: sendle.url + "/api/orders",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        // "Idempotency-Key": orderProduct._id,
      },
      auth: {
        username: sendle.id,
        password: sendle.apiKey,
      },
      data: JSON.stringify(data),
    };

    const response = await axios(config);

    if (response.data) {
      orderProduct.deliveryReference = response.data.order_id;
      orderProduct.deliveryOrderUrl = response.data.order_url;
      orderProduct.trackingNumber = response.data.sendle_reference;
      orderProduct.trackingUrl = response.data.tracking_url;
      orderProduct.deliveryLabelUrl = await uploadLabelToS3(response.data.labels[1].url);
      orderProduct.deliveryCost = response.data.price.gross.amount;
    }
  } catch (error) {
    console.error(JSON.stringify(error.response.data));
    throw error.response.data;
  }

  return orderProduct;
};

const uploadLabelToS3 = async (url) => {
  try {
    let config = {
      method: "get",
      url,
      auth: {
        username: sendle.id,
        password: sendle.apiKey,
      },
      responseType: "arraybuffer",
    };

    const response = await axios(config);

    return (await pdfBufferToS3(Buffer.from(response.data, "base64"))).url;
  } catch (error) {
    console.error(JSON.stringify(error));
  }
};

exports.trackingStatus = async (orderProduct) => {
  try {
    let config = {
      method: "get",
      url: sendle.url + "/api/tracking/" + orderProduct.trackingNumber,
      headers: {},
    };

    const response = await axios(config);

    if (response.data.success) {
      return response.data.data;
    }
  } catch (error) {
    console.error(JSON.stringify(error.response.data));
  }
  return null;
};

exports.sendleJWTGenerator = async (orderProduct) => {
  try {
    const privateKey = fs.readFileSync(sendle.privateKeyPath);
    const payload = {
      ref: orderProduct.trackingNumber,
      role: "sender",
      jti: uuidv4(),
    };
    const token = jwt.sign(payload, privateKey, {
      algorithm: "ES256",
      header: { kid: "d7b92ccf-8d8b-4c63-a8c1-c5d9d476223c", alg: "ES256" },
      expiresIn: "1d",
    });

    return `https://track.sendle.com/tracking?ref=${orderProduct.trackingNumber}#${token}`;
  } catch (error) {
    console.error(error);
    return orderProduct.trackingUrl;
  }
};
