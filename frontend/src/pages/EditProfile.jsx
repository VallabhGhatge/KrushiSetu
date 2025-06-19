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

const EditProfile = ({ userData, closeModal }) => {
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
  const [open, setOpen] = useState(true);

  const handleClose = () => {
    setOpen(false);
    closeModal();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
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
    <Dialog
      open={true}
      maxWidth={false} // Disable default width constraints
      fullWidth
      PaperProps={{
        sx: {
          width: "80%", // Increased width to 80% of screen
          maxWidth: "1000px", // Limit max width for extra-large screens
          margin: "auto",
          borderRadius: 5,
        },
      }}
    >
      <DialogTitle
        sx={{
          fontFamily: fonts.poppins,
          fontWeight: 600,
          color: colors.primary_dark,
          textAlign: "center",
          fontSize: size.title,
        }}
      >
        Edit Your Profile
      </DialogTitle>

      <DialogContent
        sx={{
          padding: 2,
          overflowY: "auto",
          maxHeight: "70vh", // Allow scrolling if content exceeds 70% of viewport height
        }}
      >
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              gap: 10,
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
                flex: 1,
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontWeight: 500,
                    color: colors.text,
                  }}
                >
                  First Name
                </Typography>
                <TextField
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  fullWidth
                  required
                  size="small"
                  InputProps={{
                    sx: {
                      borderRadius: 3, // 2 corresponds to 16px (MUI spacing scale)
                    },
                  }}
                />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontWeight: 500,
                    color: colors.text,
                  }}
                >
                  Last Name
                </Typography>
                <TextField
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  fullWidth
                  required
                  size="small"
                  InputProps={{
                    sx: {
                      borderRadius: 3, // 2 corresponds to 16px (MUI spacing scale)
                    },
                  }}
                />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontWeight: 500,
                    color: colors.text,
                  }}
                >
                  Gender
                </Typography>
                <TextField
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  fullWidth
                  required
                  size="small"
                  InputProps={{
                    sx: {
                      borderRadius: 3, // 2 corresponds to 16px (MUI spacing scale)
                    },
                  }}
                />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontWeight: 500,
                    color: colors.text,
                  }}
                >
                  Age
                </Typography>
                <TextField
                  name="age"
                  type="number"
                  value={formData.age}
                  onChange={handleChange}
                  fullWidth
                  required
                  size="small"
                  InputProps={{
                    sx: {
                      borderRadius: 3, // 2 corresponds to 16px (MUI spacing scale)
                    },
                  }}
                />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontWeight: 500,
                    color: colors.text,
                  }}
                >
                  Email
                </Typography>
                <TextField
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  fullWidth
                  required
                  size="small"
                  InputProps={{
                    sx: {
                      borderRadius: 3, // 2 corresponds to 16px (MUI spacing scale)
                    },
                  }}
                />
              </Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
                flex: 1,
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontWeight: 500,
                    color: colors.text,
                  }}
                >
                  Phone Number
                </Typography>
                <TextField
                  name="phoneNumber"
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  fullWidth
                  required
                  size="small"
                  InputProps={{
                    sx: {
                      borderRadius: 3, // 2 corresponds to 16px (MUI spacing scale)
                    },
                  }}
                />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontWeight: 500,
                    color: colors.text,
                  }}
                >
                  Country
                </Typography>
                <TextField
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  fullWidth
                  required
                  size="small"
                  disabled
                  InputProps={{
                    sx: {
                      borderRadius: 3, // 2 corresponds to 16px (MUI spacing scale)
                    },
                  }}
                />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontWeight: 500,
                    color: colors.text,
                  }}
                >
                  State
                </Typography>
                <TextField
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  fullWidth
                  required
                  size="small"
                  InputProps={{
                    sx: {
                      borderRadius: 3, // 2 corresponds to 16px (MUI spacing scale)
                    },
                  }}
                />
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontWeight: 500,
                    color: colors.text,
                  }}
                >
                  Takula
                </Typography>
                <TextField
                  name="tahsil"
                  value={formData.tahsil}
                  onChange={handleChange}
                  fullWidth
                  required
                  size="small"
                  InputProps={{
                    sx: {
                      borderRadius: 3, // 2 corresponds to 16px (MUI spacing scale)
                    },
                  }}
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ padding: 2, justifyContent: "space-between" }}>
        <Button
          variant="contained"
          size="small"
          sx={{ fontFamily: fonts.poppins, backgroundImage: colors.button }}
          onClick={handleClose}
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
