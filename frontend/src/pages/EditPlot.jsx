import React, { useState } from "react";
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

  const handleChange = (event) => {
    const { name, value } = event.target;
    setPlotDetails({ ...plotDetails, [name]: value });
  };

  const handleRemovephoto = (index) => {
    const newphotos = [...photos];
    newphotos.splice(index, 1);
    setphotos(newphotos);
  };

  const handlephotoChange = (event) => {
    const newphotos = Array.from(event.target.files);
    setphotos([...photos, ...newphotos]);
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData();

    Object.entries(plotDetails).forEach(([key, value]) => {
      formData.append(key, value);
    });

    for (const photo of photos) {
      formData.append("photos", photo, photo.name);
    }

    try {
      const response = await fetch(`${url}/api/plots/update/${plot._id}`, {
        method: "PUT",
        body: formData,
      });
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
          <Box sx={{ flex: "1 1 calc(50% - 8px)" }}>
            <Typography sx={{ fontFamily: fonts.poppins, marginBottom: 1 }}>
              Category
            </Typography>
            <FormControl fullWidth>
              <Select
                value={plotDetails.category}
                onChange={handleChange}
                name="category"
                variant="outlined"
              >
                <MenuItem value="Pomegranate Farm">Pomegranate Farm</MenuItem>
                <MenuItem value="Apple Farm">Apple Farm</MenuItem>
                <MenuItem value="Orange Farm">Orange Farm</MenuItem>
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
            accept="photo/*"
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
                <img
                  src={URL.createObjectURL(photo)}
                  alt="Plot"
                  width="100%"
                  height="100%"
                  style={{ borderRadius: 4 }}
                />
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
