// Loading models
const { validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");

const User = require("../models/userModel");
const Admin = require("../models/adminModel");
const Address = require("../models/addressModel.js");

//CSV
const Papa = require("papaparse");
const fs = require("fs");
const orderModel = require("../models/orderModel");
const customerModel = require("../models/customerModel");
const orderProductModel = require("../models/orderProductModel");
const productModel = require("../models/productModel");
const Merchant = require("../models/merchantModel");

const { fileStorage } = require("../config/keys.js");
const moment = require("moment");
const keys = require("../config/keys.js");
const { error } = require("console");

exports.createAdmin = async (req, res) => {
  const {
    email,
    firstName,
    lastName,
    gender,
    permissions,
    teams,
    address,
    password,
  } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let user = await User.findOne({ email });

    if (user) {
      return res.status(400).json({ msg: "email address is already in use." });
    }

    const salt = await bcrypt.genSalt(10);
    let pass = await bcrypt.hash(password, salt);

    user = new User({
      email,
      password: pass,
      firstName,
      lastName,
      isActivated: true,
      role: "ROLE_ADMIN",
    });

    const adminAddress = await new Address({
      phoneNumber: address.phoneNumber,
      country: address.country,
      countryIso: address.countryIso,
      state: address.state,
      suburb: address.suburb,
      street: address.street,
      zipcode: address.zipcode,
    }).save();

    const newAdmin = new Admin({
      user,
      gender,
      permissions,
      teams,
      address: adminAddress,
    });

    newAdmin.user = await user.save();
    return res.status(201).json(await newAdmin.save());
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error creating admin" });
  }
};

exports.getAdminList = async (req, res) => {
  try {
    res
      .status(200)
      .json(
        await Admin.find().populate("user", ["firstName", "lastName", "email"])
      );
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error getting admin list." });
  }
};

exports.getAdmin = async (req, res) => {
  const { id } = req.user;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    res.json(await Admin.findOne({ user: id }));
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error while fetching Admin." });
  }
};

exports.getAdminById = async (req, res) => {
  const { id } = req.params;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    res.json(await Admin.findById(id));
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error while fetching Admin." });
  }
};

exports.updateAdmin = async (req, res) => {
  const { id } = req.params;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    console.log(id);
    console.log(req.body);
    res.json(
      await Admin.findByIdAndUpdate(
        id,
        {
          $set: req.body,
        },
        {
          new: true,
        }
      )
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error while updating Admin." });
  }
};

exports.getAdminSupportAvailability = async (req, res) => {
  try {
    let callCount = await Admin.countDocuments({ callAvailability: true });
    let chatCount = await Admin.countDocuments({ chatAvailability: true });

    let response = {
      callAvailability: false,
      chatAvailability: false,
    };
    if (callCount > 0) response.callAvailability = true;
    if (chatCount > 0) response.chatAvailability = true;

    res.json(response);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ msg: "Error while getting AdminSupportAvailability." });
  }
};

// CVS sheet
exports.getOrderCustomersDemand = async (req, res) => {
  try {
    let orders = await orderModel
      .find({
        paymentReceived: true,
        paymentApproved: true,
        // createdAt: {
        //   $gte: "2023-01-01T00:00:00.849+00:00",
        //   $lte: "2024-11-17T00:00:00.849+00:00",
        // },
      })
      .populate({
        path: "orderBy",
        model: "Customer",
        populate: {
          path: "user",
          model: "User",
          select: ["email", "firstName", "lastName", "phoneNumber", "isBanned"],
        },
      })
      .populate({
        path: "orderBy",
        model: "Customer",
        populate: {
          path: "address",
          model: "Address",
          select: ["phoneNumber", "country", "state", "suburb", "street"],
        },
      });

    let customers = [];
    for (let order of orders) {
      if (
        order?.orderBy?.user?.isBanned === false &&
        order?.orderBy?.address?.phoneNumber?.countryCode &&
        order?.orderBy?.address?.phoneNumber?.number
      ) {
        customers.push({
          date: moment(order.createdAt).format("DD_MM_YY") + ".",
          name:
            order?.orderBy?.user?.firstName +
              " " +
              order?.orderBy?.user?.lastName || "",

          address:
            order?.orderBy?.address?.street +
            "," +
            order?.orderBy?.address?.suburb +
            "," +
            order?.orderBy?.address?.state +
            "," +
            order?.orderBy?.address?.country,

          email: order?.orderBy?.user?.email,
          // countryCode: order.orderBy.address.phoneNumber.countryCode,
          number:
            order?.orderBy?.address?.phoneNumber?.countryCode +
            " " +
            order?.orderBy?.address?.phoneNumber?.number,
          amount: order.totalAmount,
          times: order.orderBy.purchaseCount,
        });
      }
    }

    // customers.push({
    //   name: order.orderBy.user.firstName,
    //   email: order.orderBy.user.email,
    //   countryCode: order.orderBy.address.phoneNumber.countryCode,
    //   number: order.orderBy.address.phoneNumber.number,
    // });
    let jsonObject = customers.map(JSON.stringify);

    let uniqueSet = new Set(jsonObject);
    let uniqueArray = Array.from(uniqueSet).map(JSON.parse);

    let a1 = Papa.unparse(JSON.stringify(uniqueArray), {
      delimiter: ",",
      header: true,
      skipEmptyLines: false,
    });
    fs.writeFileSync(
      fileStorage.directoryParentPath + "orderByPhoneNumber.csv",
      a1
    );
    res.json(uniqueArray);
    // console.log(obj);
  } catch (error) {
    console.log(error);
    return res.status(400).json({ msg: "Error Creating customer profile" });
  }
};

exports.getCustomers = async (req, res) => {
  console.log("api customer");
  try {
    let customers = await customerModel
      .find({
        createdAt: {
          $gte: "2024-03-28T00:00:00.849+00:00",
          $lte: "2024-04-01T00:00:00.849+00:00",
        },
      })
      .populate({
        path: "user",
        model: "User",
        select: ["firstName", "lastName", "email", "isBanned", "phoneNumber"],
      })
      .populate({
        path: "cart.products.product",
        model: "Product",
        select: [
          "name",
          "brand",
          "color",
          "images",
          "weight",
          "price",
          "category",
        ],
      })
      .populate({
        path: "address",
        model: "Address",
        select: ["phoneNumber", "country", "state", "suburb", "street"],
      });

    let obj = {};
    let customersList = [];
    for (let customer of customers) {
      // console.log(`cart -> ${customer?.cart}`);
      if (customer?.user?.isBanned === false && customer?.purchaseCount >= 0) {
        customersList?.push({
          date: moment(customer?.createdAt).format("DD_MM_YY") + ".",
          name:
            customer?.user?.firstName + " " + customer?.user?.lastName || "",

          email: customer?.user?.email,
          phone:
            (customer?.user?.phoneNumber &&
              customer?.user?.phoneNumber?.number) ||
            "",

          address:
            customer?.address?.street +
            "," +
            customer?.address?.suburb +
            "," +
            customer?.address?.state,

          purchaseCount: customer?.purchaseCount,

          product: [
            ...new Set(
              customer?.cart?.products?.map((el) => el?.product?.name || "")
            ),
          ].join(","),
          brand: [
            ...new Set(
              customer?.cart?.products?.map((el) => el?.product?.brand || "")
            ),
          ].join(","),

          cartAmount: customer?.cart?.cartTotal,
        });
      }
    }

    // customers.push({
    //   name: order.orderBy.user.firstName,
    //   email: order.orderBy.user.email,
    //   countryCode: order.orderBy.address.phoneNumber.countryCode,
    //   number: order.orderBy.address.phoneNumber.number,
    // });
    let jsonObject = customersList.map(JSON.stringify);

    let uniqueSet = new Set(jsonObject);
    let uniqueArray = Array.from(uniqueSet).map(JSON.parse);

    //To get info which is not in all objects/customers
    let toMove = uniqueArray.find((el) => el?.phone);

    // console.log(toMove);
    uniqueArray.unshift(toMove);

    let a1 = Papa.unparse(JSON.stringify(uniqueArray), {
      delimiter: ",",
      header: true,
      skipEmptyLines: false,
    });
    fs.writeFileSync(fileStorage.directoryParentPath + "cartProducts2.csv", a1);
    res.json(uniqueArray);
    // console.log(uniqueArray);
  } catch (error) {
    console.log(error);
    return res.status(400).json({ msg: "Error Creating customer profile" });
  }
};

exports.advanceCase = async (req, res) => {
  try {
    let orders = await orderModel
      .find({
        // paymentReceived: true,
        // paymentApproved: true,
        createdAt: { $gte: "2022-01-01T00:00:00.849+00:00" },
      })
      .populate({
        path: "orderBy",
        model: "Customer",
        populate: {
          path: "user",
          model: "User",
          select: ["email", "firstName", "lastName", "isBanned", "phoneNumber"],
        },
      })
      .populate({
        path: "orderBy",
        model: "Customer",
        populate: {
          path: "address",
          model: "Address",
          select: ["phoneNumber"],
        },
      })
      .populate({
        path: "orderBy",
        model: "Customer",
        populate: {
          path: "address",
          model: "Address",
          select: ["phoneNumber", "country", "state", "suburb", "street"],
        },
      });
    let obj = {};
    let customers = [];
    for (let order of orders) {
      if (!obj[order.orderBy.user.email]) {
        obj[order.orderBy.user.email] = 1;
        // 1 times ordered
      } else if (obj[order.orderBy.user.email] === 1) {
        ++obj[order.orderBy.user.email];
        customers.push({
          date: moment(order.createdAt).format("DD_MM") + ".",
          name:
            order.orderBy.user.firstName + " " + order.orderBy.user.lastName ||
            "",
          address:
            order?.orderBy?.address?.street +
            "," +
            order?.orderBy?.address?.suburb +
            "," +
            order?.orderBy?.address?.state,

          email: order?.orderBy?.user?.email,
          number:
            order.orderBy.address.phoneNumber.countryCode +
            " " +
            order.orderBy.address.phoneNumber.number,
          amount: order.totalAmount,
          times: order.orderBy.purchaseCount,
        });
      }
    }

    // customers.push({
    //   name: order.orderBy.user.firstName,
    //   email: order.orderBy.user.email,
    //   countryCode: order.orderBy.address.phoneNumber.countryCode,
    //   number: order.orderBy.address.phoneNumber.number,
    // });
    let jsonObject = customers.map(JSON.stringify);

    let uniqueSet = new Set(jsonObject);
    let uniqueArray = Array.from(uniqueSet).map(JSON.parse);

    let a1 = Papa.unparse(JSON.stringify(uniqueArray), {
      delimiter: ",",
      header: true,
      skipEmptyLines: false,
    });
    fs.writeFileSync(fileStorage.directoryParentPath + "advance.csv", a1);
    res.json(uniqueArray);
    // console.log(obj);
  } catch (error) {
    console.log(error);
    return res.status(400).json({ msg: "Error Creating customer profile" });
  }
};

exports.getOrderCustomersDetails = async (req, res) => {
  try {
    let orders = await orderProductModel
      .find({
        paymentReceived: true,
        paymentApproved: true,
        // createdAt: {
        //   $gte: "2024-03-01T00:00:00.849+00:00",
        //   $lte: "2024-04-18T00:00:00.849+00:00",
        // },
      })
      .populate({
        path: "customer",
        model: "Customer",
        populate: {
          path: "user",
          model: "User",
          select: ["email", "firstName", "lastName", "phoneNumber"],
        },
      })
      .populate({
        path: "customer",
        model: "Customer",
        select: ["purchaseCount"],
        populate: {
          path: "address",
          model: "Address",
          select: ["phoneNumber", "country", "state", "suburb", "street"],
        },
      })
      .populate({
        path: "products.product",
        model: "Product",
        select: [
          "name",
          "brand",
          "color",
          "images",
          "weight",
          "price",
          "category",
        ],
      })
      .populate({
        path: "order",
        model: "Order",
        select: ["totalAmount"],
      })
      .populate({
        path: "merchant",
        model: "Merchant",
        select: ["_id", "name"],
      });

    let obj = {};
    let customers = [];
    for (let order of orders) {
      // console.log(order?.order?.totalAmount  607c8f816dc3a6cdf33ffed9);
      if (order?.customer?.purchaseCount > 0) {
        if (!obj[order?.customer?.user?.email]) {
          obj[order?.customer?.user?.email] = { maxOrder: 0, amounts: [] };
        }

        if (
          obj[order?.customer?.user?.email].maxOrder < order.order.totalAmount
        ) {
          obj[order?.customer?.user?.email].maxOrder = order.order.totalAmount;
          obj[order?.customer?.user?.email].amounts.push(
            order.order.totalAmount
          );
        }

        // console.log(order?.products?.map((el) => el.rawPrice));
        customers.push({
          date: moment(order.createdAt).format("DD_MM_YY") + ".",
          name:
            order?.customer?.user?.firstName +
              " " +
              order?.customer?.user?.lastName || "",
          products: [
            ...new Set(
              order?.products?.map(
                (el) => el?.product?.name + " (" + el?.quantity + ") " || ""
              )
            ),
          ].join(","),
          quantity: [
            ...new Set(
              order?.products?.map((el) => String(el?.quantity) || "")
            ),
          ].join(","),
          brands: [
            ...new Set(order?.products?.map((el) => el?.product?.brand || "")),
          ].join(","),
          rawPrice: [
            ...new Set(order?.products?.map((el) => el?.rawPrice || "")),
          ].join(","),
          address:
            order?.customer?.address?.street +
            "," +
            order?.customer?.address?.suburb +
            "," +
            order?.customer?.address?.state,

          email: order?.customer?.user?.email,
          number:
            order?.customer?.address?.phoneNumber?.countryCode +
            " " +
            order?.customer?.address?.phoneNumber?.number,
          times: order?.customer?.purchaseCount,
        });
      }
    }

    // customers.push({
    //   name: order.customer.user.firstName,
    //   email: order.customer.user.email,
    //   countryCode: order.customer.address.phoneNumber.countryCode,
    //   number: order.customer.address.phoneNumber.number,
    // });
    let jsonObject = customers.map(JSON.stringify);

    let uniqueSet = new Set(jsonObject);
    let uniqueArray = Array.from(uniqueSet).map(JSON.parse);

    let avg = (arr) => {
      let len = arr.length;
      let sum = 0;
      for (let am of arr) {
        sum += am;
      }
      return sum / len;
    };
    for (let cus of uniqueArray) {
      if (obj[cus.email]) {
        cus["maxOrder"] = obj[cus.email].maxOrder;
        cus["average"] = avg(obj[cus.email].amounts).toFixed(2);
      }
    }
    let fil = {};
    let final = [];

    for (let cus of uniqueArray) {
      if (!fil[cus.email]) {
        fil[cus.email] = 1;
        final.push(cus);
      }
    }

    let a1 = Papa.unparse(JSON.stringify(final), {
      delimiter: ",",
      header: true,
      skipEmptyLines: false,
    });
    fs.writeFileSync(
      fileStorage.directoryParentPath + "march2024Orders.csv",
      a1
    );

    // console.log(obj);
    res.json(final);
    // console.log(obj);
  } catch (error) {
    console.log(error);
    return res.status(400).json({ msg: "Error Creating customer profile" });
  }
};

exports.getOrderProductsCount = async (req, res) => {
  try {
    let orders = await orderProductModel
      .find({
        paymentReceived: true,
        paymentApproved: true,
        createdAt: {
          $gte: "2023-09-01T00:00:00.849+00:00",
          $lte: "2023-09-30T00:00:00.849+00:00",
        },
      })
      // .populate({
      //   path: "customer",
      //   model: "Customer",
      //   populate: {
      //     path: "user",
      //     model: "User",
      //     select: ["email", "firstName", "lastName", "phoneNumber"],
      //   },
      // })
      // .populate({
      //   path: "customer",
      //   model: "Customer",
      //   select: ["purchaseCount"],
      //   populate: {
      //     path: "address",
      //     model: "Address",
      //     select: ["phoneNumber", "country", "state", "suburb", "street"],
      //   },
      // })
      .populate({
        path: "products.product",
        model: "Product",
        select: [
          "_id",
          "name",
          "brand",
          "color",
          "images",
          "weight",
          "price",
          "category",
        ],
      });
    // .populate({
    //   path: "order",
    //   model: "Order",
    //   select: ["totalAmount"],
    // })
    // .populate({
    //   path: "merchant",
    //   model: "Merchant",
    //   select: ["_id", "name"],
    // });

    let obj = {};
    let customers = [];
    for (let order of orders) {
      for (let product of order.products) {
        if (product.product?.name) {
          if (!obj[product.product?._id]) {
            obj[product.product?._id] = {
              name: product.product?.name,
              brand: product.product?.brand,
              sold: 1,
            };
          } else {
            obj[product.product?._id]["sold"]++;
          }
        }
      }

      // console.log(order?.order?.totalAmount);
      // if (order?.orderBy?.address?.suburb?.lowerCase() === "clayton south") {
      // if (!obj[order?.customer?.user?.email]) {
      //   obj[order?.customer?.user?.email] = { maxOrder: 0, amounts: [] };
      // }

      // if (
      //   obj[order?.customer?.user?.email].maxOrder < order.order.totalAmount
      // ) {
      //   obj[order?.customer?.user?.email].maxOrder = order.order.totalAmount;
      //   obj[order?.customer?.user?.email].amounts.push(order.order.totalAmount);
      // }

      // console.log(order?.products?.map((el) => el.rawPrice));
      // customers.push({
      //   date: moment(order.createdAt).format("DD_MM_YY") + ".",
      //   name:
      //     order?.customer?.user?.firstName +
      //       " " +
      //       order?.customer?.user?.lastName || "",
      //   products: [
      //     ...new Set(
      //       order?.products?.map(
      //         (el) => el?.product?.name + " (" + el?.quantity + ") " || ""
      //       )
      //     ),
      //   ].join(","),
      //   quantity: [
      //     ...new Set(order?.products?.map((el) => String(el?.quantity) || "")),
      //   ].join(","),
      //   brands: [
      //     ...new Set(order?.products?.map((el) => el?.product?.brand || "")),
      //   ].join(","),
      //   rawPrice: [
      //     ...new Set(order?.products?.map((el) => el?.rawPrice || "")),
      //   ].join(","),
      //   address:
      //     order?.customer?.address?.street +
      //     "," +
      //     order?.customer?.address?.suburb +
      //     "," +
      //     order?.customer?.address?.state,

      //   email: order?.customer?.user?.email,
      //   number:
      //     order?.customer?.address?.phoneNumber?.countryCode +
      //     " " +
      //     order?.customer?.address?.phoneNumber?.number,
      //   times: order?.customer?.purchaseCount,
      // });
      // }
    }

    for (let key in obj) {
      customers.push(obj[key]);
    }

    // customers.push({
    //   name: order.customer.user.firstName,
    //   email: order.customer.user.email,
    //   countryCode: order.customer.address.phoneNumber.countryCode,
    //   number: order.customer.address.phoneNumber.number,
    // });
    let jsonObject = customers.map(JSON.stringify);

    let uniqueSet = new Set(jsonObject);
    let uniqueArray = Array.from(uniqueSet).map(JSON.parse);

    // let avg = (arr) => {
    //   let len = arr.length;
    //   let sum = 0;
    //   for (let am of arr) {
    //     sum += am;
    //   }
    //   return sum / len;
    // };
    // for (let cus of uniqueArray) {
    //   if (obj[cus.email]) {
    //     cus["maxOrder"] = obj[cus.email].maxOrder;
    //     cus["average"] = avg(obj[cus.email].amounts).toFixed(2);
    //   }
    // }
    let fil = {};
    let final = [];

    // for (let cus of uniqueArray) {
    //   if (!fil[cus.email]) {
    //     fil[cus.email] = 1;
    //     final.push(cus);
    //   }
    // }

    let a1 = Papa.unparse(JSON.stringify(customers), {
      delimiter: ",",
      header: true,
      skipEmptyLines: false,
    });
    fs.writeFileSync(fileStorage.directoryParentPath + "septProducts.csv", a1);

    // console.log(obj);
    res.json(customers);
    // console.log(obj);
  } catch (error) {
    console.log(error);
    return res.status(400).json({ msg: "Error Creating customer profile" });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const products = await productModel.find({
      merchant: "60dd827a83c12d09a52944c3",
      isActive: true,
      isDraft: false,
      googleShopFlag: true,
    });

    let productList = [];
    for (let product of products) {
      // console.log(product);
      // console.log(customer?.cart?.products?.product?.name);
      // if (product?.rawPrice * 1.1 * 1.65 + 55 + 25 >= product?.price) {
      productList.push({
        // date: moment(product?.createdAt).format("DD_MM_YY") + ".",
        id: product?._id,
        name: product?.name,
        brand: product?.brand,
        rawPrice: product?.rawPrice,
        price: product?.price,
      });
      // }
    }

    let jsonObject = productList.map(JSON.stringify);

    let uniqueSet = new Set(jsonObject);
    let uniqueArray = Array.from(uniqueSet).map(JSON.parse);

    //To get info which is not in all objects/customers
    // let toMove = uniqueArray.find((el) => el.phone);

    // console.log(toMove);
    // uniqueArray.unshift(toMove);

    let a1 = Papa.unparse(JSON.stringify(uniqueArray), {
      delimiter: ",",
      header: true,
      skipEmptyLines: false,
    });
    fs.writeFileSync(fileStorage.directoryParentPath + "productPrice.csv", a1);
    res.json(uniqueArray);
    console.log(uniqueArray);
  } catch (error) {
    console.log(error);
    return res.status(400).json({ msg: "Error Creating product" });
  }
};

exports.moveStock = async (req, res) => {
  console.log("REACHED MOVE STOCK");

  const products = await productModel.find({
    merchant: "63918c9c744c43ba9cf2d2e7",
    totalStockCount: { $gte: 0 },
    // isActive: false,
    // isDraft: false,
  });

  for (let product of products) {
    console.log(product);
    product.merchant = keys.dataSpecific.koreanMerchantId;
    product.isUnlimitedStock = true;
    await product.save();
  }

  res.json("Stock Moved");
};

exports.changeField = async (req, res) => {
  // console.log("change in progress");
  // const products = await productModel.updateMany(
  //   {
  //     merchant: "607c8f816dc3a6cdf33ffed9",
  //   },
  //   { $inc: { price: 5, mrp: 5, originalPrice: 5 } }
  // );
  // res.json("fields changed");

  const products = await productModel.find({
    merchant: "65127b5ea12171b6a0a9f175",
  });

  for (let product of products) {
    let name = product?.name;
    product.slug = name
      ?.toLowerCase()
      .replace(/\s+/g, "-") // Replace spaces with -
      .replace(/[^\w-]+/g, "") // Remove all non-word chars
      .replace(/--+/g, "-") // Replace multiple - with single -
      .replace(/^-+/, "") // Trim - from start of text
      .replace(/-+$/, "");

    await product.save();
  }

  res.json({ products: products?.length });
};

// product csv in mail download
// exports.getProductsFromMerchant = async (req, res) => {
//   const id = req.params.id;
//   try {
//     const products = await productModel.find({
//       merchant: id,
//       isActive: true,
//       isDraft: false,
//     });

//     let productList = [];
//     for (let product of products) {
//       // console.log(product);
//       // console.log(customer?.cart?.products?.product?.name);
//       if (product?.totalStockCount >= 1) {
//         productList.push({
//           date: moment(product?.createdAt).format("DD_MM_YY") + ".",
//           name: product?.name,
//           brand: product?.brand,
//           rawPrice: product?.rawPrice,
//           price: product?.price,
//         });
//       }
//     }

//     let jsonObject = productList.map(JSON.stringify);

//     let uniqueSet = new Set(jsonObject);
//     let uniqueArray = Array.from(uniqueSet).map(JSON.parse);

//     //To get info which is not in all objects/customers
//     // let toMove = uniqueArray.find((el) => el.phone);

//     // console.log(toMove);
//     // uniqueArray.unshift(toMove);

//     let a1 = Papa.unparse(JSON.stringify(uniqueArray), {
//       delimiter: ",",
//       header: true,
//       skipEmptyLines: false,
//     });
//     // fs.writeFileSync(fileStorage.directoryParentPath + "productPrice.csv", a1);
//     res.json(uniqueArray);
//     console.log(uniqueArray);
//   } catch (error) {
//     console.log(error);
//     return res.status(400).json({ msg: "Error Creating product" });
//   }
// };
