const express = require("express");
const multer = require("multer");
const app = express();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "bannerImages/");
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
app.post("/api/images", upload.array("photos", 5), async (req, res) => {
  try {
    const image = {
      name: req.body.name,
      url: req.files.map((file) => file.path),
    };

    const newImage = new Image(image);
    await newImage.save();

    res.status(201).send({
      message: "Image details saved successfully!",
      newImage,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send({ error: "Failed to save image details" });
  }
});
