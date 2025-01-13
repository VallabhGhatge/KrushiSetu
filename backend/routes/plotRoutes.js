const express = require("express");
const Plot = require("../models/Plot");
const router = express.Router();

// API to create a new plot
router.post("/", async (req, res) => {
  const newPlot = new Plot(req.body);
  try {
    const savedPlot = await newPlot.save();
    res.status(201).json(savedPlot);
  } catch (error) {
    res.status(500).json({ message: "Error creating plot", error });
  }
});

// API to get all plots
router.get("/", async (req, res) => {
  try {
    const plots = await Plot.find();
    res.status(200).json(plots);
  } catch (error) {
    res.status(500).json({ message: "Error fetching plots", error });
  }
});

module.exports = router;
