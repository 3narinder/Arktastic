const ejs = require("ejs");
const pdf = require("html-pdf");
const moment = require("moment");
const path = require("path");
const { pdfBufferToS3 } = require("../controllers/s3Controller");

exports.customerInvoice = async (order) => {
  try {
    let data = await ejs.renderFile(path.join(__dirname, "../views/", "customerInvoice.ejs"), {
      singleOrder: order,
      moment,
      async: true,
    });
    let options = {
      format: "A4",
      header: {
        height: "20mm",
        contents: '<div style="text-align: center;"></div>',
      },
      footer: {
        height: "14mm",
        contents: {
          default: '<span style="color: #444; text-align:center;"></span>',
        },
      },
    };

    return new Promise((resolve) => {
      pdf.create(data, options).toBuffer(function (error, buffer) {
        if (error) {
          console.error(error);
          resolve("Done");
        }
        pdfBufferToS3(buffer.toString("base64")).then((data) => {
          order["invoice"] = data.url;
        });
        resolve("Done");
      });
    });
  } catch (error) {
    console.error(error);
  }
};

exports.customsInvoice = async (order, subtotal, invoiceID) => {
  try {
    let data = await ejs.renderFile(path.join(__dirname, "../views/", "customsInvoice.ejs"), {
      singleOrder: order,
      subtotal,
      invoiceID,
      moment,
      async: true,
    });
    let options = {
      format: "A4",
      header: {
        height: "20mm",
        contents: '<div style="text-align: center;"></div>',
      },
      footer: {
        height: "14mm",
        contents: {
          default: '<span style="color: #444; text-align:center;"></span>',
        },
      },
    };

    return new Promise((resolve) => {
      pdf.create(data, options).toBuffer(function (error, buffer) {
        if (error) {
          console.error(error);
          resolve("Done");
        }
        pdfBufferToS3(buffer.toString("base64")).then((data) => {
          order["customsInvoice"] = data.url;
        });
        resolve("Done");
      });
    });
  } catch (error) {
    console.error(error);
  }
};
