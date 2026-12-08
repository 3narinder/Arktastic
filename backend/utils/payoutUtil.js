const Merchant = require("../models/merchantModel.js");
const { searchFromArrayOfObject } = require("./helpers");

exports.payoutCalculation = async (orderProduct) => {
  try {
    let total = 0;

    const merchant = await Merchant.findById(orderProduct.merchant._id);

    for (let weightBracket of merchant.weightBrackets) {
      if (
        orderProduct.weight / 1000 >= weightBracket.minWeight &&
        orderProduct.weight / 1000 < weightBracket.maxWeight
      ) {
        orderProduct.payoutAmounts.delivery = weightBracket.nativePrice;
        break;
      }
    }

    let singleAmount;
    if (merchant.payoutCalculationType === "MERCHANTBASED") {
      for (let product of orderProduct.products) {
        total = total + product.rawPrice * product.quantity;
      }
      total = total * (1 - merchant.cutPercentage / 100);
    } else {
      for (let product of orderProduct.products) {
        let brand = searchFromArrayOfObject(product.brandSlug, "brandSlug", merchant.brands);
        if (brand) {
          singleAmount = product.rawPrice * product.quantity * (1 - brand.cutAmount / 100);
        } else {
          singleAmount = product.rawPrice * product.quantity * (1 - merchant.cutPercentage / 100);
        }
        total = total + singleAmount;
      }
    }

    orderProduct.payoutAmounts.rawTotal = total;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
