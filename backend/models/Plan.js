const mongoose = require("mongoose");

const plansBuyer = new mongoose.Schema({
  name: String,
  originalPrice: Number,
  discountedPrice: Number,
  renewalPrice: Number,
  contacts: Number,
});

module.exports = mongoose.model("Plan", plansBuyer);
