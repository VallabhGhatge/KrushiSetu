import React, { useEffect, useState } from "react";
import {
  Box,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Button,
  IconButton,
  Typography,
} from "@mui/material";
import { AddCircleOutline, RemoveCircleOutline } from "@mui/icons-material";
import { fonts, colors, size } from "../ColorFont/color";
import { url } from "../ConstUrl/Url";

const EditPlot = ({ plot, onClose }) => {
  const [plotDetails, setPlotDetails] = useState(plot);
  const [photos, setphotos] = useState(plot.photos || []);
  const [selectedCategory, setSelectedCategory] = useState(""); // Selected category
  const [categories, setCategories] = useState([]); // To store fetched categories
  const [subCategories, setSubCategories] = useState([]);
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [newPhotos, setNewPhotos] = useState([]); // To store new photos

  useEffect(() => {
    fetch(`${url}/api/get-categories`)
      .then((response) => response.json())
      .then((data) => {
        setCategories(data);
      })
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      const category = categories.find(
        (category) => category.categoryType === selectedCategory
      );
      if (category) {
        setSubCategories(category.subCategories);
      }
    }
  }, [selectedCategory]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (name === "category") {
      const category = categories.find(
        (category) => category.categoryType === value
      );
      if (category) {
        setSubCategories(category.subCategories);
      }
      setPlotDetails({ ...plotDetails, category: value });
    } else if (name === "subCategory") {
      setPlotDetails({ ...plotDetails, subCategory: value });
    } else {
      setPlotDetails({ ...plotDetails, [name]: value });
    }
  };

  const handleRemovephoto = (index) => {
    const newphotos = [...photos];
    newphotos.splice(index, 1);
    setphotos(newphotos);
  };
  useEffect(() => {
    setphotos(plot.photos || []);
    setNewPhotos(plot.photos || []);
  }, [plot]);

  const handlephotoChange = (event) => {
    const newphotos = Array.from(event.target.files);
    if (newphotos.length > 0) {
      setNewPhotos([...photos, ...newphotos]);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData();

    Object.entries(plotDetails).forEach(([key, value]) => {
      formData.append(key, value);
    });

    // Append the updated photos to the form data
    for (const photo of newPhotos) {
      if (typeof photo === "string") {
        // If photo is a string, append it as a string
        formData.append("photos", photo);
      } else {
        // If photo is a file object, append it as a file
        formData.append("photos", photo, photo.name);
      }
    }

    try {
      const response = await fetch(
        // `http://localhost:5000/api/plots/update/${plot._id}`,
        `${url}/api/plots/update/${plot._id}`,

        {
          method: "PUT",
          body: formData,
        }
      );
      if (response.ok) {
        alert("Plot details updated successfully!");
        console.log("Plot details updated successfully", plotDetails);
      } else {
        const errorData = await response.json();
        alert(`Failed to update: ${errorData.error}`);
      }
    } catch (error) {
      console.error("Error updating plot details:", error);
      alert("An error occurred while updating the plot details.");
    }
    onClose();
  };

  return (
    <Box
      sx={{
        padding: "14px",
        borderRadius: 2,
        boxShadow: 3,
        maxWidth: 800,
        margin: "auto",
      }}
    >
      <Typography
        variant="h5"
        sx={{
          fontFamily: fonts.poppins,
          marginBottom: 3,
          fontSize: size.title,
          fontWeight: 600,
          color: colors.primary_dark,
          textAlign: "center",
        }}
      >
        Update Plot Details
      </Typography>
      <form onSubmit={handleSubmit}>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
          <Box sx={{ flex: "1 1 calc(50% - 8px)" }}>
            <Typography sx={{ fontFamily: fonts.poppins, marginBottom: 1 }}>
              Area
            </Typography>
            <TextField
              name="area"
              value={plotDetails.area}
              onChange={handleChange}
              fullWidth
              variant="outlined"
            />
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: size.formLabel,
                fontWeight: 500,
                marginBottom: "4px",
                color: colors.primary_dark,
              }}
            >
              Select Crop
            </Typography>
            <FormControl size="small">
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={plotDetails.category}
                onChange={(event) => handleChange(event)}
                name="category"
              >
                {categories.map((category) => (
                  <MenuItem key={category._id} value={category.categoryType}>
                    {category.categoryType}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: size.formLabel,
                fontWeight: 500,
                marginBottom: "4px",
                color: colors.primary_dark,
              }}
            >
              Select Subcategory
            </Typography>
            <FormControl size="small">
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={plotDetails.subCategory}
                onChange={(event) => handleChange(event)}
                name="subCategory"
              >
                {subCategories.map((subcategory) => (
                  <MenuItem key={subcategory} value={subcategory}>
                    {subcategory}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          <Box sx={{ flex: "1 1 calc(50% - 8px)" }}>
            <Typography sx={{ fontFamily: fonts.poppins, marginBottom: 1 }}>
              Amount
            </Typography>
            <TextField
              name="amount"
              value={plotDetails.amount}
              onChange={handleChange}
              fullWidth
              variant="outlined"
            />
          </Box>
          <Box sx={{ flex: "1 1 calc(50% - 8px)" }}>
            <Typography sx={{ fontFamily: fonts.poppins, marginBottom: 1 }}>
              Contact
            </Typography>
            <TextField
              name="contactNumber"
              value={plotDetails.contactNumber}
              onChange={handleChange}
              fullWidth
              variant="outlined"
            />
          </Box>
        </Box>

        <Box sx={{ marginTop: 3 }}>
          <Typography
            variant="body2"
            sx={{ fontFamily: fonts.poppins, marginBottom: 1 }}
          >
            Photos
          </Typography>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handlephotoChange}
          />
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, marginTop: 2 }}>
            {photos.map((photo, index) => (
              <Box
                key={index}
                sx={{
                  position: "relative",
                  width: 100,
                  height: 100,
                  border: "1px solid #ddd",
                  borderRadius: 1,
                }}
              >
                {typeof photo === "string" ? (
                  <img
                    src={photo}
                    alt="Plot"
                    width="100%"
                    height="100%"
                    style={{ borderRadius: 4 }}
                  />
                ) : (
                  <img
                    src={URL.createObjectURL(photo)}
                    alt="Plot"
                    width="100%"
                    height="100%"
                    style={{ borderRadius: 4 }}
                  />
                )}
                <IconButton
                  onClick={() => handleRemovephoto(index)}
                  sx={{
                    position: "absolute",
                    top: -5,
                    right: -5,
                    backgroundColor: "rgba(0,0,0,0.5)",
                    color: "#fff",
                  }}
                >
                  <RemoveCircleOutline fontSize="small" />
                </IconButton>
              </Box>
            ))}
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            marginTop: 4,
            alignItems: "center",
          }}
        >
          <Button
            variant="contained"
            type="submit"
            sx={{
              fontFamily: fonts.poppins,
              width: "30%",
              backgroundImage: colors.button,
            }}
          >
            Update
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default EditPlot;
