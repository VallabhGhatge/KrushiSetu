require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const plotRoutes = require("./routes/plotRoutes");
const planRoutes = require("./routes/planRoutes");
const searchRoutes = require("./routes/searchRoutes");
const upload = require("./middleware/uploadMiddleware");

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to database
connectDB();

// Middleware
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/users", userRoutes);
app.use("/api/plots", plotRoutes);
app.use("/api/plans", planRoutes);
app.use("/api/search", searchRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
