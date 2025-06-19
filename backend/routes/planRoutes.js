const express = require("express");
const Plan = require("../models/Plan");
const router = express.Router();

// API to create a new plan
router.post("/", async (req, res) => {
  const newPlan = new Plan(req.body);
  try {
    const savedPlan = await newPlan.save();
    res.status(201).json(savedPlan);
  } catch (error) {
    res.status(500).json({ message: "Error creating plan", error });
  }
});

// API to get all plans
router.get("/", async (req, res) => {
  try {
    const plans = await Plan.find();
    res.status(200).json(plans);
  } catch (error) {
    res.status(500).json({ message: "Error fetching plans", error });
  }
});

module.exports = router;
