const mongoose = require("mongoose");

const plotSchema = new mongoose.Schema({
  country: { type: String, required: true },
  state: { type: String, required: true },
  taluka: { type: String, required: true },
  village: { type: String, required: true },
  category: { type: [String], required: true },
  area: {
    type: Number,
    required: true,
    validate: {
      validator: Number.isInteger,
      message: "{VALUE} is not an integer value",
    },
  },
  amount: { type: String, required: true },
  contactNumber: { type: String, required: true },
  photos: { type: [String], required: true },
  isAvailable: { type: Boolean, default: true },
  isOnSale: { type: Boolean, default: false },
  user: String,
});

module.exports = mongoose.model("Plot", plotSchema);
