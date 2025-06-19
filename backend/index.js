const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const multer = require("multer");
const app = express();
const path = require("path");
const Razorpay = require("razorpay");
const { timeStamp } = require("console");
const schedule = require("node-schedule");
const cron = require("node-cron");

const jwt = require("jsonwebtoken");
// const moment = require("moment"); //just in case if need to switch back
const moment = require("moment-timezone");
const admin = require("firebase-admin");
const crypto = require("crypto");
const sharp = require("sharp");
const fs = require("fs");
const { initializeApp } = require("firebase-admin/app");
require("dotenv").config();
// Middleware
app.use(cors());

// app.use(bodyParser.json());
app.use(express.json({ limit: "30mb" }));
app.use(express.urlencoded({ limit: "30mb", extended: true }));

// ++++++++++++++++++++++ SETTING UP JWT ++++++++++++++++++++++

const config = {
  secretKey: "xsakje2312jkn124nm", //changed the key
};

const generateToken = (user) => {
  const token = get.sign(
    {
      userId: user._id,
      role: user.role,
    },
    config.secretKey,
    {
      expiresIn: "1h", //just for a test or example
    }
  );
  return token;
};
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await admin.auth().signInWithEmailAndPassword(email, password);
    const idToken = await user.user.getIdToken();
    const jwtToken = jwt.sign({ idToken }, process.env.SECRET_KEY, {
      expiresIn: "1h",
    });
    res.json({ jwtToken });
  } catch (error) {
    res.status(401).json({ message: "Invalid email or password" });
  }
});

// ++++++++++++++++++++++SETTING ++++++++++++++++++++++
// admin.initializeApp({
//   credential: admin.credential.cert({
//     type: "service_account",
//     project_id: "your-project-id",
//     private_key_id: "your-private-key-id",
//     private_key: "your-private-key",
//     client_email: "your-client-email",
//     client_id: "your-client-id",
//     auth_uri: "https://accounts.google.com/o/oauth2/auth",
//     token_uri: "https://oauth2.googleapis.com/token",
//     auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
//     client_x509_cert_url:
//       "https://www.googleapis.com/robot/v1/metadata/x509/your-service-account-email",
//   }),
//   databaseURL: "https://your-database-url.firebaseio.com",
// });
// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await firebase
      .auth()
      .signInWithEmailAndPassword(email, password);
    const idToken = await user.user.getIdToken();
    const jwtToken = jwt.sign({ idToken }, process.env.SECRET_KEY, {
      expiresIn: "1h",
    });
    res.json({ jwtToken });
  } catch (error) {
    res.status(401).json({ message: "Invalid email or password" });
  }
});
const verifyToken = async (req, res, next) => {
  const token = req.headers["x-access-token"];
  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }
  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

app.get("/protected", verifyToken, async (req, res) => {
  res.json({ message: "Hello, authenticated user!" });
});

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ++++++++++++++++++++++ MongoDB Connection ++++++++++++++++++++++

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
  expiryDate: {
    type: Date,
    default: () => {
      const currentDate = new Date();
      currentDate.setMonth(currentDate.getMonth() + 1);
      return currentDate;
    },
  },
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
  plotsAdded: [{ type: mongoose.Schema.Types.ObjectId, ref: "Plot" }],
  sponsoredHoursRemaining: { type: Number, default: 0 },
  purchasedPlots: [purchasedPlotSchema],
  purchasedPlans: [purchasedPlanSchema],
  sponseredHours: { type: Number, default: 0 },
  blocked: { type: Boolean, default: false },
  referralCode: { type: String },
  referredBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  freePlan: { type: mongoose.Schema.Types.ObjectId, ref: "FreePlan" },
  theme: { type: String, default: "classic" },
  fontTheme: { type: String, default: "classic" },
  profilePicture: {
    type: String,
    // default: "default.png",
  },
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

app.get("/api/wishlist/count/:userId", async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const wishlistCount = user.wishlist.length;
    res.status(200).json({ wishlistCount });
  } catch (error) {
    res.status(500).json({ message: "Error fetching wishlist count", error });
  }
});

app.get("/api/wishlist/:userId", async (req, res) => {
  const { userId } = req.params;
  const { page = 1, sortby } = req.query;
  const limit = 6;
  const intPage = parseInt(page) || 1;
  const startIndex = (intPage - 1) * limit;
  const endIndex = intPage * limit;

  try {
    // Find user and populate wishlist
    const user = await User.findById(userId).populate("wishlist");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Default sorting
    let sorting = { sponsoredHoursRemaining: -1, createdAt: -1 };
    if (sortby) {
      if (sortby.startsWith("-")) {
        const field = sortby.slice(1);
        sorting = { [field]: -1 };
      } else {
        sorting = { [sortby]: 1 };
      }
    }

    // Query only the wishlist items (assuming wishlist contains Plot IDs)
    const query = { _id: { $in: user.wishlist } };

    // Fetch paginated plots
    const plots = await Plot.find(query)
      .sort(sorting) // Apply sorting
      .skip(startIndex) // Pagination
      .limit(limit);

    // const totalPlot = await Plot.countDocuments(query);
    const totalPlot = user.wishlist.length;
    console.log(totalPlot);

    // Response structure
    const result = {
      totalPlot,
      plotsPerPage: limit,
      pageCount: Math.ceil(totalPlot / limit),
      paginatedPlots: plots,
    };
    if (endIndex < totalPlot) {
      result.next = { page: intPage + 1 };
    }
    if (startIndex > 0) {
      result.prev = { page: intPage - 1 };
    }

    res.status(200).json(result);
    console.log(result);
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
    res
      .status(500)
      .json({ message: "Error Removing plot from Wishlist: ", error });
  }
});

// api for purchasedPlots
app.get("/api/purchasedPlots/:userId", async (req, res) => {
  const { userId } = req.params;
  const { page = 1 } = req.query;
  const limit = 6;
  const intPage = parseInt(page) || 1;
  const startIndex = (intPage - 1) * limit;
  const endIndex = intPage * limit;
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return res.status(400).json({ message: "Invalid user ID" });
  }
  try {
    // Find user and populate purchased plots
    const user = await User.findById(userId).populate({
      path: "purchasedPlots.plotId", // Populate the plotId field inside purchasedPlots
      select:
        "category subCategory state taluka village amount photos contactNumber isAvailable sponsoredHoursRemaining isOnSale area areaUnit",
    });

    if (!user) {
      return res.status(404).json({ message: "User   not found" });
    }

    // Separate plots with sponsored hours remaining from the rest
    const sponsoredPlots = user.purchasedPlots.filter(
      (plot) => plot.plotId.sponsoredHoursRemaining > 0
    );
    const nonSponsoredPlots = user.purchasedPlots.filter(
      (plot) => plot.plotId.sponsoredHoursRemaining === 0
    );

    // Sort sponsored plots by sponsored hours remaining in descending order
    sponsoredPlots.sort(
      (a, b) =>
        b.plotId.sponsoredHoursRemaining - a.plotId.sponsoredHoursRemaining
    );

    // Sort non-sponsored plots by purchase date in descending order
    nonSponsoredPlots.sort(
      (a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate)
    );

    // Combine sponsored and non-sponsored plots
    const resultPlots = [...sponsoredPlots, ...nonSponsoredPlots];

    // Paginate the plots
    const paginatedPlots = resultPlots.slice(startIndex, endIndex);

    // Response structure
    const result = {
      totalPlot: resultPlots.length,
      plotsPerPage: limit,
      pageCount: Math.ceil(resultPlots.length / limit),
      paginatedPlots: paginatedPlots.map((entry) => ({
        ...entry.plotId._doc,
        purchaseDate: entry.purchaseDate,
      })),
    };

    if (endIndex < resultPlots.length) {
      result.next = { page: intPage + 1 };
    }

    if (startIndex > 0) {
      result.prev = { page: intPage - 1 };
    }

    res.status(200).json(result);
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
    country: { type: String },
    state: { type: String },
    taluka: { type: String },
    village: { type: String },
    category: { type: [String] },
    subCategory: { type: String },
    area: {
      type: Number,
    },
    areaUnit: {
      type: String,
      enum: ["Acre", "Hectare", "Guntha"],
    },
    areaInSquareMeters: { type: Number },
    amount: {
      type: Number,
    },
    contactNumber: { type: String },
    photos: { type: [String] },
    isAvailable: { type: Boolean, default: true },
    isOnSale: { type: Boolean, default: false },
    purchasedBy: [purchasedBySchema],
    sponseredForHrs: { type: Number, default: 0 },
    sponsoredHours: { type: Number, default: 0 },
    sponsoredHoursRemaining: { type: Number, default: 0 },
    sponsoredHoursStartAt: { type: Date },

    sponsoredHoursExpiresAt: { type: Date },
    sponsoredHoursStartedAt: { type: Date },
    isDisabled: { type: Boolean, default: false },

    user: String,
  },
  {
    timestamps: true,
  }
);

const Plot = mongoose.model("Plot", plotSchema);

// Api to get particluar plot
app.get("/api/get-single-plot/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const plot = await Plot.findById(id);
    if (!plot) {
      return res.status(404).json({ message: "Plot not found" });
    }
    res.status(200).json(plot);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching plot", error });
  }
});

// Update plot status
app.put("/api/plots/:id/disable", async (req, res) => {
  const { id } = req.params;
  const { isDisabled } = req.body;

  try {
    const plot = await Plot.findByIdAndUpdate(
      id,
      { isDisabled },
      { new: true }
    );
    if (!plot) {
      return res.status(404).json({ message: "Plot not found" });
    }
    res.status(200).json({ message: "Plot status updated successfully", plot });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating plot status", error });
  }
});

const cropCategorySchema = new mongoose.Schema({
  categoryType: { type: String, required: true },
  subCategories: [{ type: String, required: true }],
});

const CropCategory = mongoose.model("CropCategory", cropCategorySchema);

app.post("/api/add-category", async (req, res) => {
  const { categoryType, subCategories } = req.body;

  try {
    const existingCategory = await CropCategory.findOne({ categoryType });
    if (existingCategory) {
      existingCategory.subCategories.push(...subCategories);
      await existingCategory.save();
      res.status(200).json(existingCategory);
    } else {
      const newCategory = new CropCategory({ categoryType, subCategories });
      const savedCategory = await newCategory.save();
      res.status(201).json(savedCategory);
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.get("/api/get-categories", async (req, res) => {
  try {
    const categories = await CropCategory.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put("/api/update-category/:id", async (req, res) => {
  try {
    const category = await CropCategory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!category) {
      return res.status(404).send({ message: "Category not found." });
    }
    res.send(category);
  } catch (error) {
    res.status(500).send({ error: "Failed to update category" });
  }
});

app.delete("/api/delete-category/:id", async (req, res) => {
  try {
    const category = await CropCategory.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).send({ message: "Category not found." });
    }
    res.send(category);
  } catch (error) {
    res.status(500).send({ error: "Failed to delete category" });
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
  // limits: { fileSize: 1024 * 1024 * 30 },
});

// API endpoint to handle form data and file uploads
app.post("/api/plots", upload.array("photos", 5), async (req, res) => {
  try {
    // new array to store the compressed image paths
    const compressedImagePaths = [];

    // compressing images
    for (const file of req.files) {
      const compressedImage = await sharp(file.path)
        .jpeg({
          quality: 80,
        })
        .toBuffer();

      // file path we can change if new directry want
      const compressedImagePath = file.path;
      await sharp(compressedImage).toFile(compressedImagePath);

      // storing the iamges in array
      compressedImagePaths.push(compressedImagePath);
    }

    // extracting the photos from plot data with the compressed ones
    const plotData = {
      ...req.body,
      photos: compressedImagePaths,
      areaUnit: req.body.areaUnit,
    };

    let areaInSquareMeters;
    switch (plotData.areaUnit) {
      case "Acre":
        areaInSquareMeters = plotData.area * 4046.8564224; // 1 acre ≈ 4046.8564224 m²
        break;
      case "Hectare":
        areaInSquareMeters = plotData.area * 10000; // 1 hectare = 10000 m²
        break;
      case "Guntha":
        areaInSquareMeters = plotData.area * 1011.7141056; // 1 guntha ≈ 1011.7141056 m²
        break;
      default:
        throw new Error(`Invalid area unit: ${plotData.areaUnit}`);
    }

    plotData.areaInSquareMeters = areaInSquareMeters;

    // Now we can proceed with saving the plot data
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
// app.put("/api/plots/update/:id", upload.array("photos"), async (req, res) => {
//   const { id } = req.params;
//   const {
//     country,
//     state,
//     taluka,
//     village,
//     area,
//     amount,
//     contactNumber,
//     category,
//     subCategory,
//     sponsoredHoursRemaining,
//   } = req.body;

//   try {
//     // Fetch existing plot to get old photos
//     const plot = await Plot.findById(id);
//     if (!plot) {
//       return res.status(404).json({ message: "Plot not found" });
//     }

//     // Existing photos sent from frontend (strings)
//     let existingPhotos = [];
//     if (req.body.photos) {
//       if (typeof req.body.photos === "string") {
//         // If only one photo string is sent, convert to array
//         existingPhotos = [req.body.photos];
//       } else if (Array.isArray(req.body.photos)) {
//         existingPhotos = req.body.photos;
//       }
//     }

//     // Determine photos removed by user (photos in old plot but not in existingPhotos)
//     const removedPhotos = plot.photos.filter(
//       (photo) => !existingPhotos.includes(photo)
//     );

//     // Delete removed photos from filesystem
//     for (const photoPath of removedPhotos) {
//       try {
//         if (fs.existsSync(photoPath)) {
//           fs.unlinkSync(photoPath);
//         }
//       } catch (err) {
//         console.error(`Failed to delete photo ${photoPath}:`, err);
//       }
//     }

//     // Process new uploaded photos from req.files
//     const newPhotos = [];
//     if (req.files && req.files.length > 0) {
//       for (const file of req.files) {
//         // Compress image using sharp
//         const compressedImage = await sharp(file.path)
//           .jpeg({ quality: 80 })
//           .toBuffer();

//         // Overwrite the original file with compressed image
//         await sharp(compressedImage).toFile(file.path);

//         newPhotos.push(file.path);
//       }
//     }

//     // Combine existing photos and new photos
//     const photos = [...existingPhotos, ...newPhotos];

//     // Update the plot with new data
//     const updatedPlot = await Plot.findByIdAndUpdate(
//       id,
//       {
//         country,
//         state,
//         taluka,
//         village,
//         area,
//         amount,
//         contactNumber,
//         category,
//         subCategory,
//         photos,
//         sponsoredHoursRemaining,
//       },
//       { new: true }
//     );

//     if (!updatedPlot) {
//       return res.status(404).json({ message: "Plot not found" });
//     }

//     res
//       .status(200)
//       .json({ message: "Plot details updated successfully", updatedPlot });
//   } catch (error) {
//     console.error("Error updating plot details:", error);
//     res.status(500).json({ message: "Error updating plot details", error });
//   }
// });

app.put(
  "/api/plots/update/:id",
  upload.array("photos", 5),
  async (req, res) => {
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
      subCategory,
      sponsoredHoursRemaining,
    } = req.body;

    try {
      // Fetch existing plot to get old photos
      const plot = await Plot.findById(id);
      if (!plot) {
        return res.status(404).json({ message: "Plot not found" });
      }

      // Existing photos sent from frontend (strings)
      let existingPhotos = [];
      if (req.body.photos) {
        if (typeof req.body.photos === "string") {
          // If only one photo string is sent, convert to array
          existingPhotos = [req.body.photos];
        } else if (Array.isArray(req.body.photos)) {
          existingPhotos = req.body.photos;
        }
      }

      // Determine photos removed by user (photos in old plot but not in existingPhotos)
      const removedPhotos = plot.photos.filter(
        (photo) => !existingPhotos.includes(photo)
      );

      // Delete removed photos from filesystem
      for (const photoPath of removedPhotos) {
        try {
          if (fs.existsSync(photoPath)) {
            fs.unlinkSync(photoPath);
          }
        } catch (err) {
          console.error(`Failed to delete photo ${photoPath}:`, err);
        }
      }

      // Process new uploaded photos from req.files
      const newPhotos = [];
      if (req.files && req.files.length > 0) {
        for (const file of req.files) {
          // Compress image using sharp
          const compressedImage = await sharp(file.path)
            .jpeg({ quality: 80 })
            .toBuffer();

          // Overwrite the original file with compressed image
          await sharp(compressedImage).toFile(file.path);

          newPhotos.push(file.path);
        }
      }

      // Combine existing photos and new photos
      let photos = [...existingPhotos, ...newPhotos];

      // Remove concatenated entries completely
      photos = photos.filter((photo) => !photo.includes(","));

      // Remove duplicates
      photos = [...new Set(photos)];

      console.log("data from req body", req.body);
      console.log("photos", photos);
      // Update the plot with new data
      const updatedPlot = await Plot.findByIdAndUpdate(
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
          subCategory,
          photos,
          sponsoredHoursRemaining,
        },
        { new: true }
      );

      console.log("updatedPlot", updatedPlot);

      if (!updatedPlot) {
        return res.status(404).json({ message: "Plot not found" });
      }

      res
        .status(200)
        .json({ message: "Plot details updated successfully", updatedPlot });
    } catch (error) {
      console.error("Error updating plot details:", error);
      res.status(500).json({ message: "Error updating plot details", error });
    }
  }
);

// api for display sponsored plots
app.get("/api/display-plots-home", async (req, res) => {
  try {
    const sponsoredPlots = await Plot.find({
      sponsoredHoursRemaining: { $gt: 0 },
    })
      .sort({ sponsoredHoursRemaining: -1 })
      .limit(3);

    if (sponsoredPlots.length < 3) {
      const remainingPlots = 3 - sponsoredPlots.length;

      console.log("remainingPlots", remainingPlots);
      const recentPlots = await Plot.find({
        sponsoredHoursRemaining: { $eq: 0 },
      })
        .sort({ createdAt: -1 })
        .limit(remainingPlots);

      const plots = [...sponsoredPlots, ...recentPlots];
      res.status(200).json(plots);
    } else {
      res.status(200).json(sponsoredPlots);
    }
  } catch (error) {
    res.status(500).json({ message: "Error fetching sponsored plots" });
  }
});

// api for display only plots with sponsoredHoursRemaining
app.get("/api/sponsored-plots", async (req, res) => {
  const {
    category,
    state,
    tehsil,
    page,
    sortby,
    search,
    user,
    disabled,
    subCategory,
    status,
    sponsoredHoursRemaining,
  } = req.query;
  const limit = 6;
  const intPage = parseInt(page);
  const startIndex = (intPage - 1) * limit;
  const endIndex = intPage * limit;
  try {
    const query = {};

    let sorting = { sponsoredHoursRemaining: -1, createdAt: -1 };

    if (status) {
      if (status === "sold") {
        query.isAvailable = false;
      } else if (status === "unsold") {
        query.isAvailable = true;
      }
    }

    // sorting using updatedAt updated one is first
    // let sorting = { updatedAt: -1 };
    if (user) {
      query.user = user;
    }
    if (disabled === "false") {
      query.isDisabled = false;
    } else if (disabled === "true") {
      query.isDisabled = true;
    }
    if (category) {
      const categories = category.split(",");
      if (categories.length > 0) {
        query.category = { $in: categories };
      }
    }
    if (subCategory) {
      query.subCategory = subCategory;
    }

    if (state) query.state = state;
    if (tehsil) query.taluka = tehsil;
    if (user) query.user = user;

    // Apply custom sorting if `sortby` is provided
    if (sortby) {
      if (sortby === "area") {
        sorting = { sponsoredHoursRemaining: -1, areaInSquareMeters: 1 };
      } else if (sortby === "-area") {
        sorting = { sponsoredHoursRemaining: -1, areaInSquareMeters: -1 };
      } else {
        sorting = { sponsoredHoursRemaining: -1, [sortby]: 1 };
        if (sortby.startsWith("-")) {
          sorting = { sponsoredHoursRemaining: -1, [sortby.slice(1)]: -1 };
        }
      }
    }

    // Sort plots by sponsored hours
    if (sortby === "sponsoredHoursRemaining") {
      query.sponsoredHoursRemaining = { $gt: 0 };
      sorting = { sponsoredHoursRemaining: -1, createdAt: -1 };
    }

    if (search) {
      const keyword = search;
      query.$or = [
        { state: { $regex: keyword, $options: "i" } },
        { taluka: { $regex: keyword, $options: "i" } },
        { village: { $regex: keyword, $options: "i" } },
        { category: { $regex: keyword, $options: "i" } },
        { subCategory: { $regex: keyword, $options: "i" } },
      ];
    }

    console.log("Query: ", query);

    const sponsoredPlots = await Plot.find({
      $and: [
        query,
        {
          sponsoredHoursRemaining: { $gt: 0 },
        },
      ],
    })
      .sort(sorting)
      .skip(startIndex) // Pagination: Skip to the starting index
      .limit(limit); // Pagination: Limit the number of results

    const totalPlot = await Plot.countDocuments({
      $and: [
        query,
        {
          sponsoredHoursRemaining: { $gt: 0 },
        },
      ],
    });
    const result = {
      totalPlot,
      plotsPerPage: limit,
      pageCount: Math.ceil(totalPlot / limit),
      paginatedPlots: sponsoredPlots,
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

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching sponsored plots" });
    console.log("error fetching spnsored plots", error);
  }
});

// fetch plots
app.get("/api/plots", async (req, res) => {
  const {
    category,
    state,
    tehsil,
    page,
    sortby,
    search,
    user,
    disabled,
    subCategory,
    status,
    sponsoredHoursRemaining,
  } = req.query;
  const limit = 6;
  const intPage = parseInt(page);
  const startIndex = (intPage - 1) * limit;
  const endIndex = intPage * limit;

  try {
    const query = {};
    // sorting using created at field newes first
    // let sorting = { createdAt: -1 };
    let sorting = { sponsoredHoursRemaining: -1, createdAt: -1 };

    if (status) {
      if (status === "sold") {
        query.isAvailable = false;
      } else if (status === "unsold") {
        query.isAvailable = true;
      }
    }

    // sorting using updatedAt updated one is first
    // let sorting = { updatedAt: -1 };
    if (user) {
      query.user = user;
    }
    if (disabled === "false") {
      query.isDisabled = false;
    } else if (disabled === "true") {
      query.isDisabled = true;
    }
    if (category) {
      const categories = category.split(",");
      if (categories.length > 0) {
        query.category = { $in: categories };
      }
    }
    if (subCategory) {
      query.subCategory = subCategory;
    }

    if (state) query.state = state;
    if (tehsil) query.taluka = tehsil;
    if (user) query.user = user;

    // Apply custom sorting if `sortby` is provided
    if (sortby) {
      if (sortby === "area") {
        sorting = { sponsoredHoursRemaining: -1, areaInSquareMeters: 1 };
      } else if (sortby === "-area") {
        sorting = { sponsoredHoursRemaining: -1, areaInSquareMeters: -1 };
      } else {
        sorting = { sponsoredHoursRemaining: -1, [sortby]: 1 };
        if (sortby.startsWith("-")) {
          sorting = { sponsoredHoursRemaining: -1, [sortby.slice(1)]: -1 };
        }
      }
    }

    // Sort plots by sponsored hours
    if (sortby === "sponsoredHoursRemaining") {
      query.sponsoredHoursRemaining = { $gt: 0 };
      sorting = { sponsoredHoursRemaining: -1, createdAt: -1 };
    }

    if (search) {
      const keyword = search;
      query.$or = [
        { state: { $regex: keyword, $options: "i" } },
        { taluka: { $regex: keyword, $options: "i" } },
        { village: { $regex: keyword, $options: "i" } },
        { category: { $regex: keyword, $options: "i" } },
        { subCategory: { $regex: keyword, $options: "i" } },
      ];
    }

    console.log("Query: ", query);

    // Fetch the plots with sorting and pagination
    const plots = await Plot.find(query)
      .sort(sorting)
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
    const defaultValues = await DefaultValues.findOne();
    if (user.role === "Buyer") {
      // user.noOfContacts = 10;
      user.noOfContacts = defaultValues.noOfContacts;
    } else if (user.role === "Seller") {
      // user.sponseredHours = 5;
      user.sponseredHours = defaultValues.sponsoredHours;
    }
    await user.save();
    res.status(201).send({ message: "User details saved successfully!" });
  } catch (err) {
    res.status(500).send({ error: "Failed to save user details" });
  }
});

// ***********************************default values schemas********************************
const defaultValuesSchema = new mongoose.Schema({
  noOfContacts: { type: Number, default: 0 },
  sponsoredHours: { type: Number, default: 0 },
});

const DefaultValues = mongoose.model("DefaultValues", defaultValuesSchema);

app.put("/api/default-values", async (req, res) => {
  try {
    const defaultValues = await DefaultValues.findOneAndUpdate({}, req.body, {
      new: true,
    });
    res.status(200).json(defaultValues);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update default values" });
  }
});

app.get("/api/get-default-values", async (req, res) => {
  try {
    const defaultValues = await DefaultValues.findOne();
    res.status(200).json(defaultValues);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch default values" });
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
// Update profile picture API
app.put(
  "/api/users/:id/profile-picture",
  upload.single("profilePicture"),
  async (req, res) => {
    const { id } = req.params;

    try {
      const user = await User.findById(id);
      if (!user) {
        return res.status(404).json({ message: "User   not found" });
      }

      user.profilePicture = req.file.path;
      await user.save();

      res
        .status(200)
        .json({ message: "Profile picture updated successfully", user });
    } catch (error) {
      console.error(error);
      res
        .status(500)
        .json({ message: "Error updating profile picture", error });
    }
  }
);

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
    res.status(500).json({ message: error });
  }
});

// Endpoint to fetch all users with role "buyer"
app.get("/api/users/buyer", async (req, res) => {
  try {
    const buyers = await User.find({ role: "Buyer" });
    res.status(200).json(buyers);
  } catch (error) {
    console.error("Error fetching buyers:", error.message);
    res.status(500).json({ message: error });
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
  buyerPlanPurchaseDate: { type: Date, default: Date.now },
});

// Plan Schema
const plansBuyer = new mongoose.Schema({
  name: String,
  originalPrice: Number,
  discountedPrice: Number,
  contacts: Number,
  buyerPlanPurchasedBy: [buyerPlanPurchasedBySchema],
});

const Plan = mongoose.model("Plan", plansBuyer);

// Add a new plan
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

// API endpoint to fetch a plan by its ID
app.get("/api/plans/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const plan = await Plan.findById(id);
    if (!plan) {
      return res.status(404).json({ message: "Plan not found" });
    }
    res.status(200).json(plan);
  } catch (error) {
    res.status(500).json({ message: "Error fetching plan", error });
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
    res.status(500).json({ message: error });
  }
});
// Seller Plan Schema

const sellerPlanPurchasedBySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User " },
  sellerPlanPurchasedDate: { type: Date, default: Date.now },
  sellerPlanExpiryDate: {
    type: Date,
    default: () => {
      const currentDate = new Date();
      currentDate.setMonth(currentDate.getMonth() + 1);
      return currentDate;
    },
  },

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
    res.status(500).json({ message: error });
  }
});

// api to display or get the plans data
app.get("/api/get-seller-plans", async (req, res) => {
  try {
    // i want to sort the plans by ascending order of discount price
    const plans = await PlansSeller.find().sort("discountedPrice");
    res.status(200).json(plans);
  } catch (error) {
    res.status(500).json({ message: error });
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
    res.status(500).json({ message: error });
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
    res.status(500).json({ message: error });
  }
});

// adding sellers to the plan
// API endpoint to fetch plan purchase history for a user
app.get("/api/users/:userId/plan-purchase-history", async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findById(userId).populate({
      path: "purchasedPlans.planId",
      select: "name originalPrice discountedPrice contacts",
      model: "Plan",
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Safely access plan details from populated planId
    const planPurchaseHistory = user.purchasedPlans
      .map((plan) => {
        if (!plan.planId) return null; // In case the plan was deleted
        return {
          planId: plan.planId._id,
          name: plan.planId.name,
          originalPrice: plan.planId.originalPrice,
          discountedPrice: plan.planId.discountedPrice,
          contacts: plan.planId.contacts,
          purchaseDate: plan.purchaseDate,
        };
      })
      .filter(Boolean); // Remove nulls

    res.status(200).json(planPurchaseHistory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});
// schema for storing purchase date
app.get("/api/users/:userId/buyer-plan-purchase-history", async (req, res) => {
  const { userId } = req.params;
  console.log("user id ", userId);
  try {
    const user = await User.findById(userId).populate({
      path: "purchasedPlans.planId",
      select: "name originalPrice discountedPrice contacts",
      model: "Plan", // Specify the model name as Plan
    });

    if (!user) {
      return res.status(404).json({ message: "User   not found" });
    }

    const buyerPlanPurchaseHistory = user.purchasedPlans.map((plan) => ({
      planId: plan.planId._id,
      name: plan.planId.name,
      originalPrice: plan.planId.originalPrice,
      discountedPrice: plan.planId.discountedPrice,
      contacts: plan.planId.contacts,
      purchaseDate: plan.purchaseDate,
    }));

    res.status(200).json({ buyerPlanPurchaseHistory });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message || "Internal server error" });
  }
});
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
    res.status(500).json({ message: error });
  }
});

// API endpoint to fetch plans bought by a user
app.get("/api/users/:userId/purchased-plans", async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findById(userId).populate("purchasedPlans.planId");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const purchasedPlans = user.purchasedPlans.map((plan) => ({
      planId: plan.planId._id,
      name: plan.planId.name,
      originalPrice: plan.planId.originalPrice,
      discountedPrice: plan.planId.discountedPrice,
      contacts: plan.planId.contacts,
      purchaseDate: plan.purchaseDate,
    }));

    res.status(200).json({ purchasedPlans });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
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
    res.status(500).json({ message: error });
  }
});

// api for sponsered plots

app.post("/api/assign-sponsor-hours", async (req, res) => {
  const { userId, plotId, sponsoredHours, startDate, startTime } = req.body;

  // Use moment to create a new date object and convert to IST
  const startDateTime = moment.tz(
    `${startDate} ${startTime}`,
    "YYYY-MM-DD HH:mm",
    "Asia/Kolkata"
  );

  // Check if the date is valid
  if (!startDateTime.isValid()) {
    return res.status(400).json({ message: "Invalid date" });
  }

  // Create a new Date object from the moment object
  const date = startDateTime.toDate();

  try {
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const plot = await Plot.findById(plotId);
    if (!plot) {
      return res.status(404).json({ message: "Plot not found" });
    }

    if (user.sponseredHours < sponsoredHours) {
      return res.status(400).json({ message: "Insufficient sponsored hours" });
    }

    plot.sponsoredHours = sponsoredHours;
    plot.sponsoredHoursStartAt = date;
    plot.sponsoredHoursExpiresAt = new Date(
      date.getTime() + sponsoredHours * 60 * 60 * 1000
    );

    // plot.sponsoredHoursRemaining = sponsoredHours;

    await plot.save();

    scheduleSponsoredHoursUpdate(plotId, startDate, startTime, sponsoredHours);

    // Schedule the reduction of sponsored hours
    // scheduleSponsoredHoursReduction(
    //   plotId,
    //   startDate,
    //   startTime,
    //   sponsoredHours
    // );

    res.status(200).json({ message: "Sponsored hours assigned successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});

// Function to reduce sponsored hours
async function reduceSponsoredHours(plotId) {
  try {
    const plot = await Plot.findById(plotId);
    if (!plot) {
      console.error(`Plot with ID ${plotId} not found.`);
      return;
    }

    const now = new Date();

    // Check if the current date is equal to the expiry date
    if (now >= plot.sponsoredHoursExpiresAt) {
      plot.sponsoredHoursRemaining = 0; // Set remaining hours to 0
      await plot.save();
      console.log(
        `Sponsored hours for plot ${plotId} have expired (or are expiring now). Remaining hours set to 0.`
      );
      return;
    }

    // Check if the current time is within the scheduled period
    if (
      now >= plot.sponsoredHoursStartAt &&
      now < plot.sponsoredHoursExpiresAt
    ) {
      // Reduce the remaining sponsored hours
      if (plot.sponsoredHoursRemaining > 0) {
        plot.sponsoredHoursRemaining -= 1; // Reduce by 1 hour
        await plot.save();
        console.log(
          `Reduced sponsored hours for plot ${plotId}. Remaining: ${plot.sponsoredHoursRemaining}`
        );
      } else {
        console.log(`No remaining sponsored hours for plot ${plotId}.`);
      }
    } else if (now >= plot.sponsoredHoursExpiresAt) {
      console.log(`Sponsored hours for plot ${plotId} have expired.`);
    } else {
      console.log(`Sponsored hours for plot ${plotId} are not active yet.`);
    }
  } catch (err) {
    console.error(`Error reducing sponsored hours for plot ${plotId}:`, err);
  }
}

async function scheduleSponsoredHoursUpdate(
  plotId,
  startDate,
  startTime,
  sponsoredHours
) {
  const startDateTime = moment
    .tz(`${startDate} ${startTime}`, "YYYY-MM-DD HH:mm", "Asia/Kolkata")
    .toDate();
  const now = new Date();

  // Calculate the delay in milliseconds
  const delay = startDateTime - now;

  console.log(`scheduleSponsoredHoursUpdate called for plot ${plotId}`);
  console.log(`Start date and time for plot ${plotId}: ${startDateTime}`);
  console.log(`Current time: ${now}`);
  console.log(`Calculated delay: ${delay}ms`);

  if (delay > 0) {
    console.log(
      `Scheduled to update sponsoredHoursRemaining for plot ${plotId} at ${startDateTime}`
    );

    // Use setTimeout to delay the update
    setTimeout(async () => {
      try {
        const plot = await Plot.findById(plotId);
        if (!plot) {
          console.error(`Plot with ID ${plotId} not found.`);
          return;
        }

        // Update the sponsoredHoursRemaining field
        plot.sponsoredHoursRemaining = sponsoredHours;
        await plot.save();

        console.log(
          `Updated sponsoredHoursRemaining for plot ${plotId} to ${sponsoredHours}`
        );

        // Start reducing hours after the update
        scheduleSponsoredHoursReduction(
          plotId,
          startDate,
          startTime,
          sponsoredHours
        );
      } catch (error) {
        console.error(
          `Error updating sponsoredHoursRemaining for plot ${plotId}:`,
          error
        );
      }
    }, delay);
  } else {
    console.log(
      `Start date and time for plot ${plotId} is in the past. Updating immediately.`
    );

    // Update immediately if the date is in the past
    try {
      const plot = await Plot.findById(plotId);
      if (!plot) {
        console.error(`Plot with ID ${plotId} not found.`);
        return;
      }

      plot.sponsoredHoursRemaining = sponsoredHours;
      await plot.save();

      console.log(
        `Updated sponsoredHoursRemaining for plot ${plotId} to ${sponsoredHours}`
      );

      // Start reducing hours immediately
      scheduleSponsoredHoursReduction(
        plotId,
        startDate,
        startTime,
        sponsoredHours
      );
    } catch (error) {
      console.error(
        `Error updating sponsoredHoursRemaining for plot ${plotId}:`,
        error
      );
    }
  }
}

const activeJobs = new Map(); // To track active cron jobs

async function scheduleSponsoredHoursReduction(
  plotId,
  startDate,
  startTime,
  sponsoredHours
) {
  const startDateTime = moment(
    `${startDate} ${startTime}`,
    "YYYY-MM-DD HH:mm"
  ).toDate();
  const now = new Date();

  console.log(`scheduleSponsoredHoursReduction called for plot ${plotId}`);
  console.log(`Start date and time for plot ${plotId}: ${startDateTime}`);
  console.log(`Current time: ${now}`);

  // Check if the job is already active
  if (activeJobs.has(plotId)) {
    console.log(`Cron job for plot ${plotId} is already active.`);
    return;
  }

  // Calculate the expiration time
  const expiresAt = new Date(
    startDateTime.getTime() + sponsoredHours * 60 * 60 * 1000
  );

  // Generate the cron expression for the specific minute of the start time
  const startMinute = startDateTime.getMinutes();
  const cronExpression = `${startMinute} * * * *`; // Run at the specific minute of every hour

  console.log(
    `Cron job is scheduled for plot ${plotId} with expression: ${cronExpression}`
  );

  // Schedule the cron job
  const job = cron.schedule(cronExpression, async () => {
    console.log(`Running cron job for plot ${plotId} at ${new Date()}`);

    try {
      const plot = await Plot.findById(plotId);
      if (!plot) {
        console.error(`Plot with ID ${plotId} not found.`);
        job.stop(); // Stop the job if the plot is not found
        activeJobs.delete(plotId);
        return;
      }

      const now = new Date();

      // Check if the sponsorship has expired
      if (now >= expiresAt) {
        console.log(`Sponsored hours for plot ${plotId} have expired.`);
        plot.sponsoredHoursRemaining = 0;
        await plot.save();
        job.stop(); // Stop the job when sponsorship expires
        activeJobs.delete(plotId);
        return;
      }

      // Reduce sponsored hours
      if (plot.sponsoredHoursRemaining > 0) {
        plot.sponsoredHoursRemaining -= 1;
        plot.sponsoredHoursStartedAt = now; // Update the last reduced time
        await plot.save();
        console.log(
          `Reduced sponsored hours for plot ${plotId}. Remaining: ${plot.sponsoredHoursRemaining}`
        );
      } else {
        console.log(`No remaining sponsored hours for plot ${plotId}.`);
        job.stop(); // Stop the job if no hours remain
        activeJobs.delete(plotId);
      }
    } catch (error) {
      console.error(`Error in cron job for plot ${plotId}:`, error);
    }
  });

  // Store the job in the active jobs map
  activeJobs.set(plotId, job);
}

async function initializeCronJobs() {
  const activePlots = await Plot.find({ sponsoredHoursRemaining: { $gt: 0 } });

  for (const plot of activePlots) {
    const { _id, sponsoredHoursStartAt, sponsoredHours } = plot;

    // Calculate the start date and time
    const startDate = moment(sponsoredHoursStartAt).format("YYYY-MM-DD");
    const startTime = moment(sponsoredHoursStartAt).format("HH:mm");

    // Schedule the reduction
    scheduleSponsoredHoursReduction(_id, startDate, startTime, sponsoredHours);
  }
}

// Call this function when the server starts
initializeCronJobs();

// Function to check and update expired sponsored hours
function checkExpiredSponsoredHours() {
  cron.schedule("* * * * *", async () => {
    try {
      const now = new Date();

      // Find plots where sponsoredHoursExpiresAt is less than or equal to the current time
      const expiredPlots = await Plot.find({
        sponsoredHoursExpiresAt: { $lte: now },
        sponsoredHoursRemaining: { $gt: 0 }, // Only check plots with remaining hours
      });

      for (const plot of expiredPlots) {
        plot.sponsoredHoursRemaining = 0; // Set remaining hours to 0
        await plot.save();
      }
    } catch (error) {}
  });
}

// Call this function to start the cron job
checkExpiredSponsoredHours();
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
    res.status(500).json({ message: error });
  }
});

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
    res.status(500).json({ message: error });
  }
});

// seller plans purchased
// API endpoint to fetch seller plans purchased by a user
app.get("/api/users/:userId/purchased-seller-plans", async (req, res) => {
  const { userId } = req.params;

  try {
    const user = await User.findById(userId).populate({
      path: "purchasedPlans.planId",
      select: "name originalPrice discountedPrice sponseredHrs",
      model: "PlansSeller",
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const purchasedSellerPlans = user.purchasedPlans.map((plan) => ({
      planId: plan.planId._id,
      name: plan.planId.name,
      originalPrice: plan.planId.originalPrice,
      discountedPrice: plan.planId.discountedPrice,
      sponseredHrs: plan.planId.sponseredHrs,
      purchaseDate: plan.purchaseDate,
    }));

    // Sort the plans by newest first
    purchasedSellerPlans.sort(
      (a, b) => new Date(b.purchaseDate) - new Date(a.purchaseDate)
    );

    res.status(200).json({ purchasedSellerPlans });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
});

// free plans module
app.post("/api/user-data", async (req, res) => {
  try {
    const user = new User(req.body);
    const freePlan = await FreePlan.findOne({ planType: user.role });
    user.freePlan = freePlan._id;
    await user.save();
    res.status(201).send({ message: "User created successfully" });
  } catch (err) {
    res.status(500).send({ error: "Failed to create user" });
  }
});
app.get("/api/get-free-plan", async (req, res) => {
  try {
    const freePlan = await FreePlan.findOne();
    res.status(200).json(freePlan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch free plan" });
  }
});

// api to display the plans from database
app.put("/api/free-plan", async (req, res) => {
  try {
    const freePlan = await FreePlan.findOneAndUpdate({}, req.body, {
      new: true,
    });
    res.status(200).json(freePlan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to update free plan" });
  }
});

const freePlanSchema = new mongoose.Schema({
  planType: { type: String, enum: ["seller", "buyer"] },
  sponsoredHours: { type: Number, default: 0 },
  noOfContacts: { type: Number, default: 0 },
});
const FreePlan = mongoose.model("FreePlan", freePlanSchema);

const freePlan = new FreePlan({
  planType: "seller",
  sponsoredHours: 5,
  noOfContacts: 10,
});
freePlan.save();

// ********************** DASHBOARD MANAGEMENT BY ADMIN********************************

const imageSchema = new mongoose.Schema({
  name: String,
  url: String,
});

const Image = mongoose.model("Image", imageSchema);

// Add image
app.post("/api/images", async (req, res) => {
  const { name, url } = req.body;
  const image = new Image({ name, url });
  try {
    const savedImage = await image.save();
    res.status(201).json(savedImage);
  } catch (error) {
    res.status(500).json({ message: "Error adding image", error });
  }
});

// Edit image
app.put("/api/images/:id", async (req, res) => {
  const { id } = req.params;
  const { name, url } = req.body;
  try {
    const updatedImage = await Image.findByIdAndUpdate(
      id,
      { name, url },
      { new: true }
    );
    res.status(200).json(updatedImage);
  } catch (error) {
    res.status(500).json({ message: "Error editing image", error });
  }
});

// Delete image
app.delete("/api/images/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const deletedImage = await Image.findByIdAndDelete(id);
    res.status(200).json({ message: "Image deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting image", error });
  }
});

app.get("/api/images", async (req, res) => {
  try {
    const images = await Image.find();
    res.status(200).json(images);
  } catch (error) {
    res.status(500).json({ message: "Error fetching images", error });
  }
});

// *********************************Modified API FOR IMAGES***********************************

// Create a new multer instance for banner images
const bannerStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "bannerImages/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const bannerUpload = multer({
  storage: bannerStorage,
  // limits: { fileSize: 1024 * 1024 * 30 },
});
// Create a new mongoose model for images
const bannerImage = new mongoose.Schema({
  name: String,
  url: String,
});

const Banner = mongoose.model("Banner", bannerImage);

// API endpoint to handle banner image uploads
app.post(
  "/api/upload-banner-images",
  upload.array("file", 12), // Accept up to 12 files
  async (req, res) => {
    try {
      const files = req.files;
      const fileNames = files.map((file) => file.filename);
      const filePaths = files.map((file) => file.path);

      // Save the files to the database
      const images = files.map((file) => {
        return new Banner({
          name: req.body.name,
          url: file.path,
        });
      });
      await Promise.all(images.map((image) => image.save()));

      res.status(201).send({
        message: "Files uploaded successfully!",
        files: fileNames,
      });
    } catch (err) {
      console.error(err);
      res.status(500).send({ error: "Failed to upload files" });
    }
  }
);
// Fetch banner images
app.get("/api/get-banner-images", async (req, res) => {
  try {
    const bannerImages = await Banner.find();
    res.status(200).json(bannerImages);
  } catch (error) {
    res.status(500).json({ message: "Error fetching banner images", error });
  }
});

// delete banner image
app.delete("/api/delete-banner-images/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const deletedImage = await Banner.findByIdAndDelete(id);
    res.status(200).json({ message: "Image deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting image", error });
  }
});

// ******************************* API FOR RAZOR PAY ********************************************************

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});
// Create Razorpay Order
app.post("/create-order", async (req, res) => {
  try {
    const { amount, currency } = req.body;

    const options = {
      amount: amount * 100,
      currency: currency || "INR",
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//custom endpoint for the razorpay
app.post("/app/create-payment-order", async (req, res) => {
  const { amount } = req.body;
});

// Verify Payment Signature
app.post("/verify-payment", (req, res) => {
  try {
    console.log("Received payment verification request:", req.body);

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res
        .status(400)
        .json({ success: false, message: "Missing payment details" });
    }

    const generated_signature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generated_signature === razorpay_signature) {
      console.log("Payment verification successful!");
      return res.json({
        success: true,
        message: "Payment verified successfully!",
      });
    } else {
      console.log("Invalid payment signature!");
      return res
        .status(400)
        .json({ success: false, message: "Invalid payment signature" });
    }
  } catch (error) {
    console.error("Error verifying payment:", error);
    res.status(500).json({
      success: false,
      message: error,
      error: error.message,
    });
  }
});

// ****************************************STORING THEME IN BACKEND*******************************************

// color theme store in database
app.put("/api/users/:id/theme", async (req, res) => {
  const { id } = req.params;
  const { theme, fontTheme } = req.body;

  console.log("Stored theme: ", theme, fontTheme);
  try {
    const user = await User.findByIdAndUpdate(
      id,
      { theme, fontTheme },
      { new: true }
    );
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Error updating user theme", error });
  }
});

app.get("/api/users/:id/theme", async (req, res) => {
  const { id } = req.params;

  try {
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ theme: user.theme });
  } catch (error) {
    res.status(500).json({ message: "Error fetching user theme", error });
  }
});

//create a basic login form with username and password
app.post("/api/login-user", async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.find({ username });

    // const passkeys = "12345678";

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    // if (user.password !== passkeys) {
    //   return res.status(401).json({ message: "Invalid password" });
    // }

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user", error });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
