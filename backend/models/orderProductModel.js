const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

// @Decision -- Slugify urls
// Mongoose.plugin(slug);

const orderProductSchema = new mongoose.Schema(
  {
    paymentReceived: {
      type: Boolean,
      default: false,
    },
    partialOrderDetails: {
      products: [
        {
          type: ObjectId,
          ref: "Product",
        },
      ],
      trackingNumber: String,
      trackingUrl: String,
    },
    // products from same merchant will be grouped here
    products: [
      {
        product: {
          type: ObjectId,
          ref: "Product",
        },
        quantity: Number,
        rawPrice: Number,
        price: Number,
        actQty: Number,
        // discount for single quantity
        discount: {
          type: Number,
          default: 0,
        },
        color: String,
        size: String,
        sku: String,
      },
    ],
    customer: {
      type: ObjectId,
      ref: "Customer",
    },
    order: {
      type: ObjectId,
      ref: "Order",
    },
    merchant: {
      type: ObjectId,
      ref: "Merchant",
    },
    pickupAddress: {
      type: ObjectId,
      ref: "Address",
    },
    deliverAddress: {
      type: ObjectId,
      ref: "Address",
    },
    price: Number,
    deliveryAgent: String,
    invoice: String,
    customsInvoice: String,
    invoiceID: String,
    // parcel related details
    weight: {
      type: Number,
      default: 0,
      min: [0, "Not valid number for weight"],
    },
    height: {
      type: Number,
      default: 0,
      min: [0, "Not valid number for height"],
    },
    length: {
      type: Number,
      default: 0,
      min: [0, "Not valid number for length"],
    },
    width: {
      type: Number,
      default: 0,
      min: [0, "Not valid number for width"],
    },
    scheduledPickupDate: { type: Date },
    deliveryDate: { type: Date },
    returnEligibilityDate: { type: Date },

    // here comes delivery Agent related details
    trackingNumber: String,
    trackingUrl: String,
    deliveryLabelUrl: String,
    deliveryReference: String,
    deliveryOrderUrl: String,
    deliveryCost: Number,

    // flag to track pay out to merchant
    isPaid: {
      type: Boolean,
      default: false,
    },
    orderStatus: {
      type: String,
      default: "Order Placed",
      enum: [
        "Order Placed",
        "Accepted",
        "Ready to Process",
        "Partially Processed",
        "Shipment Booked",
        "Dispatched",
        "On its way",
        "Out For Delivery",
        "Cancelled",
        "Delivered",
        "Return Requested",
        "Returning",
        "Returned",
      ],
    },
    processingStatus: {
      type: String,
      default: "NOT_PROCESSED",
      enum: [
        "NOT_PROCESSED",
        "PARTIALLY_PROCESSED",
        "FULLY_PROCESSED",
        "LOCAL",
        "CART_CREATED",
        "CART_CHECKED",
        "ON_PRIORITY",
      ],
    },
    transactionId: {
      type: String,
      default: undefined,
    },
    payoutAmounts: {
      importDuty: {
        type: Number,
        default: 0,
        min: [0, "not a valid cost"],
      },
      delivery: {
        type: Number,
        default: 0,
        min: [0, "not a valid cost"],
      },
      rawTotal: {
        type: Number,
        default: 0,
        min: [0, "not a valid cost"],
      },
    },
    //customer message can add by admin + Logger data
    messageLogs: [{ type: ObjectId, ref: "Logger" }],

    //checkpoint of last location field need to be added
  },
  { timestamps: true }
);

module.exports = mongoose.model("OrderProduct", orderProductSchema);
