const axios = require("axios");
const deliveryAgents = require("../constants/deliveryAgents");

exports.addShipment = async (orderProduct) => {
  try {
    console.log("Hey world delivery.");
    let articles = [];
    for (let product of orderProduct.products) {
      let deliveryProductDetails = {
        name: product.product.name,
        description: product.product.description,
        // need to add in orderproduct model
        // weight: dbProduct.weight,
        weight: orderProduct.weight / orderProduct.products.length,
        quantity: product.quantity,
        // price: product.product.price,
        price: orderProduct.price / orderProduct.products.length,
        // need to be discuss
        priceCurrency: "AUD",
        countryOfOrigin: product.product.madein,
        // can give url to product on our site
        descriptionUrl: "https://test.arktastic.com/details/" + product.product._id,
      };
      articles.push(deliveryProductDetails);
    }

    let data = JSON.stringify({
      importCustoms: true,
      exportCustoms: true,
      //need to be discussed
      insurance: true,
      //need to be discussed
      // returnLabel: true,
      // shipper reference key (will be stored in merchant object)
      shipper: "MEX",
      consignee: {
        address: {
          name: orderProduct.customer.user.firstName + " " + orderProduct.customer.user.lastName,
          firstAddressLine: orderProduct.deliverAddress.street,
          // secondAddressLine: "",
          // city: orderProduct.deliverAddress.suburb,
          city: "BORONIA",
          postalCode: orderProduct.deliverAddress.zipcode,
          //must be three-letter state acronym
          // region: orderProduct.deliverAddress.state,
          // country: orderProduct.deliverAddress.country,
          region: "VIC",
          country: "AU",
        },
        email: orderProduct.customer.user.email,
        telephone: orderProduct.deliverAddress.phoneNumber.number,
      },
      parcel: {
        // used after consultation with heyworld
        // id: "",
        // need to be added after discussion
        invoiceNumber: "b8843984-a11c-4c20-b261-1c92b2955778",
        // s3 link will be used for this
        invoiceDownloadUrl:
          "https://arktastic.s3-ap-southeast-2.amazonaws.com/invoices/b8843984-a11c-4c20-b261-1c92b2955778.pdf",
        length: orderProduct.length,
        width: orderProduct.width,
        height: orderProduct.height,
        weight: orderProduct.weight,
        price: orderProduct.price,
        priceCurrency: "AUD",
        // dgr
        // dgrType
        articles: articles,
      },
      pickup: {
        type: "firstMile",
        // warehouse reference key (will be stored in merchant object)
        warehouse: "MEX",
      },
      delivery: {
        type: "lastMile",
      },
    });

    let config = {
      method: "post",
      url: deliveryAgents.HEY_WORLD + "/shipping-orders",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-API-KEY": deliveryAgents.HEY_WORLD_API_KEY,
      },
      data: data,
    };

    const response = await axios(config);

    if (response.data) {
      console.log(response.data);
      // will see rest of the fields
      orderProduct.deliveryReference = response.data.id;
    }

    let getCallconfig = {
      method: "get",
      url: deliveryAgents.HEY_WORLD + "/shipping-orders/" + orderProduct.deliveryReference,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-API-KEY": deliveryAgents.HEY_WORLD_API_KEY,
      },
    };

    const getCallResponse = await axios(getCallconfig);

    if (getCallResponse.data) {
      if (getCallResponse.data.processingStatus.status == "failed") {
        throw getCallResponse.data.processingStatus.errors;
      }
      orderProduct.trackingNumber = getCallResponse.data.tracking.trackingCode;
      orderProduct.trackingUrl = getCallResponse.data.tracking.publicUrl;
      orderProduct.deliveryLabelUrl = getCallResponse.data.label;
    }
    console.log(JSON.stringify(getCallResponse.data));
    
  } catch (error) {
    console.error(JSON.stringify(error));
    throw error;
  }

  return orderProduct;
};

// will be hit when sender has packed the parcel
exports.preShipmentAPI = async (orderProduct) => {
  try {
    let config = {
      method: "post",
      url: deliveryAgents.HEY_WORLD + "/tracking/",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-API-KEY": deliveryAgents.HEY_WORLD_API_KEY,
      },
      data: {
        id: orderProduct.deliveryReference,
        status: "prepared_for_shipping",
      },
    };

    const response = await axios(config);

    if (response.data) {
      return response.data;
    }
  } catch (error) {
    console.error(JSON.stringify(error.response.data));
    throw error.response.data;
  }
};

exports.trackingStatus = async (orderProduct) => {
  try {
    let config = {
      method: "get",
      url: deliveryAgents.HEY_WORLD + "/tracking/" + orderProduct.trackingNumber,
      headers: {},
    };

    const response = await axios(config);

    if (response.data) {
      return response.data;
    }
  } catch (error) {
    console.error(JSON.stringify(error.response.data));
    throw error.response.data;
  }
};
