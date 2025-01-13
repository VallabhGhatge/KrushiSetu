const express = require("express");
const User = require("../models/User");
const router = express.Router();

// API to add/remove plot from wishlist
router.post("/wishlist", async (req, res) => {
  const { userId, plotId, action } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User  not found" });
    }

    if (action === "add") {
      if (!user.wishlist.includes(plotId)) {
        user.wishlist.push(plotId);
      }
    } else if (action === "remove") {
      user.wishlist = user.wishlist.filter((id) => id.toString() !== plotId);
    }

    await user.save();
    res.status(200).json({ message: "Wishlist updated successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Error updating wishlist", error });
  }
});

// API to fetch user's wishlist
router.get("/wishlist/:userId", async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findById(userId).populate("wishlist");
    if (!user) {
      return res.status(404).json({ message: "User  not found" });
    }

    res.status(200).json({ wishlist: user.wishlist });
  } catch (error) {
    res.status(500).json({ message: "Error fetching wishlist", error });
  }
});

// API to delete a plot from wishlist
router.delete("/wishlist/:userId/:plotId", async (req, res) => {
  const { userId, plotId } = req.params;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User  not found" });
    }

    user.wishlist = user.wishlist.filter((id) => id.toString() !== plotId);
    await user.save();
    res.status(200).json({ message: "Plot removed from wishlist", user });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error removing plot from wishlist", error });
  }
});

module.exports = router;
