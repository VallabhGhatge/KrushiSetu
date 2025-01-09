const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const multer = require("multer");
const app = express();
const path = require("path");

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// MongoDB connection
const mongoURI =
  "mongodb+srv://iampratik70:pratik8766@cluster0.awjym.mongodb.net/ssww-krushisetu?retryWrites=true&w=majority&appName=Cluster0";

mongoose
  .connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Define schemas and models
const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  gender: String,
  age: Number,
  role: String,
  email: String,
  phoneNumber: String,
  country: String,
  state: String,
  tahsil: String,
});

const User = mongoose.model("User", userSchema);

const plotSchema = new mongoose.Schema({
  country: { type: String, required: true },
  state: { type: String, required: true },
  taluka: { type: String, required: true },
  village: { type: String, required: true },
  category: { type: [String], required: true },
  area: {
    type: Number,
    required: true,
    validate: {
      validator: Number.isInteger,
      message: "{VALUE} is not an integer value",
    },
  },
  amount: {
    type: Number,
    required: true,
    get: (v) => parseFloat(v.toFixed(2)),
    set: (v) => parseFloat(v),
  },
  contactNumber: { type: String, required: true },
  photos: { type: [String], required: true },
});

const Plot = mongoose.model("Plot", plotSchema);

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// API endpoint to handle form data and file uploads
app.post("/api/plots", upload.array("photos", 5), async (req, res) => {
  try {
    const plotData = {
      ...req.body,
      photos: req.files.map((file) => file.path),
    };

    const newPlot = new Plot(plotData);
    await newPlot.save();

    res.status(201).send({ message: "Plot details saved successfully!" });
  } catch (err) {
    res.status(500).send({ error: "Failed to save plot details" });
  }
});

app.get("/api/plots", async (req, res) => {
  console.log("GET Filter api", req.query);
  const { category, state, tehsil, page, sortby } = req.query;
  const limit = 3;
  const intPage = parseInt(page);
  const startIndex = (intPage - 1) * limit;
  const endIndex = intPage * limit;
  try {
    const query = {};
    var sorting;

    if (category) {
      const categories = category.split(","); // Split the category string by comma

      if (categories.length > 0) {
        query.category = { $in: categories };
      }
    }

    if (state) query.state = state;
    if (tehsil) query.taluka = tehsil;
    if (sortby) sorting = sortby;

    console.log("Query: ", query);

    const plots = await Plot.find(query).sort(sorting);

    const result = {};
    result.totalPlot = plots.length;
    result.plotsPerPage = limit;

    result.pageCount = Math.ceil(plots.length / limit);

    if (endIndex < plots.length) {
      result.next = {
        page: intPage + 1,
      };
    }

    if (startIndex > 0) {
      result.prev = {
        page: intPage - 1,
        limit,
      };
    }

    result.paginatedPlots = plots.slice(startIndex, endIndex);

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});

// Delete

app.delete("/api/plots/:id", async (req, res) => {
  const userId = req.params.id;

  try {
    const deletedUser = await User.deleteOne({ _id: userId });

    res.json({ message: "User deleted successfully", deletedUser });
  } catch (err) {
    console.error(err);

    res.status(500).json({ error: "Error deleting user" });
  }
});

// API for saving user data
app.post("/api/user-data", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).send({ message: "User details saved successfully!" });
  } catch (err) {
    res.status(500).send({ error: "Failed to save user details" });
  }
});

// API for getting user data
app.get("/api/user-data/:identifier", (req, res) => {
  const { identifier } = req.params;

  // Match either email or phone number in the database
  User.findOne({
    $or: [{ email: identifier }, { phoneNumber: identifier }],
  })
    .then((user) => {
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    })
    .catch((error) => res.status(500).json({ message: error.message }));
});

// API to check user existence by email
app.get("/api/check-user/:email", async (req, res) => {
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
});

// API to check user existence by phone number
app.get("/api/check-user-by-phone/:phoneNumber", async (req, res) => {
  console.log("Phone Number: ", req.params.phoneNumber);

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
});

// Endpoint to fetch all users with role "buyer"
app.get("/api/users/:role", async (req, res) => {
  try {
    const buyers = await User.find({ role: "buyer" });
    res.status(200).json(buyers);
  } catch (error) {
    console.error("Error fetching buyers:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

app.get("/pagination", async (req, res) => {
  const allPlots = await Plot.find({}).sort("-area");
  const page = parseInt(req.query.page);
  const limit = parseInt(req.query.limit);
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;

  const result = {};
  result.totalPlot = allPlots.length;

  result.pageCount = Math.ceil(allPlots.length / limit);

  if (endIndex < allPlots.length) {
    result.next = {
      page: page + 1,
    };
  }

  if (startIndex > 0) {
    result.prev = {
      page: page - 1,
      limit,
    };
  }

  result.paginatedPlots = allPlots.slice(startIndex, endIndex);
  res.json(result);
});

// Start the server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
