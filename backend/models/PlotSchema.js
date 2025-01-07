const plotSchema = new mongoose.Schema({
  country: String,
  state: String,
  taluka: String,
  village: String,
  category: [String],
  area: String,
  amount: String,
  contactNumber: String,
  photos: [String],
});

const Plot = mongoose.model("Plot", plotSchema);
module.exports = Plot;
