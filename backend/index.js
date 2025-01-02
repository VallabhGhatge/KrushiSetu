const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// connectino with mongodb
const mongoURI =
  "mongodb+srv://iampratik70:pratik8766@cluster0.awjym.mongodb.net/ssww-krushisetu?retryWrites=true&w=majority&appName=Cluster0";

mongoose
  .connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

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

// api for saving data
app.post("/api/user-data", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).send({ message: "User details saved successfully!" });
  } catch (err) {
    res.status(500).send({ error: "Failed to save user details" });
  }
});

// api for getting data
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

// api to check user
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
//
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
