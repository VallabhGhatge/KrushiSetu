const express = require("express");
const userRoutes = require("./userRoutes");
const plotRoutes = require("./plotRoutes");
const planRoutes = require("./planRoutes");

const router = express.Router();

router.use(userRoutes);
router.use(plotRoutes);
router.use(planRoutes);

module.exports = router;
