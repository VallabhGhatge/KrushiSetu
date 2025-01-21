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
      const response = await fetch(
        `http://localhost:5000/api/plots/update/${plot._id}`,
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
    <Box>
      <form onSubmit={handleSubmit}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            label="Plot Area"
            name="area"
            value={plotDetails.area}
            onChange={handleChange}
          />
          <FormControl>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={plotDetails.category}
              onChange={handleChange}
              name="category"
            >
              <MenuItem value="Pomegranate Farm">Pomegranate Farm</MenuItem>
              <MenuItem value="Apple Farm">Apple Farm</MenuItem>
              <MenuItem value="Orange Farm">Orange Farm</MenuItem>
            </Select>
          </FormControl>
          <TextField
            label="Amount"
            name="amount"
            value={plotDetails.amount}
            onChange={handleChange}
          />
          <TextField
            label="Phone Number"
            name="contactNumber"
            value={plotDetails.contactNumber}
            onChange={handleChange}
          />

          {/* photo upload section */}
          <Typography variant="body2">photos</Typography>
          <input
            type="file"
            multiple
            accept="photo/*"
            onChange={handlephotoChange}
          />
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {photos.map((photo, index) => (
              <Box key={index}>
                {/* <img src={URL.createObjectURL(photo)} alt="Plot" width={100} /> */}
                <IconButton onClick={() => handleRemovephoto(index)}>
                  <RemoveCircleOutline fontSize="small" />
                </IconButton>
              </Box>
            ))}
          </Box>

          <Button variant="contained" type="submit">
            Update Plot Details
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default EditPlot;
