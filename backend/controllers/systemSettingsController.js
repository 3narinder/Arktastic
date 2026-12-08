const SystemSettings = require("../models/systemSettingsModel");

exports.getSystemSettings = async (req, res) => {
  try {
    let setting = await SystemSettings.findOne({ name: req.params.name });

    return res.status(200).json(setting);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error getting setting" });
  }
};

exports.updateSettings = async (req, res) => {
  try {
    let settings = await SystemSettings.findOneAndUpdate(
      { name: req.params.name },
      {
        $set: req.body,
      }
    );
    res.json(settings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "There is an error in changing permissions" });
  }
};
