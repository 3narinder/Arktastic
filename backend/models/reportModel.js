const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const ReportSchema = mongoose.Schema(
  {
    metaData: {
      // productName,
      // _id
    },
    name: String,
    metrics: {
      // views
    },
    previous: {},
    reportType: {
      type: String,
      enum: ["ProductMetrics", "SearchMetrics", "CouponMetrics"],
    },
    reportFrequency: {
      type: String,
      default: "Daily",
      enum: ["Daily", "Weekly", "15D", "Monthly"],
    },
    message: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

//  types
// product, Views

// product Views
// -- product
// views + 1

// product sold
// -- product
// sold + 1, if total <=5 THEN remaining Total - 1

// Online Searches
// -- query
// counter +1

// Sales by Discount
// Coupon
// gross sale, discounted, net sales, total sales

// Customers Reports
// customer
// One Time Order Customers, Returning Customers, Loyal Customers

//  upcoming Profit margin,
module.exports = mongoose.model("Report", ReportSchema);
