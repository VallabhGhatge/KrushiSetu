const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const multer = require("multer");
const app = express();
const path = require("path");
const Razorpay = require("razorpay");
const { timeStamp } = require("console");
const sponsoredHoursReducer = require("./sponsoredHoursReducer");
const schedule = require("node-schedule");

require("dotenv").config();
// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// MongoDB connection

// use this url for local
// const mongoURI = process.env.MONGODB_URI;

// mongo url for live server
const mongoURI = process.env.MONGODB_URI_LIVE;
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
  plotsAdded: [{ type: mongoose.Schema.Types.ObjectId, ref: "Plot" }],
  sponsoredHoursRemaining: { type: Number, default: 0 },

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
    category: { type: [String] },
    area: {
      type: Number,
      required: true,
      validate: {
        validator: Number.isInteger,
        message: "{VALUE} is not an integer value",
      },
    },
    areaUnit: {
      type: String,
      required: true,
      enum: ["Acre", "Hector", "Ghuntas"],
    },
    amount: {
      type: String,
      required: true,
    },
    contactNumber: { type: String },
    photos: { type: [String], required: true },
    isAvailable: { type: Boolean, default: true },
    isOnSale: { type: Boolean, default: false },
    purchasedBy: [purchasedBySchema],
    sponseredForHrs: { type: Number, default: 0 },
    sponsoredHours: { type: Number, default: 0 },
    sponsoredHoursRemaining: { type: Number, default: 0 },
    sponsoredHoursStartAt: { type: Date },

    sponsoredHoursExpiresAt: { type: Date },
    sponsoredHoursStartedAt: { type: Date },

    user: String,
  },
  {
    timestamps: true,
  }
);

const Plot = mongoose.model("Plot", plotSchema);

// test****************************

// *************************************

const cropCategorySchema = new mongoose.Schema({
  categoryType: { type: String, required: true },
  subCategories: [{ type: mongoose.Schema.Types.ObjectId, ref: "SubCategory" }],
});

const CropCategory = mongoose.model("CropCategory", cropCategorySchema);
const subCategorySchema = new mongoose.Schema({
  subCategoryType: { type: String, required: true },
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "CropCategory" },
});

const SubCategory = mongoose.model("SubCategory", subCategorySchema);

const crop = new mongoose.Schema({
  categoryType: { type: String },
  subCategories: [
    { type: mongoose.Schema.Types.ObjectId, ref: "CropSubCategory" },
  ],
  dateAdded: { type: Date, default: Date.now },
});
// const CropCategory = mongoose.model("CropCategory", crop);

app.post("/api/add-crop", async (req, res) => {
  const { categoryType, subCategoryType } = req.body;

  if (!categoryType || !subCategoryType) {
    return res
      .status(400)
      .json({ message: "categoryType and subCategoryType are required." });
  }

  try {
    const newSubCategory = new SubCategory({ subCategoryType });
    const savedSubCategory = await newSubCategory.save();

    const newCropCategory = new CropCategory({
      categoryType,
      subCategories: [savedSubCategory._id],
    });
    const savedCropCategory = await newCropCategory.save();
    res.status(201).json(savedCropCategory);
  } catch (error) {
    console.log("error msg", error);
    res.status(400).json({ message: error.message });
  }
});

// ***********************************
app.post("/api/add-subcategory", async (req, res) => {
  const { subCategoryType, categoryId } = req.body;

  if (!subCategoryType || !categoryId) {
    return res
      .status(400)
      .json({ message: "subCategoryType and categoryId are required." });
  }

  try {
    const newSubCategory = new SubCategory({ subCategoryType, categoryId });
    const savedSubCategory = await newSubCategory.save();
    res.status(201).json(savedSubCategory);
  } catch (error) {
    console.log("error msg", error);
    res.status(400).json({ message: error.message });
  }
});

app.put("/api/update-crop/:id", async (req, res) => {
  try {
    const cropCategory = await CropCategory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!cropCategory) {
      return res.status(404).send({ message: "Crop category not found." });
    }

    res.send(cropCategory);
  } catch (error) {
    res.status(500).send({ error: "Failed to update crop category" });
  }
});

// api to fetch or display all the crop category
app.get("/api/get-crops", async (req, res) => {
  try {
    const crops = await CropCategory.find().populate("subCategories");
    res.json(crops);
  } catch (error) {
    res.status(500).send({ error: "Failed to get crops" });
  }
});

// api to update the cropCategory added

// api to delete the cropCategory added
app.delete("/api/delete-crop/:id", async (req, res) => {
  try {
    const cropCategory = await CropCategory.findByIdAndDelete(req.params.id);

    if (!cropCategory) {
      return res.status(404).send({ message: "Crop category not found." });
    }

    res.send(cropCategory);
    console.log("Crop deleted successfully");
  } catch (error) {
    res.status(500).send({ error: "Failed to delete crop category" });
  }
});
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 1024 * 1024 * 5 },
});

// API endpoint to handle form data and file uploads
app.post("/api/plots", upload.array("photos", 5), async (req, res) => {
  try {
    const plotData = {
      ...req.body,
      photos: req.files.map((file) => file.path),
      areaUnit: req.body.areaUnit,
    };

    const newPlot = new Plot(plotData);
    await newPlot.save();

    // Update user database with newly added plot
    const userId = req.body.user;
    const plotId = newPlot._id;
    const user = await User.findByIdAndUpdate(
      userId,
      { $push: { plotsAdded: plotId } },
      { new: true }
    );

    res.status(201).send({
      message: "Plot details saved successfully!",
      user,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: "Failed to save plot details" });
  }
});
app.use(express.json());

// update plot details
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
    sponsoredHoursRemaining,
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
        sponsoredHoursRemaining,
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
    let sorting = { createdAt: -1 };

    // sorting using updatedAt updated one is first
    // let sorting = { updatedAt: -1 };
    if (user) {
      query.user = user;
    }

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

// API to get user details by userId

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

// API to get user details by userId
app.get("/api/users/get-user-by-id/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const user = await User.findById(id).populate({
      path: "plotsAdded",
      select:
        "category country state taluka village amount photos contactNumber",
    });
    if (!user) {
      return res.status(404).json({ message: "User   not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error while fetching user." });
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

// updatating hrs in user database
// Update sponsored hours in user database
app.put("/api/users/:id", async (req, res) => {
  const { id } = req.params;
  const { sponsoredHoursRemaining } = req.body;

  try {
    const user = await User.findByIdAndUpdate(
      id,
      { sponsoredHoursRemaining },
      { new: true }
    );
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Error updating user data", error });
  }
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

// updating hrs
app.put("/api/users/edit-hrs/:id", async (req, res) => {
  const { id } = req.params;
  const { sponseredHours } = req.body;

  try {
    const user = await User.findByIdAndUpdate(
      id,
      { sponseredHours },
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

const buyerPlanPurchasedBySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  // i wanna display name of user

  buyerPlanPurchaseDate: { type: Date, default: Date.now },
});
// Plan Schema
const plansBuyer = new mongoose.Schema({
  name: String,
  originalPrice: Number,
  discountedPrice: Number,
  // renewalPrice: Number,
  contacts: Number,
  buyerPlanPurchasedBy: [buyerPlanPurchasedBySchema],
});

const Plan = mongoose.model("Plan", plansBuyer);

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
// Fetch all plans
app.get("/api/plans", async (req, res) => {
  try {
    const plans = await Plan.find().sort({ discountedPrice: 1 });
    res.status(200).json(plans);
  } catch (error) {
    res.status(500).json({ message: "Error fetching plans", error });
  }
});

// fetch users details from plan
// Fetch a plan by ID
app.get("/api/plans-purchasedby/:id", async (req, res) => {
  const { id } = req.params;

  try {
    // Fetch the plan and populate the buyerPlanPurchasedBy field
    const plan = await Plan.findById(id).populate({
      path: "buyerPlanPurchasedBy.userId",
      select: "firstName lastName email",
    });

    if (!plan) {
      return res.status(404).json({ message: "Plan not found" });
    }

    // Extract the list of users who bought the plan
    const buyers = plan.buyerPlanPurchasedBy.map((entry) => {
      return {
        _id: entry.userId._id,
        firstName: entry.userId.firstName,
        lastName: entry.userId.lastName,
        email: entry.userId.email,
      };
    });

    res.status(200).json({ plan, buyers });
  } catch (error) {
    res.status(500).json({ message: "Error fetching plan", error });
  }
});

// API endpoint to fetch purchased plans for a user
app.get("/api/users/:userId/purchased-plans", async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findById(userId).populate("purchasedPlans.planId");
    if (!user) {
      return res.status(404).json({ message: "User  not found" });
    }

    const purchasedPlans = user.purchasedPlans.map((plan) => ({
      planId: plan.planId._id,
      name: plan.planId.name,
      discountedPrice: plan.planId.discountedPrice,
      contacts: plan.planId.contacts,
      purchaseDate: plan.purchaseDate,
    }));

    res.status(200).json({ purchasedPlans });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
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
      return res.status(404).json({ message: "User  not found" });
    }

    // Add the plan to the user's purchased plans
    user.purchasedPlans.push({
      planId,
      purchaseDate: new Date(),
    });

    // Update the user's number of contacts
    user.noOfContacts += plan.contacts;

    // Add the user to the plan's purchasedBy array
    plan.buyerPlanPurchasedBy.push({ userId });

    // Save the updated plan and user
    await plan.save();
    await user.save();

    res.status(200).json({ message: "Plan purchased successfully", user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});
// Seller Plan Schema

const sellerPlanPurchasedBySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User " },
  sellerPlanPurchasedDate: { type: Date, default: Date.now },
  sponseredHrs: { type: Number },
});

const plansSellerSchema = new mongoose.Schema({
  name: String,
  originalPrice: Number,
  discountedPrice: Number,
  sponseredHrs: Number,
  sellerPlanPurchasedBy: [sellerPlanPurchasedBySchema],
});

const PlansSeller = mongoose.model("PlansSeller", plansSellerSchema);

// api to store the seller plans in database
app.post("/api/add-seller-plans", async (req, res) => {
  const { name, originalPrice, discountedPrice, sponseredHrs } = req.body;

  const newPlan = new PlansSeller({
    name,
    originalPrice,
    discountedPrice,
    sponseredHrs,
  });
  try {
    const savedPlan = await newPlan.save();
    res.status(201).json(savedPlan);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// adding sellers to the plan

app.post("/api/buy-seller-plan", async (req, res) => {
  const { userId, planId } = req.body;

  try {
    const plan = await PlansSeller.findById(planId);
    if (!plan) {
      return res.status(404).json({ message: "Plan not found" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User  not found" });
    }

    // Add the plan to the user's purchased plans
    user.purchasedPlans.push({
      planId,
      purchaseDate: new Date(),
    });

    // Update the user's sponsored hours
    user.sponseredHours += plan.sponseredHrs;

    // Add the user to the plan's purchasedBy array
    plan.sellerPlanPurchasedBy.push({ userId });

    // Save the updated plan and user
    await plan.save();
    await user.save();

    res.status(200).json({ message: "Plan purchased successfully", user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});
// api to display or get the plans data
app.get("/api/get-seller-plans", async (req, res) => {
  try {
    // i want to sort the plans by ascending order of discount price
    const plans = await PlansSeller.find().sort("discountedPrice");
    res.status(200).json(plans);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// plans display by id or fetch by id
app.get("/api/get-seller-plans-by-id/:id", async (req, res) => {
  try {
    const plan = await PlansSeller.findById(req.params.id);
    if (!plan) return res.status(404).json({ message: "Plan not found" });
    res.json(plan);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// api to update the seller plans
app.put("/api/update-seller-plans/:id", async (req, res) => {
  try {
    const updatedPlan = await PlansSeller.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedPlan)
      return res.status(404).json({ message: "Plan not found" });
    res.status(200).json(updatedPlan);
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// api to delete the seller plans
app.delete("/api/delete-seller-plans/:id", async (req, res) => {
  try {
    const deletedPlan = await PlansSeller.findByIdAndDelete(req.params.id);
    if (!deletedPlan)
      return res.status(404).json({ message: "Plan not found" });
    res.status(200).json({ message: "Plan deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// adding sellers to the plan

// schema for storing purchase date

// API endpoint to fetch seller plan purchase history for a user
// API endpoint to fetch seller plan purchase history for a user
app.get("/api/users/:userId/seller-plan-purchase-history", async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findById(userId).populate({
      path: "purchasedPlans.planId",
      select: "name originalPrice discountedPrice sponseredHrs",
      model: "PlansSeller", // Specify the model name as PlansSeller
    });

    if (!user) {
      return res.status(404).json({ message: "User   not found" });
    }

    const sellerPlanPurchaseHistory = user.purchasedPlans.map((plan) => ({
      planId: plan.planId._id,
      name: plan.planId.name,
      originalPrice: plan.planId.originalPrice,
      discountedPrice: plan.planId.discountedPrice,
      sponseredHrs: plan.planId.sponseredHrs,
      purchaseDate: plan.purchaseDate,
    }));

    res.status(200).json({ sellerPlanPurchaseHistory });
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

// api for sponsered plots

app.post("/api/assign-sponsor-hours", async (req, res) => {
  const { userId, plotId, sponsoredHours, startDate, startTime } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User   not found" });
    }

    const plot = await Plot.findById(plotId);
    if (!plot) {
      return res.status(404).json({ message: "Plot not found" });
    }

    if (user.sponseredHours < sponsoredHours) {
      return res.status(400).json({ message: "Insufficient sponsored hours" });
    }

    const startDateTime = new Date(`${startDate}T${startTime}:00.000Z`);
    plot.sponsoredHours = sponsoredHours;
    plot.sponsoredHoursRemaining = sponsoredHours;
    plot.sponsoredHoursStartAt = startDateTime;

    await plot.save();

    // Schedule the hour reducing function to start on the specified day and time
    const job = schedule.scheduleJob(startDateTime, () => {
      reduceSponsoredHours(plotId);
    });

    res.status(200).json({ message: "Sponsored hours assigned successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// Function to reduce sponsored hours
async function reduceSponsoredHours(plotId) {
  try {
    const plot = await Plot.findById(plotId);
    if (!plot) {
      return;
    }

    const newRemainingHours = plot.sponsoredHoursRemaining - 1;
    if (newRemainingHours >= 0) {
      const updatedPlot = await Plot.findByIdAndUpdate(
        plotId,
        { sponsoredHoursRemaining: newRemainingHours },
        { new: true }
      );
      console.log(
        `Updated plot ${updatedPlot._id} with sponsored hours remaining: ${updatedPlot.sponsoredHoursRemaining}`
      );
    } else {
      console.log(`Plot ${plotId} already has 0 sponsored hours remaining`);
    }
  } catch (err) {
    console.error(err);
  }
}

async function scheduleSponsoredHoursReduction(plotId, startDate, startTime) {
  const date = new Date(`${startDate}T${startTime}:00.000Z`);
  const job = schedule.scheduleJob(date, () => {
    // Run the reduction function every hour
    const intervalId = setInterval(() => {
      reduceSponsoredHours(plotId);
    }, 60 * 60 * 1000); // 1 hour in milliseconds

    // Clear the interval when the sponsored hours reach 0
    Plot.findById(plotId).then((plot) => {
      if (plot.sponsoredHoursRemaining <= 0) {
        clearInterval(intervalId);
      }
    });
  });
}

// **********************************************************************************

// Schedule the function to run every minute
// const job = schedule.scheduleJob("1 * * * *", () => {
//   Plot.find({ sponsoredHoursRemaining: { $gt: 0 } }).then((plots) => {
//     plots.forEach((plot) => {
//       reduceSponsoredHours(plot._id);
//     });
//   });
// });

// **********************************************************************************
app.get("/api/get-sponsor-hours", async (req, res) => {
  const userId = req.query.userId;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User  not found" });
    }

    const plot = await Plot.findOne({
      userId: userId,
      sponsoredHoursStartedAt: { $ne: null },
    });
    if (!plot) {
      return res.status(404).json({ message: "Plot not found" });
    }

    const sponsoredHoursRemaining = plot.sponsoredHoursRemaining;

    res.status(200).json({ sponsoredHoursRemaining });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

app.put("/api/update-sponsor-hours", async (req, res) => {
  const { userId, sponsoredHoursRemaining } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.sponseredHours = Math.floor(
      user.sponseredHours + sponsoredHoursRemaining
    );
    await user.save();

    res
      .status(200)
      .json({ message: "User  sponsored hours updated successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

// updatating hrs sponser ship testing
app.put("/api/plots/update-remaining-hrs/:id", async (req, res) => {
  const { id } = req.params;
  const { sponsoredHoursRemaining } = req.body;

  try {
    const plot = await Plot.findByIdAndUpdate(
      id,
      { $set: { sponsoredHoursRemaining } },
      { new: true }
    );
    if (!plot) {
      return res.status(404).json({ message: "Plot not found" });
    }
    res.status(200).json(plot);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating plot", error });
  }
});

// Function to reduce sponsored hours
// async function reduceSponsoredHours() {
//   try {
//     const plots = await Plot.find({ sponsoredHoursRemaining: { $gt: 0 } });
//     for (const plot of plots) {
//       const newRemainingHours = plot.sponsoredHoursRemaining - 1;
//       if (newRemainingHours >= 0) {
//         const updatedPlot = await Plot.findByIdAndUpdate(
//           plot._id,
//           { sponsoredHoursRemaining: newRemainingHours },
//           { new: true }
//         );
//         console.log(
//           `Updated plot ${updatedPlot._id} with sponsored hours remaining: ${updatedPlot.sponsoredHoursRemaining}`
//         );
//       } else {
//         console.log(`Plot ${plot._id} already has 0 sponsored hours remaining`);
//       }
//     }
//   } catch (err) {
//     console.error(err);
//   }
// }

// Schedule the function to run every hour ()
// const job = schedule.scheduleJob("59 * * * *", () => {
//   reduceSponsoredHours();
// });

// Schedule the function to run every hour
// const job = schedule.scheduleJob(" * * * * *", () => {
//   // reduceSponsoredHours();
//   reduceSponsoredHours();
// });

// Start the server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
