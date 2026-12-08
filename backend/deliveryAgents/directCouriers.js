const axios = require("axios");
const FormData = require("form-data");
const parser = require("xml2json");
const fs = require("fs");
require("stream/promises");

const deliveryAgents = require("../constants/deliveryAgents");

exports.addShipment = async (orderProduct) => {
  try {
    const obj = {
      job: {
        job_action: "BOOKING",
        notification: [
          {
            notify_type: "CONFIRM",
            notify_target: orderProduct.customer.user.email,
            notify_format: "html",
          },
          {
            notify_type: "PICKUP",
            notify_target: orderProduct.customer.user.email,
            notify_format: "html",
          },
          {
            notify_type: "PICKUP",
            notify_target: orderProduct.merchant.companyEmail,
          },
          {
            notify_type: "DELIVERY",
            notify_target: orderProduct.customer.user.email,
            notify_format: "html",
          },
          {
            notify_type: "DELIVERY",
            notify_target: orderProduct.merchant.companyEmail,
            notify_format: "html",
          },
          {
            notify_type: "DELIVERY",
            notify_target: orderProduct.deliverAddress.number,
          },
          {
            notify_type: "DELIVERY",
            notify_target: orderProduct.merchant.mainContact,
          },
        ],
        job_id: [],
        account: deliveryAgents.DIRECTCOURIERS_ACCOUNT,
        job_date: new Date().toISOString().slice(0, 10),
        time_ready: new Date().toISOString().slice(11, 19),
        reference: orderProduct._id,
        // reference: "yellow",
        order_number: "",
        contact: orderProduct.merchant.name,
        contact_phone: orderProduct.merchant.mainContact,
        job_leg: [
          {
            action: "P",
            service_code: "XC",
            suburb: orderProduct.pickupAddress.suburb,
            name: orderProduct.merchant.name,
            addr1: orderProduct.pickupAddress.street,
            addr2: orderProduct.pickupAddress.suburb,
            addr3: orderProduct.pickupAddress.state,
            items: "1",
            weight: "876",
            cubic: [],
            reference: [],
            order_number: [],
            dim: {
              qty: [],
              length: [],
              width: [],
              depth: [],
            },
            driver_instr: "Description",
          },
          {
            action: "D",
            service_code: "XC",
            suburb: orderProduct.deliverAddress.suburb,
            name:
              orderProduct.customer.user.firstName +
              " " +
              orderProduct.customer.user.lastName,
            addr1: orderProduct.deliverAddress.street,
            addr2: orderProduct.deliverAddress.suburb,
            addr3: orderProduct.deliverAddress.state,
            items: "1",
            weight: "876",
            cubic: [],
            reference: [],
            order_number: [],
            dim: {
              qty: [],
              length: [],
              width: [],
              depth: [],
            },
            driver_instr: "Description",
          },
        ],
      },
    };

    var stringified = JSON.stringify(obj);
    var xml = parser.toXml(stringified);
    fs.writeFile(
      deliveryAgents.DIRECTCOURIERS_XML_FILEPATH,
      xml,
      function (err, data) {
        if (err) {
          console.log(err);
        } else if (data) {
          console.log("updated!");
        }
      }
    );

    let data = new FormData();
    data.append(
      "jobxml",
      fs.createReadStream(deliveryAgents.DIRECTCOURIERS_XML_FILEPATH)
    );

    // console.log(data);

    const config = {
      method: "post",
      url: deliveryAgents.DIRECTCOURIERS + "/online/getxmljob.cl",
      headers: {
        ...data.getHeaders(),
      },
      data: data,
    };

    const response = await axios(config);

    fs.unlinkSync(deliveryAgents.DIRECTCOURIERS_XML_FILEPATH);

    if (response.data) {
      const xmlResponse = await axios({
        method: "get",
        url: response.data,
      });

      if (xmlResponse.data) {
        const json = JSON.parse(parser.toJson(xmlResponse.data));
        orderProduct.deliveryReference = json.job_message.job_details.job_id;
        orderProduct.trackingNumber = response.data;
      }
    }
  } catch (error) {
    console.error(JSON.stringify(error.response.data));
  }

  return orderProduct;
};

exports.trackingStatus = async (orderProduct) => {
  try {
    //get XML from url
    const xmlResponse = await axios({
      method: "get",
      url: orderProduct.trackingNumber,
    });
    if (xmlResponse.data) return JSON.parse(parser.toJson(xmlResponse.data));
  } catch (error) {
    console.error(error);
  }
};
