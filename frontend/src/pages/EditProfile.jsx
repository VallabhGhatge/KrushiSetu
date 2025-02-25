import React, { useState, useEffect } from "react";
import {
  TextField,
  Button,
  Box,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { colors, fonts, size } from "../ColorFont/color";
import { url } from "../ConstUrl/Url";

const EditProfile = ({ userData, closeModal, open, handleClose }) => {
  const navigate = useNavigate();
  const [edited, setEdited] = useState(false);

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
        setEdited(true); // Set edited to true after successful update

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
  useEffect(() => {
    if (edited) {
      // Re-render the page or perform any other action you want
      navigate(0); // This will re-render the current page
      setEdited(false);
    }
  }, [edited, navigate]);

  return (
    <Dialog open={true} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle
        sx={{
          fontFamily: fonts.poppins,
          fontWeight: 600,
          color: colors.primary_dark,
          textAlign: "center",
        }}
      >
        Edit Your Profile
      </DialogTitle>

      <DialogContent>
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: 2,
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
                type="number"
                value={formData.age}
                onChange={handleChange}
                fullWidth
                required
                size="small"
              />
              <TextField
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                fullWidth
                required
                size="small"
              />
            </Box>

            <Box
              sx={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}
            >
              <TextField
                label="Phone Number"
                name="phoneNumber"
                type="tel"
                value={formData.phoneNumber}
                onChange={handleChange}
                fullWidth
                required
                size="small"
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
        </Box>
      </DialogContent>

      <DialogActions sx={{ padding: "16px", justifyContent: "space-between" }}>
        <Button
          variant="contained"
          onClick={handleClose}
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
      </DialogActions>
    </Dialog>
  );
};

export default EditProfile;
