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
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
  }}
>
  <Box
    sx={{
      padding: 2,
      borderRadius: 2,
      display: "flex",
      flexDirection: "column",
      gap: 2,
      background: colors.background3,
      width: "70vw", // Set the width to 70% of the viewport width
    }}
  >
    <Typography
      sx={{
        fontFamily: fonts.poppins,
        fontSize: size.title,
        fontWeight: 600,
        color: colors.primary_dark,
      }}
    >
      Edit Your Profile
    </Typography>

    <Box onSubmit={handleSubmit}>
      <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: 'center', gap: 2 }}>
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
            label="Role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            fullWidth
            required
            size="small"
          />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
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
          marginTop: 2,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Button
        variant="contained"
          onClick={closeModal}
          size="small"
          sx={{fontFamily:fonts.poppins, backgroundImage:colors.button}}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          size="small"
          disabled={loading}
          sx={{
            fontFamily: fonts.poppins,
            backgroundImage:colors.button,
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
