const mongoose = require("mongoose");

const cropSchema = new mongoose.Schema({
  name: { type: String, required: true },
  scientificName: String,
  soilType: [String],
  season: String,
  climate: {
    minTemp: Number,
    maxTemp: Number,
    rainfall: String
  },
  waterRequirement: String,
  fertilizers: [String],
  commonDiseases: [String],
  imageUrl: String
});

module.exports = mongoose.model("Crop", cropSchema);
