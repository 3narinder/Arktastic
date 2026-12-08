/* eslint-disable security/detect-non-literal-fs-filename */
const axios = require("axios");

const { pdfBufferToS3 } = require("../controllers/s3Controller");
const { sendle } = require("../config/keys");

exports.addShipment = async (orderProduct) => {
  try {
    let articles = [];
    for (let product of orderProduct.products) {
      let deliveryProductDetails = {
        description: product.product.description.substring(0, 99),
        quantity: product.quantity,
        value: {
          currency: "aud",
          amount: orderProduct.price,
        },
        country_of_origin: product.product.madein,
      };
      articles.push(deliveryProductDetails);
    }

    let data = JSON.stringify({
      shipment: {
        carrier_id: "se-620500",
        service_code: "usps_first_class_mail_international",
        external_order_id: orderProduct._id,
        ship_date: orderProduct.scheduledPickupDate,
        confirmation: "signature",
        ship_from: {
          name: orderProduct.merchant.name,
          company_name: orderProduct.merchant.companyName,
          address_line1: orderProduct.pickupAddress.street,
          city_locality: orderProduct.pickupAddress.suburb,
          state_province: orderProduct.pickupAddress.stateIso,
          postal_code: orderProduct.pickupAddress.zipcode,
          country_code: "US",
          phone: orderProduct.merchant.mainContact,
        },
        ship_to: {
          name: orderProduct.customer.user.firstName + " " + orderProduct.customer.user.lastName,
          address_line1: orderProduct.deliverAddress.street,
          city_locality: orderProduct.deliverAddress.suburb,
          state_province: orderProduct.deliverAddress.stateIso,
          postal_code: orderProduct.deliverAddress.zipcode,
          country_code: "AU",
        },
        customs: {
          contents: "merchandise",
          non_delivery: "return_to_sender",
          customs_items: articles,
        },
        packages: [
          {
            weight: { value: orderProduct.weight, unit: "gram" },
            dimensions: {
              length: orderProduct.length,
              width: orderProduct.width,
              height: orderProduct.height,
              unit: "centimeter",
            },
          },
        ],
      },
      charge_event: "carrier_default",
      validate_address: "validate_and_clean",
    });

    const config = {
      method: "post",
      url: "https://api.shipengine.com/v1/labels",
      headers: {
        "Content-Type": "application/json",
        "API-Key": "TEST_ipE3DAMa37l1eVEICFZEcH/c5YNEs63gML3cvK7UMy4",
      },
      data: data,
    };

    const response = await axios(config);

    if (response.data) {
      console.log(response.data);
      orderProduct.deliveryReference = response.data.shipment_id;
      orderProduct.trackingNumber = response.data.tracking_number;
      orderProduct.deliveryCost = response.data.shipment_cost.amount;
      orderProduct.deliveryLabelUrl = await uploadLabelToS3(response.data.label_download.pdf);

      //   label_id
      //   packages[0].package_id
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
