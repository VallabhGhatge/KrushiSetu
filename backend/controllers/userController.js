const User = require("../models/User ");

// Save user data
exports.saveUser  = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json({ message: "User  details saved successfully!" });
  } catch (err) {
    res.status(500).json({ error: "Failed to save user details" });
  }
};

// Get user data by identifier (email or phone number)
exports.getUser  = async (req, res) => {
  const { identifier } = req.params;

  try {
    const user = await User.findOne({
      $or: [{ email: identifier }, { phoneNumber: identifier }],
    });
    if (!user) {
      return res.status(404).json({ message: "User  not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Check user existence by email
exports.checkUser ByEmail = async (req, res) => {
  try {
    const email = req.params.email;
    const user = await User.findOne({ email });

    if (user) {
      res.status(200).json({ exists: true });
    } else {
      res.status(404).json({ exists: false });
    }
  } catch (error) {
    res.status(500).json({ error: "Server error while checking user." });
  }
};

// Check user existence by phone number
exports.checkUser ByPhone = async (req, res) => {
  try {
    const phoneNumber = req.params.phoneNumber;
    const user = await User.findOne({ phoneNumber });
    if (user) {
      res.status(200).json({ exists: true });
    } else {
      res.status(404).json({ exists: false });
    }
  } catch (error) {
    res.status(500).json({ error: "Server error while checking user." });
  }
};

// Get all sellers
exports.getSellers = async (req, res) => {
  try {
    const sellers = await User.find({ role: "Seller" });
    res.status(200).json(sellers);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// Get all buyers
exports.getBuyers = async (req, res) => {
  try {
    const buyers = await User.find({ role: "Buyer" });
    res.status(200).json(buyers);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};