const Crop = require("../models/Crop");

exports.getAllCrops = async (req, res) => {
  const crops = await Crop.find();
  res.json(crops);
};

exports.getCropByName = async (req, res) => {
  const crop = await Crop.findOne({ name: req.params.name });
  if (!crop) return res.status(404).json({ message: "Crop not found" });
  res.json(crop);
};

exports.addCrop = async (req, res) => {
  const crop = new Crop(req.body);
  await crop.save();
  res.status(201).json(crop);
};
