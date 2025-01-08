const express = require("express");
const router = express.Router();
const Plot = require("../models/Plot");

// GET /api/plots
router.get("/api/plots", async (req, res) => {
  try {
    const { category, state } = req.query;

    // Construct a query object
    const query = {};
    if (category) query.category = category;
    if (state) query.state = state;

    const plots = await Plot.find(query);
    res.status(200).json(plots);
  } catch (error) {
    console.error("Error fetching plots:", error);
    res.status(500).json({ message: "Failed to fetch plots." });
  }
});

module.exports = router;
