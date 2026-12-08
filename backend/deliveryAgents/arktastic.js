/* eslint-disable security/detect-non-literal-fs-filename */
const axios = require("axios");
const jwt = require("jsonwebtoken");

const { app, arktasticDelivery } = require("../config/keys");

exports.addShipment = async (orderProduct, isKoreanAddress) => {
  try {
    let items = [];
    for (let product of orderProduct.products) {
      let deliveryProductDetails = {
        quantity: product.quantity,
        price: product.price,
        name: product.product.name,
      };
      items.push(deliveryProductDetails);
    }

    let data = {
      deliveryType: "SAME DAY",
      sender: {
        contact: {
          name: orderProduct.merchant.name,
          email: orderProduct.merchant.companyEmail,
          phone: orderProduct.merchant.mainContact,
        },
        address: {
          addressLine: orderProduct.pickupAddress.street,
          city: isKoreanAddress ? "Suwon-si" : orderProduct.pickupAddress.suburb,
          stateISO: isKoreanAddress ? "KR-41" : orderProduct.pickupAddress.stateIso,
          state: isKoreanAddress ? "Gyeonggi-do" : orderProduct.pickupAddress.state,
          pinCode: isKoreanAddress ? "10285" : orderProduct.pickupAddress.zipcode,
          country: isKoreanAddress ? "South Korea" : "Australia",
          countryISO: isKoreanAddress ? "KR" : "AU",
        },
      },
      receiver: {
        contact: {
          firstName: orderProduct.customer.user.firstName,
          lastName: orderProduct.customer.user.lastName,
          email: orderProduct.customer.user.email,
          phone: orderProduct.deliverAddress.phoneNumber.number,
        },
        address: {
          addressLine: orderProduct.deliverAddress.street,
          city: orderProduct.deliverAddress.suburb,
          stateISO: orderProduct.deliverAddress.stateIso,
          state: orderProduct.deliverAddress.state,
          pinCode: orderProduct.deliverAddress.zipcode,
          country: orderProduct.deliverAddress.country,
          countryISO: orderProduct.deliverAddress.countryIso,
        },
      },
      totalWeight: orderProduct.weight,
      totalPrice: orderProduct.price,
      description: "Arktastic #" + String(orderProduct.invoiceID),
      items,
      instructions: "default",
    };

    let token = jwt.sign(
      {
        password: "Arktastic-Developer123$$",
      },
      arktasticDelivery.privateKey,
      { expiresIn: "10m" }
    );
    let config = {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        // will integrate better way
      },
      auth: {
        username: "3517133190221",
        password: token,
      },
    };
    const response = await axios.post(`${app.deliveryURL}/api/order/book`, data, config);
    if (response.data) {
      orderProduct.deliveryReference = response.data._id;
      orderProduct.deliveryOrderUrl = response.data.trackingUrl;
      orderProduct.trackingNumber = response.data.trackingNumber;
      orderProduct.trackingUrl = response.data.trackingUrl;
      orderProduct.deliveryCost = response.data.deliveryCost || 0;
      orderProduct.deliveryLabelUrl = response.data.labelUrl;
    }
  } catch (error) {
    console.error(error);
    throw error;
  }

  return orderProduct;
};

exports.arktasticJWTGenerator = async (orderProduct) => {
  try {
    const payload = {
      trackingNumber: orderProduct.trackingNumber,
      apiKey: arktasticDelivery.apiKey,
    };
    const token = jwt.sign(payload, arktasticDelivery.privateKey, { expiresIn: "10m" });

    return `${app.deliveryClientURL}/tracking/${orderProduct.trackingNumber}?token=${token}`;
  } catch (error) {
    console.error(error);
    return orderProduct.trackingUrl;
  }
};
