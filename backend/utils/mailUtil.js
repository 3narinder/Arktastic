/* eslint-disable security/detect-non-literal-fs-filename */
const fs = require("fs");
const moment = require("moment");
const sgMail = require("@sendgrid/mail");

const {
  mailer,
  fileStorage,
  environment,
  trustpilotEmailId,
} = require("../config/keys");
sgMail.setApiKey(String(mailer.apiKey));

const {
  orderConfirmCustomerTemplate,
  merchantOrderConfirmTemplate,
  thankYouEmail,
  orderStatusTemplate,
  chatTranscript,
  adminTicketAcceptTemplate,
  userTicketStatusTemplate,
  chatBubbleTranscript,
} = require("../constants/mails");
const Logger = require("../models/loggerModel");
const { addEmailToSystem } = require("../controllers/emailController");
const { directoryParentPath } = fileStorage;

exports.sendOrderStatusChangeEmail = async (status, orderProduct) => {
  let message;
  try {
    let mailOptions;
    if (status === "Delivered") {
      addEmailToSystem("REVIEW", { order: orderProduct.order });
      orderProduct.deliveryDate = new Date();
      let returnEligibilityDate = new Date();
      returnEligibilityDate.setDate(
        returnEligibilityDate.getDate() + orderProduct.merchant.returnPeriod
      );
      orderProduct.returnEligibilityDate = returnEligibilityDate;
      mailOptions = {
        to: orderProduct.customer.user.email,
        bcc: trustpilotEmailId,
        from: "no-reply@arktastic.com",
        subject: `Thank you for shopping at Arktastic!`,
        html: thankYouEmail(orderProduct.customer.user.firstName, environment),
      };
      message = "Sent Delivered Mail - Thank you for shopping at Arktastic!";
    } else {
      mailOptions = {
        to: orderProduct.customer.user.email,
        from: "no-reply@arktastic.com",
        subject: `Order from Arktastic is updated`,
        html: orderStatusTemplate(
          orderProduct.customer.user.firstName,
          orderProduct.trackingNumber,
          orderProduct.trackingUrl,
          orderProduct.invoiceID,
          orderProduct.orderStatus,
          orderProduct.products,
          environment
        ),
      };
      message = `Sent - Order from Arktastic is updated mail - ${orderProduct.orderStatus}`;
    }
    await sgMail.send(mailOptions);

    // add email logs into orderProduct
    const logger = await new Logger({
      actionType: "Email",
      message,
      extras: [status],
      onModel: "OrderProduct",
    }).save();

    orderProduct.messageLogs.push(logger);

    return true;
  } catch (error) {
    console.log(error);
    // throw new Error(error.message);
  }
};

exports.orderConfirmationCustomerMail = async (order) => {
  try {
    const message = {
      to: order.orderProducts[0].customer.user.email,
      // to: "prince.mehmi@arktastic.com",
      from: "no-reply@arktastic.com",
      subject: `Your Order is Confirmed`,
      html: orderConfirmCustomerTemplate(
        order.orderProducts[0].customer.user.firstName,
        order.orderProducts,
        order.totalAmount,
        order.invoiceID,
        order.invoice,
        environment,
        order.userProvider
      ),
    };

    await sgMail.send(message);
  } catch (error) {
    console.error(error);
  }
};

exports.merchantOrderConfirmTemplate = async (orderProduct) => {
  try {
    const message = {
      // to: order.merchant.companyEmail,
      to: "abhi.abrol@arktastic.com",
      from: "no-reply@arktastic.com",
      subject: `You Received A New Order`,
      html: merchantOrderConfirmTemplate(
        orderProduct.merchant.companyName,
        orderProduct.invoiceID,
        orderProduct.isPaid,
        orderProduct.products,
        environment
      ),
    };

    await sgMail.send(message);
  } catch (error) {
    console.error(error);
  }
};

//Chat
exports.chatTranscriptExportTemplate = async (
  email,
  chats,
  supportPerson,
  supportEmail
) => {
  try {
    const message = {
      to: email,
      // to: "prince.mehmi@arktastic.com",
      from: "helpdesk@support.arktastic.com",
      subject: `Arktastic Helpdesk Transcript`,
      html: chatTranscript(chats, moment, supportPerson, supportEmail),
    };

    await sgMail.send(message);
  } catch (error) {
    console.error(error);
  }
};

//to admin : ticket raise email
exports.adminTicketAcceptEmail = async (email, ticket) => {
  try {
    const message = {
      to: email,
      // to: "prince.mehmi@arktastic.com",
      from: "helpdesk@support.arktastic.com",
      subject: `Ticket has been raised`,
      html: adminTicketAcceptTemplate(ticket, moment),
    };

    await sgMail.send(message);
  } catch (error) {
    console.error(error);
  }
};

//to user: email send to user for ticket status
exports.userTicketStatusEmail = async (email, ticket) => {
  try {
    const message = {
      to: email,
      // to: "prince.mehmi@arktastic.com",
      from: "helpdesk@support.arktastic.com",
      subject: `Ticket has been Closed`,
      html: userTicketStatusTemplate(ticket),
    };

    await sgMail.send(message);
  } catch (error) {
    console.error(error);
  }
};

//to user: bubble message
exports.chatBubbleTranscriptExportTemplate = async (
  ticketId,
  email,
  chats,
  content,
  supportPerson,
  supportEmail
) => {
  try {
    const message = {
      to: email,
      // to: "prince.mehmi@arktastic.com",
      from: "helpdesk@support.arktastic.com",
      subject: `Arktastic Helpdesk #${ticketId}, has a new reply`,
      html: chatBubbleTranscript(
        chats,
        content,
        moment,
        supportPerson,
        supportEmail
      ),
    };

    await sgMail.send(message);
  } catch (error) {
    console.error(error);
  }
};

exports.exportAttachmentMail = async (type, email) => {
  try {
    let fileName;
    if (type === "Google") {
      fileName = "googleExport.csv";
    } else if (type == "Facebook") {
      fileName = "facebookExport.csv";
    } else {
      fileName = "productExport.csv";
    }
    let attachment = fs
      .readFileSync(`${directoryParentPath}/${fileName}`)
      .toString("base64");

    const message = {
      to: email,
      from: "no-reply@arktastic.com",
      subject: `${type} Export`,
      html: "Please download the attached file.",
      attachments: [
        {
          content: attachment,
          filename: fileName,
          type: "application/csv",
          disposition: "attachment",
        },
      ],
    };

    await sgMail.send(message);
  } catch (error) {
    console.error(error);
  }
};
