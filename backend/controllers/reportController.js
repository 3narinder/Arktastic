// Loading models
const { validationResult } = require("express-validator");
const Report = require("../models/reportModel");
const Product = require("../models/productModel");
const Customer = require("../models/customerModel");
const OrderProduct = require("../models/orderProductModel");
const Papa = require("papaparse");
const sgMail = require("@sendgrid/mail");
const fs = require("fs");
const { Blob } = require("buffer");
const moment = require("moment");
const { fileStorage } = require("../config/keys");
const { default: mongoose } = require("mongoose");

exports.list = async (req, res) => {
  let sort = {};
  let query = {};

  const {
    reportType,
    sortby = "metrics.count",
    sortdirection = -1,
    pagenumber = 1,
    pagesize = 30,
    date,
  } = req.query;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    reportType && (query["reportType"] = reportType);
    query = {
      ...query,
      createdAt: {
        $gte: date ? moment(date).startOf("day").toDate() : moment().startOf("day").toDate(),
        $lte: date ? moment(date).endOf("day").toDate() : moment().endOf("day").toDate(),
      },
    };

    if (reportType == "ProductMetrics") {
      query["metrics.count"] = {
        $gt: 2,
      };
    }

    sort[String(sortby)] = sortdirection;

    const reports = await Report.find(query)
      .sort(sort)
      .limit(Number(pagesize))
      .skip(pagesize * (pagenumber - 1));

    const total = await Report.countDocuments(query);

    return res.status(200).json({ reports, total });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting Reports." });
  }
};

exports.getProductInsights = async (req, res) => {
  let { sort, limit = 12, datestart, dateend } = req.query;
  try {
    // console.log(moment().subtract(1, "weeks").startOf("day").toDate());

    let sortStage1 = {
      count: -1,
    };

    let matchStage = {
      reportFrequency: "Daily",
      reportType: "ProductMetrics",
      createdAt: {
        $gte: datestart
          ? moment(datestart).startOf("day").toDate()
          : moment().subtract(1, "week").startOf("day").toDate(),
        $lte: dateend ? moment(dateend).endOf("day").toDate() : moment().endOf("day").toDate(),
      },
    };

    if (sort === "potential") {
      sortStage1 = { sold: -1, count: 1 };
    } else if (sort === "unpopular") {
      sortStage1 = { sold: 1, count: 1 };
    } else if (sort === "improve") {
      sortStage1 = { sold: 1, count: -1 };
      matchStage = {
        ...matchStage,
        "metrics.sold": null,
      };
    }

    let report = await Report.aggregate([
      {
        $match: matchStage,
      },
      {
        $group: {
          _id: "$name",
          image: { $first: "$metaData.image" },
          count: { $sum: "$metrics.count" },
          sold: { $sum: "$metrics.sold" },
        },
      },

      { $sort: sortStage1 },

      { $limit: limit },
      {
        $project: {
          count: 1,
          sold: 1,
          image: 1,
          percentage: { $multiply: [{ $divide: ["$sold", "$count"] }, 100] },
        },
      },
      { $sort: { percentage: -1 } },
    ]);

    // TO CALCULATE CONVERSION  = sold / count * 100
    await res.json(report);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting Reports." });
  }
};

exports.addReport = (reportType, name, metaData, inc, reportFrequency = "Daily") => {
  try {
    let createdAtF = {
      $gte: moment().startOf("day").toDate(),
      $lte: moment().endOf("day").toDate(),
    };

    if (reportFrequency === "Weekly") {
      createdAtF.$gte = moment().subtract(1, "weeks").startOf("day").toDate();
    } else if (reportFrequency === "Monthly") {
      createdAtF.$gte = moment().subtract(4, "weeks").startOf("day").toDate();
    }

    Report.findOne({
      createdAt: {
        $gte: moment().startOf("day").toDate(),
        $lte: moment().endOf("day").toDate(),
      },
      name,
      reportFrequency,
    }).then((res) => {
      if (!res || typeof res == null) {
        Report.findOne({
          createdAt: {
            $gte: moment().subtract(1, "day").startOf("day").toDate(),
            $lte: moment().subtract(1, "day").endOf("day").toDate(),
          },
          name,
          reportFrequency,
        }).then((resp) => {
          return Report.findOneAndUpdate(
            {
              createdAt: createdAtF,
              name,
              reportFrequency,
            },
            {
              $set: {
                reportType,
                name,
                metaData,
                reportFrequency,
                previous: resp?.metrics,
              },
              $inc: inc,
            },
            {
              upsert: true,
            }
          ).exec();
        });
      }

      return Report.findOneAndUpdate(
        {
          createdAt: createdAtF,
          name,
          reportFrequency,
        },
        {
          $set: {
            reportType,
            name,
            metaData,
            reportFrequency,
          },
          $inc: inc,
        },
        {
          upsert: true,
        }
      ).exec();
    });
  } catch (error) {
    console.error(error);
    return true;
  }
};

exports.addReportAsync = async (reportType, name, metaData, inc, reportFrequency = "Daily") => {
  try {
    let createdAtF = {
      $gte: moment().startOf("day").toDate(),
      $lte: moment().endOf("day").toDate(),
    };

    if (reportFrequency === "Weekly") {
      createdAtF.$gte = moment().subtract(1, "weeks").startOf("day").toDate();
    } else if (reportFrequency === "Monthly") {
      createdAtF.$gte = moment().subtract(4, "weeks").startOf("day").toDate();
    }

    let isReport = await Report.findOne({
      createdAt: {
        $gte: moment().startOf("day").toDate(),
        $lte: moment().endOf("day").toDate(),
      },
      name,
      reportFrequency,
    });

    if (!isReport || typeof isReport == null) {
      let createOne = await Report.findOne({
        createdAt: {
          $gte: moment().subtract(1, "day").startOf("day").toDate(),
          $lt: moment().subtract(1, "day").endOf("day").toDate(),
        },
        name,
        reportFrequency,
      });

      return await Report.findOneAndUpdate(
        {
          createdAt: createdAtF,
          name,
          reportFrequency,
        },
        {
          $set: {
            reportType,
            name,
            metaData,
            reportFrequency,
            previous: createOne?.metrics,
          },
          $inc: inc,
        },
        {
          upsert: true,
        }
      );
    }

    return await Report.findOneAndUpdate(
      {
        createdAt: createdAtF,
        name,
        reportFrequency,
      },
      {
        $set: {
          reportType,
          name,
          metaData,
          reportFrequency,
        },
        $inc: inc,
      },
      {
        upsert: true,
      }
    );
  } catch (error) {
    console.error(error);
    return true;
  }
};

exports.sendSchema = async (req, res) => {
  try {
    let { source } = req.params;
    let _source;

    if (source === "Product") {
      _source = Product;
    } else if (source === "OrderProduct") {
      _source = OrderProduct;
    } else {
      _source = Customer;
    }

    let _model = _source.schema.obj;
    res.json(_model);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error sending Schema." });
  }
};
Array.prototype.parse_populates = function () {
  // @input sample - ["createdAt", "user.firstName", "address*"]
  // "A.b" - for populate sepecific field
  // "A*" - to populate complete field
  // "A>b.c" - to populate field in array of object

  // EXPECTED OUTPUT
  // {
  //   path: "orderProducts",
  //   model: "OrderProduct",
  //   select: [
  //     "products",
  //     "orderStatus",
  //     "merchant",
  //     "pickupAddress",
  //     "deliverAddress",
  //     "price",
  //     "weight",
  //     "width",
  //     "height",
  //     "length",
  //     "messageLogs",
  //     "processingStatus",
  //   ],
  //   populate: [
  //     { path: "pickupAddress deliverAddress", model: "Address" },
  //     { path: "messageLogs", model: "Logger", select: ["message", "createdAt", "actionType"] },
  //     {
  //       path: "merchant",
  //       modal: "Merchant",
  //       select: ["name", "mainContact"],
  //     },
  //     {
  //       path: "products.product",
  //       model: "Product",
  //       select: ["name", "brand", "color", "images"],
  //     },
  //   ],
  // }

  // path: "customer",
  // select: ["user"],
  // populate: {
  //   path: "user",
  //   model: "User",
  //   select: ["firstName"],
  // }

  let populate = [];
  let select = [];
  let _tokenisation = {};

  let _schema = {};

  for (let _field of this) {
    // Tokenization

    let indexes = {
      select: [],
      model: [],
    };

    if (_field.includes("[") && _field.includes("]")) {
      // CASE OF CUSTOM MODEL
      indexes.model = [_field.indexOf("["), _field.indexOf("]") + 1];
    }
    if (_field.includes(">")) {
      indexes.key = [0, _field.indexOf(".")];
    } else {
      indexes.key = [0, _field.indexOf("[")];
    }
    if (_field.includes(".")) {
      // CASE OF SELECT FIELD
      for (let i = 0; i <= _field.length; i++) {
        if (_field[i] === ".") {
          indexes.select.push(i);
        }
      }
    }

    if (indexes.select.length > 1) {
      console.log(_field.split("."));
      indexes.key = _field.indexOf(".");
      // indexes.model = _field.split(".")[1].charAt(0).toUpperCase() + _field.split(".")[1].slice(1);
      // // COVER CUSTOM MODEL
      // indexes.populate = {
      //   path: _field.split(".")[1],
      //   model: _field.split(".")[1].charAt(0).toUpperCase() + _field.split(".")[1].slice(1),
      // };
    }
    _tokenisation[_field] = {
      indexes,
    };
  }

  let _s = [];
  let _k = "";
  let _m = "";

  for (let key of Object.keys(_tokenisation)) {
    let obj = {
      // key: key.slice(0, _tokenisation[key].indexes.key[1]),
      key: key.slice(0, _tokenisation[key].indexes.key[1])?.replace(">", "."),

      model: key.slice(
        _tokenisation[key].indexes.model[0] + 1,
        _tokenisation[key].indexes.model[1] - 1
      ),

      select: "",
    };

    // IF MODEL IS NOT GIVEN
    if (!obj.model || obj.model.length === 0) {
      // Fallback Model from Key

      obj = {
        ...obj,
        model: obj.key.split(".")[1].charAt(0).toUpperCase() + obj.key.split(".")[1].slice(1),
      };
    }

    // SELECT
    if (_tokenisation[key].indexes.select.length === 1) {
      obj.select = key.slice(_s + 1);
    }
    // for (let _s of _tokenisation[key].indexes.select) {
    //   console.log(`${key}-> ${_s}`);
    //   obj.select = key.slice(_s + 1);
    // }
    _tokenisation[key] = {
      // ..._tokenisation[key],
      ...obj,
    };
  }

  // for (let _token of Object.keys(_tokenisation)) {
  //   for (_c of _token) {
  //     console.log(_c);
  //   }
  // }

  console.log(JSON.stringify(_tokenisation));

  for (let key of Object.keys(_schema)) {
    // let tempField = key.includes(">")
    //   ? key.split(">")[1].charAt(0).toUpperCase() + key.split(">")[1].slice(1)
    //   : key.charAt(0).toUpperCase() + key.slice(1);
    // if (_schema[key].length == 0) {
    //   _select.push(key);
    // } else if (_schema[key].includes("*")) {
    //   _populate.push({ path: key, model: tempField });
    // } else if (key.includes(">")) {
    //   console.log("E");
    //   _populate.push({ path: key.replace(">", "."), model: tempField, select: _schema[key] });
    // } else {
    //   _populate.push({ path: key, model: tempField, select: _schema[key] });
    // }
  }
  return {
    populate,
    select,
  };
};

function flattenObj(obj, parent, res = {}) {
  for (let key in obj) {
    let propName = parent ? parent + "_" + key : key;
    if (typeof obj[key] == "object") {
      flattenObj(obj[key], propName, res);
    } else {
      res[propName] = obj[key];
    }
  }
  return res;
}

function sanitiseMongoRes(obj) {
  if (Array.isArray(obj)) {
    for (let _o of obj) {
      // console.log("1.->", _o);
      for (let key of Object.keys(_o)) {
        if (key === "_id") delete _o[key];
        if (!_o[key]) delete _o[key];
        else if (typeof _o[key] === "object") {
          sanitiseMongoRes(_o[key]);
        }
      }
    }
  } else {
    for (let key of Object.keys(obj)) {
      if (key === "_id") delete obj[key];
      if (!obj[key]) delete obj[key];
      else if (typeof obj[key] === "object") {
        sanitiseMongoRes(obj[key]);
      }
    }
  }
}
exports.generateSheet = async (req, res) => {
  const { source, conditions, op, filters, fields, sheet } = req.body;
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }
    let query = {};

    // Combinations
    // Product Based - means ehe product kis kis ne kharida hai
    // +SAME Customer n Orders Sheet - (name, email, phoneNumber, nOrders, address, what orders ? if possible) - Guest/No-Guest Bool
    // +SAME (just without filters) Customer all Sheet - (name, email, phoneNumber, etc) -  Guest/No-Guest Bool
    // Product based sheet (quantity) isDraft, isActive Bool

    // DATA

    // SOURCE  = customer / product / address Gotta cover populate part also

    // CONDITIONS   = [{}]
    //          field  = soldCount
    //          condition  = is/is_not/greaterThan/lessThan
    //          value  = {value}
    //          value_dt  = number/string/boolean

    // OP  = OR / AND

    // OUTPUT - 5
    // FIELDS - 6
    let _filters = {};

    // -------- 1. SOURCE ---------
    let _source = null;
    if (source === "product") {
      _source = Product;
    } else if (source === "orderproduct") {
      _source = OrderProduct;
    } else {
      _source = Customer;
      _filters["user"] = { $ne: null };
    }

    // -------- 2. CONDITIONS / QUERY GENERATOR ---------
    let _conditions = {
      [`$${op}`]: [_filters],
      // [`$${op}`]: [],
    };
    for (let _c of conditions) {
      _val = null;
      if (_c.value_dt === "boolean") {
        _val = Boolean(_c.value);
      } else if (_c.value_dt === "number") {
        _val = Number(_c.value);
      } else {
        _val = String(_c.value);
      }

      // { $and: [{ age: { $gt: 2 } }, { age: { $lte: 4 } }] }
      if (_c.condition) {
        // conditions.condition is optional, can be avoided
        if (_c.condition === "is") {
          _conditions[`$${op}`].push({ [_c.field]: _val });
        } else {
          _conditions[`$${op}`].push({ [_c.field]: { [`$${_c.condition}`]: _val } });
        }
      }
    }

    // -------- 3. POPULATES ----------
    // let { populate, select } = fields.parse_populates();

    // console.log(populate, select);

    // -------- 4. OUTPUT ---------
    let _out = [];
    _out = await _source
      .find(_conditions)
      .sort({ createdAt: -1 })
      .limit(20)
      .populate([
        {
          path: "customer",
          select: ["user"],
          populate: {
            path: "user",
            model: "User",
            select: ["firstName", "email"],
          },
        },
        {
          path: "products.product",
          model: "Product",
          select: ["name"],
        },
      ])
      .select(["customer", "createdAt"])
      .lean();

    // -------- 5. Cleance -------
    let output = [];

    for (let f of _out) {
      output.push(flattenObj(f, ""));
    }

    if (Boolean(sheet)) {
      let mySheet = Papa.unparse(JSON.stringify(output), {
        delimiter: ",",
        header: true,
        skipEmptyLines: false,
      });

      let randomName = Math.floor(Math.random() * 10000);
      fs.writeFileSync(fileStorage.directoryParentPath + `/export.csv`, mySheet);
      let attachment = fs
        .readFileSync(`${fileStorage.directoryParentPath}/export.csv`)
        .toString("base64");

      const msg = {
        to: "viphacker029@gmail.com",
        from: "no-reply@arktastic.com",
        subject: `Sheet Export`,
        html: "Sheet For You",
        attachments: [
          {
            content: attachment,
            filename: `${randomName}.csv`,
            type: "text/csv",
            disposition: "attachment",
          },
        ],
      };

      // await sgMail.send(msg);
    }

    res.status(200).json(output);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error while getting Reports." });
  }
};
