const { google } = require("googleapis");

const Product = require("../models/productModel.js");
const OrderProduct = require("../models/orderProductModel.js");
const Merchant = require("../models/merchantModel.js");
const Notification = require("../models/notificationModel.js");
const Order = require("../models/orderModel.js");
const Customer = require("../models/customerModel.js");
const Coupon = require("../models/couponModel.js");

const keys = require("../config/keys.js");
const wwTech = require("../apiMerchants/wwtech");
const leam = require("../apiMerchants/leam");
const evertrade = require("../apiMerchants/evertrade");
const {
  merchantOrderConfirmTemplate,
  orderConfirmationCustomerMail,
} = require("../utils/mailUtil");
const { customerInvoice, customsInvoice } = require("../utils/invoiceUtil");
const { productUpdateToGoogleShop } = require("../utils/googleShopUtil");
const { addReport, addReportAsync } = require("../controllers/reportController.js");

exports.createOrderForCheckout = async (customer, token, paymentProvider) => {
  try {
    let orderProducts = [];

    let coupon;
    if (customer.cart.coupon) {
      coupon = await Coupon.findOne({ name: customer.cart.coupon.toUpperCase() }).select("id");
    }

    const order = await new Order({
      orderBy: customer._id,
      totalAmount: customer.cart.cartTotal,
      subTotalAmount: customer.cart.cartSubTotal,
      deliveryCharges: customer.cart.deliveryCharges,
      discounted: customer.cart.discounted,
      shipmentMode: customer.cart.shipmentMode,
      shipmentTime: customer.cart.shipmentTime,
      paymentProvider,
      userProvider: customer.user.provider,
      coupon,
      token,
    }).save();

    let orderProductMap = new Map();
    let productArray;
    for (let singleProduct of customer.cart.products) {
      if (singleProduct.quantity <= 0) continue;
      if (orderProductMap.has(String(singleProduct.merchant))) {
        productArray = orderProductMap.get(String(singleProduct.merchant));
      } else {
        productArray = [];
      }
      productArray.push(singleProduct);
      orderProductMap.set(String(singleProduct.merchant), productArray);
    }

    for (let [merchant, productArray] of orderProductMap) {
      let orderProduct;
      const merchantData = await Merchant.findOne({
        _id: merchant,
      });

      let price = 0;
      for (let product of productArray) {
        price = price + (product.price - product.discount) * product.quantity;
      }

      orderProduct = await new OrderProduct({
        products: productArray,
        price: price.toFixed(2),
        merchant,
        customer,
        pickupAddress: merchantData.distributionCenterAddress,
        deliverAddress: customer.address,
        order,
      }).save();
      orderProducts.push(orderProduct);
    }

    order.orderProducts = orderProducts;
    return await order.save();
  } catch (error) {
    console.error(error);
    throw error;
  }
};

exports.deleteOrder = async (order_id) => {
  // const order = await Order.findOne({
  //   _id: order_id,
  // });

  // if (!order) return;

  // for (let orderProduct of order.orderProducts) {
  //   await OrderProduct.deleteOne({ _id: orderProduct._id });
  // }
  // await Order.deleteOne({ _id: order._id });

  console.log("Delete checkout webhook request : " + order_id);
};

exports.completeOrder = async (order, io) => {
  try {
    const invoiceID = Date.now();
    order.invoiceID = invoiceID;

    const customer = await Customer.findOne({
      _id: order.orderBy,
    }).select(["cart", "address", "purchaseCount"]);

    await customerInvoice(order);

    for (let orderProduct of order.orderProducts) {
      const merchantData = await Merchant.findOne({
        _id: orderProduct.merchant,
      });

      for (let prod of orderProduct.products) {
        addReport(
          "ProductMetrics",
          prod.product.name,
          {
            id: prod.product._id,
            image: prod.product.images[0]?.url,
            stock: prod.product.totalStockCount - prod.quantity,
          },
          { "metrics.sold": 1, "metrics.qty": prod.quantity, "metrics.count": 1 }
        );
      }

      await customsInvoice(orderProduct, orderProduct.price, invoiceID);

      if (orderProduct.merchant._id == keys.dataSpecific.wwtechMerchantId) {
        wwTech.orderPlacement(orderProduct._id);
      }

      if (orderProduct.merchant._id == keys.dataSpecific.evertradeMerchantId) {
        evertrade.orderPlacement(orderProduct._id);
      }

      if (orderProduct.merchant._id == keys.dataSpecific.leamMerchantId) {
        leam.orderPlacement(orderProduct);
      }

      await updateOrderProduct(orderProduct, io, merchantData);
      orderProduct.invoiceID = invoiceID;
      await orderProduct.save();

      merchantOrderConfirmTemplate(orderProduct);
    }

    orderConfirmationCustomerMail(order);

    if (customer.cart.coupon) {
      addReport(
        "CouponMetrics",
        customer.cart.coupon,
        {
          id: customer.id,
        },
        {
          "metrics.count": 1,
          "metrics.gross": customer.cart.cartSubTotal,
          "metrics.discounted": customer.cart.discounted,
          "metrics.total": customer.cart.cartTotal,
        }
      );
    }

    customer.purchaseCount++;
    customer.cart.products = [];
    customer.cart.cartTotal = 0;
    customer.cart.cartSubTotal = 0;
    customer.cart.deliveryCharges = 0;
    customer.cart.coupon = undefined;
    customer.cart.discounted = undefined;
    customer.cart.couponMessage = undefined;
    await customer.save();
  } catch (error) {
    console.error(error);
    throw error;
  }
};

const updateOrderProduct = async (orderProduct, io, merchantData) => {
  try {
    for (let product of orderProduct.products) {
      // stock update
      let productObject = await Product.findOne({ _id: product.product }).select([
        "sizes",
        "soldCount",
        "isActive",
        "isUnlimitedStock",
        "googleShopFlag",
      ]);
      for (let size of productObject.sizes) {
        if (size.name === product.size) {
          size.quantity = size.quantity - product.quantity;
          break;
        }
      }
      productObject.soldCount++;
      await productObject.save();

      if (!productObject.isUnlimitedStock && productObject.googleShopFlag) {
        let newProductObject = await Product.findOne({ _id: product.product }).select([
          "name",
          "isActive",
          "isDraft",
          "googleShopFlag",
          "price",
          "mrp",
          "weight",
        ]);

        await productUpdateToGoogleShop(newProductObject, true);
      }
    }

    // to send notification to merchant
    await Notification({
      title:
        "New order has been placed for SKU:" + orderProduct.products.map((prod) => prod.sku + " "),
      itemId: orderProduct.id,
      subject: "New Order Placed",
      receiverId: merchantData.user,
    }).save();
    io.emit("newOrderProduct", merchantData.user);

    return orderProduct;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

const googleSheet = async (values) => {
  try {
    const auth = new google.auth.GoogleAuth({
      keyFile: keys.googleSheet.keyFileName,
      scopes: keys.googleSheet.url,
    });

    // Create client instance for auth
    const client = await auth.getClient();

    // Instance of Google Sheets API
    const googleSheets = google.sheets({ version: "v4", auth: client });

    const spreadsheetId = keys.googleSheet.spreadSheetId;

    // Write row(s) to spreadsheet
    await googleSheets.spreadsheets.values.append({
      auth,
      spreadsheetId,
      range: "Sheet1!A:F",
      valueInputOption: "USER_ENTERED",
      resource: {
        values,
      },
    });
  } catch (error) {
    console.error(error);
  }
};
