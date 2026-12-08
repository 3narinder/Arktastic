const axios = require("axios");
const deliveryAgents = require("../constants/deliveryAgents");

exports.addShipment = async (orderProduct) => {
  try {
    //to get request token
    const tokenResponse = await axios.post(
      deliveryAgents.SMARTTRACK + "/api/v2/token",
      {
        grant_type: "client_credentials",
        client_id: deliveryAgents.SMARTTRACK_API_KEY,
        client_secret: deliveryAgents.SMARTTRACK_API_SECRET,
      }
    );
    console.log(tokenResponse.data.access_token);

    let data = JSON.stringify({
      sender_country_iso: orderProduct.pickupAddress.countryIso,
      service_code: deliveryAgents.SMARTTRACK_SERVICE_CODE,
      order_reference: "",
      reference: orderProduct._id,
      sender_contact: orderProduct.merchant.name,
      sender_address_line_1: orderProduct.pickupAddress.street,
      sender_address_line_2: orderProduct.pickupAddress.suburb,
      sender_city: orderProduct.pickupAddress.state,
      sender_postcode: orderProduct.pickupAddress.zipcode,
      sender_email: orderProduct.merchant.companyEmail,
      sender_telephone: orderProduct.merchant.mainContact,
      receiver_country_iso: orderProduct.deliverAddress.countryIso,
      receiver_contact:
        orderProduct.customer.user.firstName +
        orderProduct.customer.user.lastName,
      receiver_address_line_1: orderProduct.deliverAddress.street,
      receiver_address_line_2: orderProduct.deliverAddress.suburb,
      receiver_city: orderProduct.deliverAddress.state,
      receiver_postcode: orderProduct.deliverAddress.zipcode,
      receiver_email: orderProduct.customer.user.email,
      receiver_telephone: orderProduct.deliverAddress.phoneNumber.number,
      description: "Leave at doorstep",
      shipment_type: "D",
      parcel: [
        {
          weight: 0.5,
          length: 10,
          width: 10,
          height: 10,
          items: [
            {
              item_description: "description",
              no_of_items: 1,
              item_value: 2.5,
              weight: 0.75,
              tariff_no: "tariff",
              hscode: "hscode",
              manufacture_country_iso: orderProduct.pickupAddress.countryIso,
            },
          ],
        },
      ],
    });

    let config = {
      method: "post",
      url: deliveryAgents.SMARTTRACK + "/api/v2/generate-label",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenResponse.data.access_token}`,
      },
      data: data,
    };

    const response = await axios(config);

    if (response.data.success) {
      response.data.data.id;
      orderProduct.deliveryReference = response.data.data.order_reference;
      orderProduct.trackingNumber = response.data.data.shipment_number;
      // orderProduct.trackingNumber = response.data.tracking_number[0];
      orderProduct.deliveryLabelUrl = response.data.data.label_url;
    }
  } catch (error) {
    console.error(JSON.stringify(error.response.data));
  }

  return orderProduct;
};

exports.trackingStatus = async (orderProduct) => {
  try {
    //to get request token
    const tokenResponse = await axios.post(
      deliveryAgents.SMARTTRACK + "/api/v2/token",
      {
        grant_type: "client_credentials",
        client_id: deliveryAgents.SMARTTRACK_API_KEY,
        client_secret: deliveryAgents.SMARTTRACK_API_SECRET,
      }
    );
    console.log(tokenResponse.data.access_token);

    let config = {
      method: "get",
      url:
        deliveryAgents.SMARTTRACK +
        "/api/v2/get-tracking/" +
        orderProduct.trackingNumber,
      headers: {
        Authorization: `Bearer ${tokenResponse.data.access_token}`,
      },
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
