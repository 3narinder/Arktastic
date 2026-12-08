// Loading models
const { validationResult } = require("express-validator");
const keys = require("../config/keys.js");
const moment = require("moment");

const { applyTempCartCoupon, applyCoupon } = require("./couponController");
const Customer = require("../models/customerModel.js");
const Product = require("../models/productModel.js");
const Address = require("../models/addressModel.js");
const User = require("../models/userModel");
const OfferTags = require("../models/offerTagsModel");
const orderProduct = require("../models/orderProductModel.js");

const Coupon = require("../models/couponModel.js");
const { mailer, dataSpecific } = require("../config/keys");
const { abandonedCartTemplate } = require("../constants/mails");

const sgMail = require("@sendgrid/mail");
sgMail.setApiKey(String(mailer.apiKey));

exports.getCustomerList = async (req, res) => {
  const {
    search,
    sortby = "createdAt",
    sortdirection = "desc",
    pagenumber = 1,
    pagesize = 30,
    datestart,
    dateend,
    abandoned,
  } = req.query;

  let sort = {};
  let query = { $text: { $search: search } };
  let searchq = {};

  console.log(req.query);

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    if (search) {
      // query.firstName = { $regex: search, $options: "i" };s
      const users = await User.find(query, { score: { $meta: "textScore" } })
        .sort({ score: { $meta: "textScore" } })
        .select("_id");
      if (!users) {
        return res.status(500).json({ msg: "no customer found" });
      }
      searchq.user = users;
    }

    abandoned && (searchq["cart.products.0"] = { $exists: true });
    datestart &&
      (searchq["cart.updatedAt"] = { $gte: new Date(datestart), $lt: new Date(dateend) });
    sort[String(sortby)] = sortdirection;

    const customers = await Customer.find(searchq)
      .populate("user")
      .populate("cart.products.product", [
        "images",
        "slug",
        "merchant",
        "price",
        "rawPrice",
        "name",
      ])
      .populate("wishlist", ["images"])
      .sort(sort)
      .limit(Number(pagesize))
      .skip(pagesize * (pagenumber - 1));

    const totalCustomerCount = await Customer.countDocuments(searchq);

    return res.status(200).json({
      customers,
      totalCustomerCount,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting customers" });
  }
};

exports.getCustomerDetail = async (req, res) => {
  let userId = req.user.id;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const customer = await Customer.findOne({ user: userId })
      .populate("user", ["firstName", "lastName", "email"])
      .populate("wishlist")
      .populate("address");

    if (!customer) {
      return res.status(400).json({ msg: "Please complete your details" });
    }

    res.json(customer);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error Reading customer profile" });
  }
};

exports.getCustomerDetailForEmail = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let user = await User.findOne({ email: req.query.email }).select("_id");
    if (!user) {
      return res.status(200).json({ msg: "This email has no registered user" });
    }

    const customer = await Customer.findOne({ user: user._id })
      .populate("cart.products.product", [
        "name",
        "brand",
        "department",
        "images",
        "merchant",
        "sizes",
        "slug",
        "sizes",
      ])
      .populate("user", ["firstName", "lastName", "email"])
      .populate("wishlist")
      .populate("address");

    if (!customer) {
      return res.status(400).json({ msg: "No customer found for this email" });
    }

    console.log(customer._id);
    const orders = await orderProduct
      .find({ customer: customer._id, paymentReceived: true })
      .populate("products.product", [
        "name",
        "brand",
        "color",
        "images",
        "weight",
        "price",
        "slug",
        "productTag",
      ])
      .populate("pickupAddress");

    res.json({ customer, orders });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error Reading customer profile" });
  }
};

exports.customerSearch = async (req, res) => {
  try {
    const { search } = req.body;
    let query = {
      role: "ROLE_CUSTOMER",
      $text: { $search: search },
    };
    let users = await User.find(query, { score: { $meta: "textScore" } })
      .sort({ score: { $meta: "textScore" } })
      .limit(5)
      .select(["firstName", "lastName", "email"]);

    return res.status(200).json(users);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting customer" });
  }
};

exports.getSingleCustomer = async (req, res) => {
  const { customerId } = req.params;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let customer = await Customer.findById(customerId).populate("user");
    res.status(200).json(customer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting customer" });
  }
};

exports.removeCustomer = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await Customer.findById(id)
      .populate("user", ["_id"])
      .populate("address", ["_id"])
      .select(["user", "address"]);

    if (!customer) {
      return res.json({ msg: "customer is already removed" });
    }
    const { user, address } = customer;

    address && (await Address.findByIdAndDelete(address._id));
    user && (await User.findByIdAndDelete(user._id));
    customer && (await Customer.findByIdAndDelete(id));

    return res.status(200).json({ msg: "customer removed completely" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error in removing customer" });
  }
};

exports.updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      email,
      firstName,
      lastName,
      isBanned,
      isFirstTime,
      country,
      state,
      street,
      suburb,
      zipcode,
    } = req.body;

    const userData = {
      email,
      firstName,
      lastName,
      isBanned,
      isFirstTime,
    };

    const addressData = {
      country,
      state,
      street,
      suburb,
      zipcode,
    };

    const customer = await Customer.findById(id)
      .populate("user", ["_id"])
      .populate("address", ["_id"])
      .select(["user", "address"]);

    const { user, address } = customer;
    await Address.updateOne({ _id: address._id }, { $set: addressData });
    await User.updateOne({ _id: user._id }, { $set: userData });

    // res.json(await Customer.findById(id).populate("user").populate("address").select(["user", "address"]));
    return res.status(200).json({ msg: "updated Succesfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error in updating customer" });
  }
};

exports.updateCustomerBannedFlag = async (req, res) => {
  const { customerId } = req.params;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let customer = await Customer.findByIdAndUpdate(customerId).select("user");
    await User.updateOne(
      { _id: customer.user },
      {
        $set: { isBanned: req.body.isBanned },
      }
    );
    res.status(200).json(await Customer.findById(customerId).populate("user"));
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while updating banned flag customer" });
  }
};

// addToWishlist wishlist removeFromWishlist
exports.addToWishlist = async (req, res) => {
  try {
    const { productId } = req.params;

    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    const customer = await Customer.findOne({ user: req.user._id });
    const alreadyExists = customer.wishlist.find((p) => p._id.toString() === productId.toString());
    if (alreadyExists) {
      res.json({ msg: "Product already exists" });
    } else {
      customer.wishlist.push(productId);
      await customer.save();
      res.json({ message: "Added to wishlist" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while adding product to wishlist" });
  }
};

exports.getWishlist = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array()[0] });
    }

    const list = await Customer.findOne({ user: req.user._id })
      .select("wishlist")
      .populate("wishlist");

    res.json(list);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting wishlist" });
  }
};

exports.removeFromWishlist = async (req, res) => {
  const { productId } = req.params;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    await Customer.updateOne({ user: req.user._id }, { $pull: { wishlist: productId } });

    res.json({ message: "Removed from wishlist" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error removing product from wishlist" });
  }
};

exports.addProductToCart = async (req, res) => {
  const { cart } = req.body;
  let products = [];
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const customer = await Customer.findOne({ user: req.user.id }).select("cart");

    if (!customer) return res.status(400).json({ msg: "Not a valid customer." });

    for (let i = 0; i < cart.products.length; i++) {
      let object = {};

      object.product = cart.products[Number(i)].product._id;
      object.quantity = cart.products[Number(i)].quantity;
      object.size = cart.products[Number(i)].size;
      object.sku = cart.products[Number(i)].sku;

      // get price for creating total
      let productFromDb = await Product.findById(cart.products[Number(i)].product._id).select([
        "price",
        "sizes",
        "rawPrice",
        "merchant",
        "color",
        "totalStockCount",
      ]);
      if (!productFromDb) continue;
      object.color = productFromDb.color;
      object.merchant = productFromDb.merchant;
      object.price = productFromDb.price;
      object.rawPrice = productFromDb.rawPrice;
      object.actQty = productFromDb.totalStockCount;

      products.push(object);
    }

    customer.cart.products = products;
    await customer.save();
    res.json({ customer: customer.cart, errors });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error adding product to cart" });
  }
};

exports.getTemporaryCartDetails = async (req, res) => {
  const { cart, coupon, shipmentMode } = req.body;
  let errors = [];
  try {
    // Validation
    const validationErrors = validationResult(req);
    if (!validationErrors.isEmpty()) {
      return res.status(400).json(validationErrors.array()[0]);
    }

    let cartSubTotal = 0;
    for (let product of cart.products) {
      let productFromDb = await Product.findById(product.product._id).select([
        "sizes",
        "isActive",
        "isDraft",
        "isUnlimitedStock",
        "price",
      ]);
      if (productFromDb.isDraft || !productFromDb.isActive) {
        errors.push("Please remove unavailable product from cart");
        product.quantity = 0;
      }

      if (productFromDb.isUnlimitedStock) {
        for (let size of product.product.sizes) {
          size.quantity = Number(keys.dataSpecific.unlimitedStockLimit);
        }
      }

      for (let size of productFromDb.sizes) {
        if (size.name === product.size) {
          if (productFromDb.isUnlimitedStock) {
            size.quantity = Number(keys.dataSpecific.unlimitedStockLimit);
          }
          if (product.quantity > size.quantity || product.quantity == 0) {
            errors.push("Please remove unavailable product from cart to continue");
            product.quantity = 0;
            break;
          }
        }
      }

      let price;
      if (product?.product?.productTag) {
        let offerTag = product?.product?.productTag;
        // let offerTag = await OfferTags.findOne({ name: product.product.productTag });
        if (offerTag && offerTag.tagType == "CHECKOUT") {
          price = (productFromDb.price * (1 - offerTag.checkoutOff / 100)).toFixed(2);
          product.discount = (productFromDb.price - price).toFixed(2);
        } else {
          price = productFromDb.price;
        }
      } else {
        price = productFromDb.price;
      }
      cartSubTotal = cartSubTotal + price * product.quantity;
      product.price = productFromDb.price;
    }
    let shipmentTime = null;

    if (cart.products?.some((el) => String(el.merchant) === dataSpecific.koreanMerchantId)) {
      if (cart.products?.filter((el) => el.quantity > el.actQty).length >= 1) {
        shipmentTime = "5-7 days";
      } else {
        shipmentTime = "1-2 days";
      }
    }

    cart.cartSubTotal = cartSubTotal.toFixed(2);

    if (shipmentMode && shipmentMode == "EXPRESS") cart.shipmentMode = "EXPRESS";
    else cart.shipmentMode = "STANDARD";

    //shipment mode related calculation
    if (cart.cartSubTotal <= 45) {
      if (shipmentMode == "EXPRESS") cart.deliveryCharges = 12;
      else cart.deliveryCharges = 7.95;
    } else if (cart.cartSubTotal > 45 && cart.cartSubTotal <= 110) {
      if (shipmentMode == "EXPRESS") cart.deliveryCharges = 10;
      else cart.deliveryCharges = 0;
    } else {
      cart.shipmentMode = "EXPRESS";
      cart.deliveryCharges = 0;
    }
    cart.shipmentTime = shipmentTime;
    cart.cartTotal = (Number(cart.cartSubTotal) + cart.deliveryCharges).toFixed(2);

    // call coupon logic
    if (coupon) await applyTempCartCoupon(coupon, cart, errors, true);
    else if (cart.coupon) await applyTempCartCoupon(cart.coupon, cart, errors, false);

    res.json({ customer: cart, errors });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while getting temporary cart" });
  }
};

exports.updateCart = async (req, res) => {
  const { quantityUpdate, removeProduct, coupon, shipmentMode } = req.body;
  let errors = [];
  try {
    // Validation
    const validationErrors = validationResult(req);
    if (!validationErrors.isEmpty()) {
      return res.status(400).json(validationErrors.array()[0]);
    }

    let customer = await Customer.findOne({ user: req.user.id }).populate({
      path: "cart.products.product",
      model: "Product",
      select: [
        "name",
        "brand",
        "department",
        "images",
        "merchant",
        "sizes",
        "slug",
        "rawPrice",
        "productTag",
        "price",
      ],
    });

    // populate(
    //   "cart.products.product",
    //   ["name", "brand", "department", "images", "merchant", "sizes", "slug", "rawPrice"]
    // )

    for (let product of customer.cart.products) {
      let productFromDb = await Product.findById(product.product._id).select([
        "sizes",
        "isActive",
        "isDraft",
        "isUnlimitedStock",
        "price",
        "totalStockCount",
      ]);

      product.price = productFromDb.price;

      if (productFromDb.isDraft || !productFromDb.isActive) {
        errors.push("Please remove unavailable product from cart");
        product.quantity = 0;
      }

      if (productFromDb.isUnlimitedStock) {
        for (let size of product.product.sizes) {
          size.quantity = keys.dataSpecific.unlimitedStockLimit;
        }
      }

      //updating quantity
      if (
        quantityUpdate &&
        quantityUpdate.product &&
        quantityUpdate.product._id == product.product._id &&
        quantityUpdate.product.size == product.size
      ) {
        if (productFromDb.isUnlimitedStock) {
          if (quantityUpdate.product.quantity > keys.dataSpecific.unlimitedStockLimit)
            errors.push("Please remove unavailable product from cart to continue");
          else product.quantity = quantityUpdate.product.quantity;
        } else {
          for (let size of productFromDb.sizes) {
            if (size.name === quantityUpdate.product.size) {
              if (quantityUpdate.product.quantity > size.quantity || product.quantity == 0) {
                errors.push("Please remove unavailable product from cart to continue");
              } else product.quantity = quantityUpdate.product.quantity;
              break;
            }
          }
        }
      } else {
        for (let size of productFromDb.sizes) {
          if (size.name === product.size) {
            if (productFromDb.isUnlimitedStock) {
              size.quantity = keys.dataSpecific.unlimitedStockLimit;
            }

            if (product.quantity > size.quantity || product.quantity == 0) {
              errors.push("Please remove unavailable product from cart to continue");
              product.quantity = 0;
              break;
            }
          }
        }
      }
    }

    //removing product
    if (removeProduct && removeProduct.product) {
      for (let index of customer.cart.products.keys()) {
        if (
          removeProduct.product._id == customer.cart.products[Number(index)].product._id &&
          removeProduct.product.size == customer.cart.products[Number(index)].size
        ) {
          customer.cart.products.splice(index, 1);
        }
      }
    }

    let cartSubTotal = 0;
    for (let product of customer.cart.products) {
      let price;
      if (product?.product?.productTag) {
        let offerTag = product?.product?.productTag;
        // let offerTag = await OfferTags.findOne({ name: product.product.productTag });
        if (offerTag && offerTag.tagType == "CHECKOUT") {
          price = (product.product.price * (1 - offerTag.checkoutOff / 100)).toFixed(2);
          product.discount = (product.product.price - price).toFixed(2);
        } else {
          price = product.product.price;
        }
      } else {
        price = product.product.price;
      }
      cartSubTotal = cartSubTotal + price * product.quantity;
    }
    customer.cart.cartSubTotal = cartSubTotal.toFixed(2);

    if (shipmentMode && shipmentMode == "EXPRESS") customer.cart.shipmentMode = "EXPRESS";
    else customer.cart.shipmentMode = "STANDARD";

    //shipment mode related calculation
    if (customer.cart.cartSubTotal <= 45) {
      if (shipmentMode == "EXPRESS") customer.cart.deliveryCharges = 12;
      else customer.cart.deliveryCharges = 7.95;
    } else if (customer.cart.cartSubTotal > 45 && customer.cart.cartSubTotal <= 110) {
      if (shipmentMode == "EXPRESS") customer.cart.deliveryCharges = 10;
      else customer.cart.deliveryCharges = 0;
    } else {
      customer.cart.shipmentMode = "EXPRESS";
      customer.cart.deliveryCharges = 0;
    }
    let shipmentTime = null;

    if (
      customer.cart.products?.some((el) => String(el.merchant) === dataSpecific.koreanMerchantId)
    ) {
      if (customer.cart.products?.filter((el) => el.quantity > el.actQty).length >= 1) {
        shipmentTime = "5-7 days";
      } else {
        shipmentTime = "1-2 days";
      }
    }

    customer.cart.shipmentTime = shipmentTime;

    customer.cart.cartTotal = (customer.cart.cartSubTotal + customer.cart.deliveryCharges).toFixed(
      2
    );

    // call coupon logic
    if (coupon) await applyCoupon(coupon, customer, errors, true);
    else if (customer.cart.coupon) await applyCoupon(customer.cart.coupon, customer, errors, false);

    await customer.save();

    res.json({ customer: customer.cart, errors });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while updating cart" });
  }
};

exports.getCart = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const customer = await Customer.findOne({
      user: req.user._id,
    }).populate("cart.products.product", [
      "name",
      "brand",
      "department",
      "images",
      "merchant",
      "sizes",
      "slug",
      "sizes",
    ]);
    if (customer.cart) {
      const { products, cartTotal, cartSubTotal, deliveryCharges } = customer.cart;
      res.json({
        products,
        cartTotal,
        cartSubTotal,
        deliveryCharges,
        coupon: customer.cart?.coupon,
        discounted: customer.cart?.discounted,
        couponMessage: customer.cart?.couponMessage,
      });
    } else {
      res.json();
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while fetching cart detail" });
  }
};

exports.emptyCart = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    const customer = await Customer.findOne({ user: req.user._id });
    customer.cart.products = [];
    customer.cart.cartTotal = 0;
    customer.cart.cartSubTotal = 0;
    customer.cart.deliveryCharges = 0;
    await customer.save();
    res.json({ message: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error while emptying the cart" });
  }
};

exports.getAdminSideSingleCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    let customer = await Customer.findById(id).populate(["user", "address"]);
    const orders = await orderProduct.find({ customer: id }).count();

    return res.status(200).json({ customer, orders });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error in getting customer" });
  }
};

exports.triggerAbandonedCartMail = async (req, res) => {
  let query = {};
  const {
    datestart,
    dateend,
    customerType,
    offerType,
    couponCode,
    couponTime,
    giftprice,
    giftexpiry,
  } = req.body;

  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    query["cart.products.0"] = { $exists: true };
    datestart && (query["cart.updatedAt"] = { $gte: new Date(datestart), $lte: new Date(dateend) });
    if (customerType == "NEW_PURCHASE") query.purchaseCount = 0;
    else if (customerType == "REGULAR_PURCHASE") query.purchaseCount > 0;

    const customers = await Customer.find(query)
      .populate("user")
      .populate("cart.products.product", ["name", "isActive", "images", "isDraft", "slug"]);

    let couponMsg;
    if (offerType == "COUPON") {
      let coupon = await Coupon.findOne({ name: couponCode.toUpperCase() });
      if (!coupon) return res.status(500).json({ msg: "Coupon Code not Valid" });
      couponMsg = `${
        coupon.couponType == "PERCENTAGE"
          ? `${coupon.discountPercentage}%`
          : `${coupon.discountAmount}$`
      }`;
    }

    for (let customer of customers) {
      if (customer.user.provider === "guest") continue;
      const { products } = customer.cart;
      try {
        //refresh there cart products
        for (let index = products.length - 1; index >= 0; index--) {
          if (
            !products[Number(index)].product.isActive ||
            products[Number(index)].product.isDraft
          ) {
            products.splice(index, 1);
          }
        }

        if (products.length == 0) continue;

        products.sort((a, b) => a + b);
        let name;
        if (offerType == "GIFT_CARD") {
          let validCode = true;
          while (validCode) {
            name = Math.random().toString(20).substr(2, 8).toUpperCase();
            let isCoupon = await Coupon.findOne({ name });
            if (!isCoupon) {
              validCode = false;
            }
          }

          let coupon = new Coupon({
            name,
            discountAmount: giftprice,
            user: customer.user._id,
            couponType: "GIFT_CARD",
            minCartAmount: 0,
            startDate: Date.now(),
            allowedMaxDiscount: giftprice,
            expiryDate: moment(giftexpiry),
          });

          await coupon.save();
        }

        //triggering mail
        const message = {
          to: customer.user.email,
          from: "no-reply@arktastic.com",
          subject: "Oops! You forgot something",
          html: abandonedCartTemplate(
            offerType,
            couponCode,
            couponMsg,
            giftprice,
            name,
            products,
            moment(couponTime).format("ll"),
            moment(giftexpiry).format("ll")
          ),
        };
        await sgMail.send(message);
      } catch (error) {
        console.error(error);
        continue;
      }
    }

    return res.status(200).json({ msg: "Done" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "Error in getting customer" });
  }
};
