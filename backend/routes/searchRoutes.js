const express = require("express");
const Plot = require("../models/Plot");
const router = express.Router();

// API to search plots
router.get("/search", async (req, res) => {
  const { query } = req.query;
  try {
    const plots = await Plot.find({ $text: { $search: query } });
    res.status(200).json(plots);
  } catch (error) {
    res.status(500).json({ message: "Error searching plots", error });
  }
});

module.exports = router;
