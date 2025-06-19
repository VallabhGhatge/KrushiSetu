const express = require("express");
const {
  createPlot,
  getPlots,
  searchPlots,
  deletePlot,
} = require("../controllers/plotController");
const router = express.Router();

router.post("/", createPlot);
router.get("/", getPlots);
router.get("/search/:key", searchPlots);
router.delete("/:id", deletePlot);

module.exports = router;
