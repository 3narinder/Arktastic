// Loading models
const { validationResult } = require("express-validator");
const Notification = require("../models/notificationModel.js");

exports.updateNotification = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    let notification = await Notification.findByIdAndUpdate(
      req.params.id,
      {
        $set: { isSeen: true },
      },
      { new: true }
    );

    return res.status(200).json(notification._id);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error while updating notification." });
  }
};

exports.getNotification = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json(errors.array()[0]);
    }

    return res.json(
      await Notification.find({
        receiverId: req.params.id,
      })
        .sort({ isSeen: 1, createdAt: -1 })
        .limit(6)
        .skip(0)
    );
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error while fetching notification." });
  }
};
