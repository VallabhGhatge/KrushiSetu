const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const multer = require("multer");
const app = express();
const path = require("path");
const Razorpay = require("razorpay");
const { timeStamp } = require("console");

require("dotenv").config();
// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// MongoDB connection

const mongoURI = process.env.MONGODB_URI;
mongoose
  .connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

const purchasedPlanSchema = new mongoose.Schema({
  planId: { type: mongoose.Schema.Types.ObjectId, ref: "Plan" },
  purchaseDate: { type: Date, default: Date.now },
});
const purchasedPlotSchema = new mongoose.Schema({
  plotId: { type: mongoose.Schema.Types.ObjectId, ref: "Plot" },
  purchaseDate: { type: Date, default: Date.now },
});
// Define schemas and modelsconst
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
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "Plot" }],
  noOfContacts: { type: Number, default: 0 },
  // purchasedPlots: [
  //   {
  //     plotId: { type: mongoose.Schema.Types.ObjectId, ref: "Plot" },
  //     purchaseDate: { type: Date, default: Date.now },
  //   },
  // ],
  purchasedPlots: [purchasedPlotSchema],
  purchasedPlans: [purchasedPlanSchema],
  sponseredHours: { type: Number, default: 0 },
  blocked: { type: Boolean, default: false },
  referralCode: { type: String },
  referredBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

const User = mongoose.model("User", userSchema);

// API to add/remove plot from wishlist
app.post("/api/wishlist", async (req, res) => {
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
app.get("/api/wishlist/:userId", async (req, res) => {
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

app.delete("/api/wishlist/:userId/:plotId", async (req, res) => {
  const { userId, plotId } = req.params;

  try {
    // Find the user by userId
    const user = await User.findById(userId);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User   not found" });
    }

    // Check if the plot exists in the user's wishlist
    const plotIndex = user.wishlist.indexOf(plotId);
    if (plotIndex === -1) {
      return res
        .status(404)
        .json({ success: false, message: "Plot not found in wishlist" });
    }

    // Remove the plot from the wishlist
    user.wishlist.splice(plotIndex, 1);

    // Save the updated user document
    await user.save();

    // Return success response
    res
      .status(200)
      .json({ success: true, message: "Plot removed from wishlist" });
  } catch (error) {
    console.error("Error removing plot from wishlist:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// api for purchasedPlots

app.get("/api/purchasedPlots/:userId", async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findById(userId).populate({
      path: "purchasedPlots.plotId", // Populate the plotId field inside purchasedPlots
      select: "category state taluka village amount photos contactNumber", // Select the required fields from the plot
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const purchasedPlots = user.purchasedPlots
      .map((entry) => ({
        ...entry.plotId._doc,
        purchaseDate: entry.purchaseDate,
      }))
      .sort((a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate));

    res.status(200).json({ purchasedPlots });
  } catch (error) {
    console.error("Error fetching purchasedPlots:", error);
    res.status(500).json({ message: "Error fetching purchasedPlots", error });
  }
});

// api to display purchased plans purchasedPlans
const purchasedBySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  purchaseDate: { type: Date, default: Date.now },
});

const plotSchema = new mongoose.Schema(
  {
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
      type: String,
      required: true,
    },
    contactNumber: { type: String, required: true },
    photos: { type: [String], required: true },
    isAvailable: { type: Boolean, default: true },
    isOnSale: { type: Boolean, default: false },
    purchasedBy: [purchasedBySchema],
    sponseredForHrs: { type: Number, default: 0 },

    user: String,
  },
  {
    timestamps: true,
  }
);

const Plot = mongoose.model("Plot", plotSchema);

// schema for crops categories
const cropSchema = new mongoose.Schema({
  cropType: { type: String, required: true },
  purchaseDate: { type: Date, default: Date.now },
});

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

app.use(express.json());

// update plot details
// index.js// Update plot details and photos
app.put("/api/plots/update/:id", upload.array("photos"), async (req, res) => {
  const { id } = req.params;
  const {
    country,
    state,
    taluka,
    village,
    area,
    amount,
    contactNumber,
    category,
  } = req.body;

  try {
    const photos = req.files.map((file) => file.path);

    const plot = await Plot.findByIdAndUpdate(
      id,
      {
        country,
        state,
        taluka,
        village,
        area,
        amount,
        contactNumber,
        category,
        photos,
      },
      { new: true }
    );

    if (!plot) {
      return res.status(404).json({ message: "Plot not found" });
    }

    res
      .status(200)
      .json({ message: "Plot details updated successfully", plot });
  } catch (error) {
    console.error("Error updating plot details:", error);
    res.status(500).json({ message: "Error updating plot details", error });
  }
});
// search plots using key

// fetch plots
app.get("/api/plots", async (req, res) => {
  console.log("GET Filter api", req.query);
  const { category, state, tehsil, page, sortby, search, user } = req.query;
  const limit = 6;
  const intPage = parseInt(page);
  const startIndex = (intPage - 1) * limit;
  const endIndex = intPage * limit;

  try {
    const query = {};
    // sorting using created at field newes first
    // let sorting = { createdAt: -1 };

    // sorting using updatedAt updated one is first
    let sorting = { updatedAt: -1 };

    if (category) {
      const categories = category.split(",");
      if (categories.length > 0) {
        query.category = { $in: categories };
      }
    }

    if (state) query.state = state;
    if (tehsil) query.taluka = tehsil;
    if (user) query.user = user;

    // Apply custom sorting if `sortby` is provided
    if (sortby) {
      sorting = { [sortby]: 1 };
      if (sortby.startsWith("-")) {
        const field = sortby.slice(1);
        sorting = { [field]: -1 };
      }
    }

    if (search) {
      const keyword = search;
      query.$or = [
        { state: { $regex: keyword, $options: "i" } },
        { taluka: { $regex: keyword, $options: "i" } },
        { village: { $regex: keyword, $options: "i" } },
        { category: { $regex: keyword, $options: "i" } },
      ];
    }

    console.log("Query: ", query);

    // Fetch the plots with sorting and pagination
    const plots = await Plot.find(query)
      .sort(sorting) // Apply sorting
      .skip(startIndex) // Pagination: Skip to the starting index
      .limit(limit); // Pagination: Limit the number of results

    const totalPlot = await Plot.countDocuments(query); // Get total count of matching documents

    const result = {
      totalPlot,
      plotsPerPage: limit,
      pageCount: Math.ceil(totalPlot / limit),
      paginatedPlots: plots,
    };

    // Add next page information if applicable
    if (endIndex < totalPlot) {
      result.next = {
        page: intPage + 1,
      };
    }

    // Add previous page information if applicable
    if (startIndex > 0) {
      result.prev = {
        page: intPage - 1,
        limit,
      };
    }

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});

// Delete plots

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

app.put("/api/users/update-profile/:id", async (req, res) => {
  const { id } = req.params;
  const {
    firstName,
    lastName,
    gender,
    age,
    role,
    email,
    phoneNumber,
    country,
    state,
    tahsil,
  } = req.body;

  try {
    const updatedUser = await User.findByIdAndUpdate(
      id,
      {
        firstName,
        lastName,
        gender,
        age,
        role,
        email,
        phoneNumber,
        country,
        state,
        tahsil,
      },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating user profile", error });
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

// Endpoint to fetch all users with role "seller"
app.get("/api/users/seller", async (req, res) => {
  try {
    const sellers = await User.find({ role: "Seller" });
    res.status(200).json(sellers);
  } catch (error) {
    console.error("Error fetching sellers:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// Endpoint to fetch all users with role "buyer"
app.get("/api/users/buyer", async (req, res) => {
  try {
    const buyers = await User.find({ role: "Buyer" });
    res.status(200).json(buyers);
  } catch (error) {
    console.error("Error fetching buyers:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// Update user details
app.put("/api/users/:id", async (req, res) => {
  const { id } = req.params;
  const { noOfContacts } = req.body;

  try {
    const user = await User.findByIdAndUpdate(
      id,
      { noOfContacts },
      { new: true }
    );
    if (!user) {
      return res.status(404).json({ message: "User  not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Error updating user details", error });
  }
});

const planPurchasedBySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  // i wanna display name of user
  userName: String,

  planPurchaseDate: { type: Date, default: Date.now },
});
// Plan Schema
const plansBuyer = new mongoose.Schema({
  name: String,
  originalPrice: Number,
  discountedPrice: Number,
  renewalPrice: Number,
  contacts: Number,
  // i want to store list of users who buyed this plan
  planPurchasedBy: [planPurchasedBySchema],
});

const Plan = mongoose.model("Plan", plansBuyer);

// Fetch all plans
app.get("/api/plans", async (req, res) => {
  try {
    const plans = await Plan.find().sort({ discountedPrice: 1 });
    res.status(200).json(plans);
  } catch (error) {
    res.status(500).json({ message: "Error fetching plans", error });
  }
});

// Add a new plan// Add a new plan
app.post("/api/plans", async (req, res) => {
  const { name, originalPrice, discountedPrice, renewalPrice, contacts } =
    req.body;

  const newPlan = new Plan({
    name,
    originalPrice,
    discountedPrice,
    renewalPrice,
    contacts,
  });

  try {
    const savedPlan = await newPlan.save();
    res.status(201).json(savedPlan);
  } catch (error) {
    res.status(500).json({ message: "Error adding plan", error });
  }
});
// Update a plan
app.put("/api/plans/:id", async (req, res) => {
  const { id } = req.params;
  const { name, originalPrice, discountedPrice, renewalPrice, contacts } =
    req.body;

  try {
    const updatedPlan = await Plan.findByIdAndUpdate(
      id,
      { name, originalPrice, discountedPrice, renewalPrice, contacts },
      { new: true }
    );

    if (!updatedPlan) {
      return res.status(404).json({ message: "Plan not found" });
    }

    res.status(200).json(updatedPlan);
  } catch (error) {
    res.status(500).json({ message: "Error updating plan", error });
  }
});

// Delete a plan
app.delete("/api/plans/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const deletedPlan = await Plan.findByIdAndDelete(id);

    if (!deletedPlan) {
      return res.status(404).json({ message: "Plan not found" });
    }

    res.status(200).json({ message: "Plan deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting plan", error });
  }
});
// api fgor nuying contact no.
app.post("/api/buy-plan", async (req, res) => {
  const { userId, planId } = req.body;

  try {
    const plan = await Plan.findById(planId);
    if (!plan) {
      return res.status(404).json({ message: "Plan not found" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.purchasedPlans.find((item) => item.planId.toString() === planId);

    user.purchasedPlans.push({
      planId,
      purchaseDate: new Date(),
    });

    user.noOfContacts += plan.contacts;

    // Add the user to the planPurchasedBy array
    plan.planPurchasedBy.push({ userId });

    // Save the updated plan
    await plan.save();

    res.status(200).json({ message: "Plan purchased successfully", user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// schema for storing purchase date

app.get("/api/user/:userId/purchased-plans-details", async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Fetch detailed information for all purchased plans
    const purchasedPlans = await Promise.all(
      user.purchasedPlans.map(async (planDetails) => {
        const plan = await Plan.findById(planDetails.planId);
        if (plan) {
          return {
            planId: plan._id,
            name: plan.name,
            discountedPrice: plan.discountedPrice,
            contacts: plan.contacts,
            purchaseDate: planDetails.purchaseDate, // Include the purchase date
          };
        }
        return null;
      })
    );

    // Filter out any null values in case some plans no longer exist
    const validPlans = purchasedPlans.filter((plan) => plan !== null);

    res.status(200).json({
      userContacts: user.noOfContacts,
      purchasedPlans: validPlans,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// API to add/remove plot from wishlist
app.post("/api/update-plot", async (req, res) => {
  const { user, plotId, isAvailable } = req.body;

  try {
    const plot = await Plot.findById(plotId);
    if (!plot) {
      return res.status(404).json({ message: "Plot  not found" });
    }

    plot.isAvailable = isAvailable;
    await plot.save();
    res
      .status(200)
      .json({ message: "Plot Details updated successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Error updating Plot Details", error });
  }
});

// payment gateway usign razorpay
app.post("/orders", async (req, res) => {
  const razorpay = new razorpay({
    key_id: "",
    key_secret: "",
  });

  const options = {
    amount: req.body.amount,
    currency: req.body.currency,
    receipt: "receipt#1",
    payment_capture: 1,
  };

  try {
    const response = await razorpayment.orders.create(options);

    res.json({
      order_id: response.id,
      currency: response.currency,
      amount: response.amount,
      // payment_url: response.payment_url,
    });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ message: "Error creating order", error });
  }
});

app.get("/payment/:paymentId", async (req, res) => {
  const { paymentId } = req.params;

  const razorpay = new razorpay({
    key_id: "",
    key_secret: "",
  });

  try {
    const payment = await razorpay.payment(paymentId);

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }
    res.json({
      // id: payment.id,
      status: payment.status,
      method: payment.method,
      currency: payment.currency,
      amount: payment.amount,
      // description: payment.description,
    });
  } catch (error) {
    console.error("Error fetching payment:", error);
    res.status(500).json({ message: "Error fetching payment", error });
  }
});

// API endpoint to handle "View Details" button click
app.post("/api/view-plot-details", async (req, res) => {
  const { userId, plotId } = req.body;

  try {
    // Fetch the user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Fetch the plot
    const plot = await Plot.findById(plotId);
    if (!plot) {
      return res.status(404).json({ message: "Plot not found" });
    }

    // Check if the user has already viewed the plot details
    const alreadyViewed = plot.purchasedBy.some(
      (entry) => entry.userId.toString() === userId
    );

    if (alreadyViewed) {
      return res
        .status(200)
        .json({ message: "Plot details already viewed", plot });
    }

    // Add user to purchasedBy with current date and time
    plot.purchasedBy.push({ userId, purchaseDate: new Date() });
    await plot.save();

    // Update the user's database with the plot details and purchase date
    user.purchasedPlots.push({
      plotId: plotId,
      purchaseDate: new Date(),
    });
    await user.save();

    // Reduce the noOfContacts count if available
    if (user.noOfContacts > 0) {
      user.noOfContacts -= 1;
      await user.save();
    }

    // Return the plot details and the updated user data
    res.status(200).json({
      message: "Plot details viewed successfully",
      plot,
      user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// Start the server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
