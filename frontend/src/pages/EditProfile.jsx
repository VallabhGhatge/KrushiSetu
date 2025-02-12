import React, { useState, useEffect } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { colors, fonts, size } from "../ColorFont/color";
import { url } from "../ConstUrl/Url";

const EditProfile = ({ userData, closeModal }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: userData.firstName || "",
    lastName: userData.lastName || "",
    gender: userData.gender || "",
    age: userData.age || "",
    role: userData.role || "",
    email: userData.email || "",
    phoneNumber: userData.phoneNumber || "",
    country: userData.country || "",
    state: userData.state || "",
    tahsil: userData.tahsil || "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    console.log("saved");
    e.preventDefault();
    setLoading(true);
    const userId = userData._id;
    try {
      const response = await fetch(
        `${url}/api/users/update-profile/${userId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        closeModal();
      } else {
        alert("Error updating profile: " + data.message);
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Error updating profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        width: "40vw", // Full viewport width
        height: "100vh", // Full viewport height to center vertically
        display: "flex",
        justifyContent: "center", // Centers horizontally
        alignItems: "center", // Centers vertically
        backgroundColor: colors.background1, // Optional: Background color
      }}
    >
      <Box
        sx={{
          width: "100%", // Ensures it takes full width of the parent container
          maxWidth: "500px", // Restricts the form width for better UI
          padding: 4, // Adds padding inside the box
          borderRadius: 2,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          backgroundColor: colors.background3, // Ensures background is visible
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)", // Adds shadow effect
        }}
      >
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontSize: size.title,
            fontWeight: 600,
            color: colors.primary_dark,
            textAlign: "center",
          }}
        >
          Edit Your Profile
        </Typography>

        <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%" }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" }, // Responsive for mobile
              gap: 2,
              width: "100%",
            }}
          >
            <Box
              sx={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}
            >
              <TextField
                label="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                fullWidth
                required
                size="small"
              />
              <TextField
                label="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                fullWidth
                required
                size="small"
              />
              <TextField
                label="Gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                fullWidth
                required
                size="small"
              />
              <TextField
                label="Age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                fullWidth
                required
                size="small"
                type="number"
              />
              <TextField
                label="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                fullWidth
                required
                size="small"
                type="email"
              />
            </Box>

            <Box
              sx={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}
            >
              <TextField
                label="Phone Number"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                fullWidth
                required
                size="small"
                type="tel"
              />
              <TextField
                label="Country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                fullWidth
                required
                size="small"
                disabled
              />
              <TextField
                label="State"
                name="state"
                value={formData.state}
                onChange={handleChange}
                fullWidth
                required
                size="small"
              />
              <TextField
                label="Tahsil"
                name="tahsil"
                value={formData.tahsil}
                onChange={handleChange}
                fullWidth
                required
                size="small"
              />
            </Box>
          </Box>

          <Box
            sx={{
              marginTop: 3,
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <Button
              variant="contained"
              onClick={closeModal}
              size="small"
              sx={{ fontFamily: fonts.poppins, backgroundImage: colors.button }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              size="small"
              disabled={loading}
              sx={{
                fontFamily: fonts.poppins,
                backgroundImage: colors.button,
                textTransform: "none",
              }}
              onClick={handleSubmit}
            >
              {loading ? "Updating..." : "Save Changes"}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default EditProfile;
