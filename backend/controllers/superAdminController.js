const { validationResult } = require("express-validator");

const Admin = require("../models/adminModel.js");
const Logger = require("../models/loggerModel");

exports.getLogs = async (req, res) => {
  try {
    const { pagenumber = 1, pagesize = 30, datestart, dateend } = req.query;

    let query = {};
    datestart && (query.createdAt = { $gte: new Date(datestart), $lte: new Date(dateend) });

    let logs = await Logger.find(query)
      .populate("items adminId extras")
      .select("-password")
      .sort({ createdAt: "desc" })
      .limit(Number(pagesize))
      .skip(pagesize * (pagenumber - 1));

    const total = await Logger.countDocuments(query);

    return res.status(200).json({ logs, total });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error getting logs" });
  }
};

exports.changePermissions = async (req, res) => {
  let { adminId, permissions } = req.body;

  try {
    let admin = await Admin.findById(adminId);
    admin.permissions = permissions;

    res.json(await admin.save());
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error in changing permissions" });
  }
};
