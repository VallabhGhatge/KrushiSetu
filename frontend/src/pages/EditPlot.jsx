import React, { useState } from "react";
import {
  Box,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Button,
} from "@mui/material";

const EditPlot = ({ plot, onClose }) => {
  const [plotDetails, setPlotDetails] = useState(plot);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setPlotDetails({ ...plotDetails, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch(
        `http://localhost:5000/api/plots/update/${plot._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(plotDetails),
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
              value={plotDetails.category} // Ensure strict comparison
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
          <Button variant="contained" type="submit">
            Update Plot Details
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default EditPlot;
