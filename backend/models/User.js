const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  gender: String,
  age: Number,
  role: String,
  email: String,
  phoneNumber: String,
  country: String,
  state: String,
  tahsil: String,
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "Plot" }],
  noOfContact: { type: Number, default: 0 },
  purchasedPlots: [{ type: mongoose.Schema.Types.ObjectId, ref: "Plot" }],
});

module.exports = mongoose.model("User ", userSchema);
