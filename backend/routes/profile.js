const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/update-profile", async (req, res) => {
  const { uid, firstName, middleName, lastName, gender, age, role } = req.body;

  try {
    const user = await User.findOneAndUpdate(
      { uid },
      { firstName, middleName, lastName, gender, age, role },
      { new: true, upsert: true }
    );
    res.status(200).json({ message: "Profile updated successfully", user });
  } catch (error) {
    console.error("Error updating profile:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
