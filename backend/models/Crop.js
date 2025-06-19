const mongoose = require("mongoose");

const cropSchema = new mongoose.Schema({
  cropType: { type: String, required: true },
});

module.exports = mongoose.model("Crop", cropSchema);
