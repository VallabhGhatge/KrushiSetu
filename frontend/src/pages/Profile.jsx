import React, { useEffect, useState } from "react";
import {
  Avatar,
  Typography,
  Button,
  Paper,
  Box,
  Skeleton,
  Stack,
  TextField,
  Modal,
  Backdrop,
  Fade,
  Tooltip,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../auth/firebase-config/firebase";
import { useTranslation } from "react-i18next";
import EditIcon from "@mui/icons-material/Edit";
import LogoutIcon from "@mui/icons-material/Logout";
import { colors, fonts, size } from "../ColorFont/color";
import EditProfile from "./EditProfile";
import { Edit, Toys } from "@mui/icons-material";
import { url } from "../ConstUrl/Url";

const Profile = ({ userData }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [userDetails, setUserDetails] = useState(null);
  const [purchasedPlans, setPurchasedPlans] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [userDataForEdit, setUserDataForEdit] = useState(null);
  const [isModalClosed, setIsModalClosed] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(userData);

  const handleEditClick = () => {
    setIsEditing((prev) => !prev);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setUserDetails({
        username: user.displayName || "User",
        email: user.email || "N/A",
        phoneNumber: user.phoneNumber || "N/A",
        photoURL: user.photoURL,
      });
    }

    const fetchPurchasedPlans = async () => {
      try {
        const response = await fetch(`${url}/api/user-data/${userData?._id}`);
        const data = await response.json();
        setPurchasedPlans(data.purchasedPlans);
      } catch (error) {
        console.error("Error fetching purchased plans:", error);
      }
    };
    fetchPurchasedPlans();

    setIsModalClosed(false);
  }, [userData, isModalClosed, showEditModal]);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      window.location.reload();
      navigate("/home");
    } catch (error) {
      console.error("Error signing out:", error.message);
    }
  };

  const handleSubmit = async () => {
    // e.preventDefault();
    // reload the window when this function is called
    setIsEditing((prev) => !prev);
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
        window.location.reload();
      } else {
        alert("Error updating profile: " + data.message);
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Error updating profile");
    }
  };

  // const handleEditClick = () => {
  //   setShowEditModal(true);
  //   setUserDataForEdit(userData);
  // };

  const closeModal = () => {
    setShowEditModal(false);
    setIsModalClosed((prev) => !prev);
  };

  if (!userDetails) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
        }}
      >
        <Paper
          elevation={3}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: 5,
            borderBottom: "1px solid gray",
            width: "100%",
            height: "100%",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 50,
              width: "100%",
              marginBottom: 5,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 50,
                }}
              >
                <Button>
                  <Skeleton variant="text" sx={{ width: 80, height: 40 }} />
                </Button>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  <Skeleton variant="text" sx={{ width: 200, height: 50 }} />
                  <Skeleton variant="text" sx={{ width: 200, height: 50 }} />
                </Box>
              </Box>
              <Avatar>
                <Skeleton variant="circular" sx={{ width: 60, height: 60 }} />
              </Avatar>
            </Box>
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                gap: 10,
                marginBottom: 5,
              }}
            >
              <Box>
                <Skeleton sx={{ width: 200, height: 100 }} />
              </Box>

              <Box>
                <Skeleton sx={{ width: 200, height: 100 }} />
              </Box>

              <Box>
                <Skeleton sx={{ width: 200, height: 100 }} />
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                gap: 10,
                marginBottom: 5,
              }}
            >
              <Box>
                <Skeleton sx={{ width: 200, height: 100 }} />
              </Box>

              <Box>
                <Skeleton sx={{ width: 200, height: 100 }} />
              </Box>

              <Box>
                <Skeleton sx={{ width: 200, height: 100 }} />
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                gap: 10,
                marginBottom: 5,
              }}
            >
              <Box>
                <Skeleton sx={{ width: 200, height: 100 }} />
              </Box>

              <Box>
                <Skeleton sx={{ width: 200, height: 100 }} />
              </Box>

              <Box>
                <Skeleton sx={{ width: 200, height: 100 }} />
              </Box>
            </Box>
          </Box>

          <Button>
            <Skeleton sx={{ width: 100, height: 50 }} />
          </Button>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ background: colors.background3, flex: 1 }}>
      <Box sx={{ margin: "14px" }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "baseline",
            justifyContent: "space-between",
          }}
        >
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.title,
              fontWeight: 600,
              color: colors.primary_dark,
              marginBottom: 4,
            }}
          >
            User
          </Typography>
          <Button
            variant="contained"
            size="small"
            onClick={handleSignOut}
            sx={{
              fontFamily: fonts.poppins,
              background: "#C91A1A",
              borderRadius: 2,
              padding: "8px 20px",
              gap: 0.5,
              fontSize: size.formLabel,
              textTransform: "none", // Prevents uppercase text
            }}
          >
            <LogoutIcon sx={{ fontSize: size.label }} />
            {t("signout")}
          </Button>
        </Box>

        <Box sx={{ marginBottom: 4 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "flex-end", // Align content to the end
              alignItems: "center",
            }}
          >
            {/* User Info Section */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 2,
                justifyContent: "flex-end",
              }}
            >
              {/* User Details */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                }}
              >
                <Typography
                  sx={{
                    fontSize: 20,
                    color: colors.primary_dark,
                    fontWeight: 600,
                    fontFamily: fonts.poppins,
                  }}
                >
                  {t("welcome")}, {userDetails.username}
                </Typography>
                <Typography sx={{ fontSize: 13, fontFamily: fonts.poppins }}>
                  {t("Email")}: {userDetails.email}
                </Typography>
              </Box>

              {/* Avatar Section */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                {/* Avatar Container (Relative for Edit Positioning) */}
                <Box sx={{ position: "relative", display: "inline-block" }}>
                  <Avatar
                    src={formData.photoURL}
                    sx={{ width: 70, height: 70 }}
                  >
                    {formData.username
                      ? formData.username.charAt(0).toUpperCase()
                      : "U"}
                  </Avatar>

                  {/* Edit Icon Positioned on Avatar */}
                  <Tooltip title="Edit">
                    <Edit
                      onClick={handleEditClick}
                      sx={{
                        position: "absolute",
                        bottom: 2, // Adjust to keep inside avatar
                        right: 2, // Adjust to keep inside avatar
                        background: "#fff",
                        borderRadius: "50%",
                        padding: "4px",
                        fontSize: 25, // Reduce size if needed
                        cursor: "pointer",
                        boxShadow: "0px 2px 5px rgba(0,0,0,0.2)",
                        color: colors.primary_dark,
                      }}
                    />
                  </Tooltip>
                </Box>

                {/* Role Text Below Avatar */}
                <Typography
                  sx={{
                    fontSize: size.text,
                    fontWeight: 600,
                    fontFamily: fonts.poppins,
                    marginLeft: 0.5,
                    color: colors.primary_dark,
                  }}
                >
                  {formData.role}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {formData && (
          <Box>
            {/* First Line */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 10,
                marginBottom: 3,
              }}
            >
              <Box sx={{ flex: 1 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("firstname")}
                </Typography>
                <TextField
                  fullWidth
                  variant="outlined"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  disabled={!isEditing}
                  sx={{
                    background: "white",
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2, // Ensures input field also has rounded corners
                    },
                  }}
                />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("lastname")}
                </Typography>
                <TextField
                  fullWidth
                  variant="outlined"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  disabled={!isEditing}
                  sx={{
                    background: "white",
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2, // Ensures input field also has rounded corners
                    },
                  }}
                />
              </Box>
            </Box>

            {/* Second Line */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 10,
                marginBottom: 3,
              }}
            >
              <Box sx={{ flex: 1 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("phone")}
                </Typography>
                <TextField
                  fullWidth
                  variant="outlined"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  disabled={!isEditing}
                  sx={{
                    background: "white",
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2, // Ensures input field also has rounded corners
                    },
                  }}
                />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("Email")}
                </Typography>
                <TextField
                  fullWidth
                  variant="outlined"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={!isEditing}
                  sx={{
                    background: "white",
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2, // Ensures input field also has rounded corners
                    },
                  }}
                />
              </Box>
            </Box>

            {/* Third Line */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 10,
                marginBottom: 3,
              }}
            >
              <Box sx={{ flex: 1 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("gender")}
                </Typography>
                <TextField
                  fullWidth
                  variant="outlined"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  disabled={!isEditing}
                  sx={{
                    background: "white",
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2, // Ensures input field also has rounded corners
                    },
                  }}
                />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("age")}
                </Typography>
                <TextField
                  fullWidth
                  variant="outlined"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  disabled={!isEditing}
                  sx={{
                    background: "white",
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2, // Ensures input field also has rounded corners
                    },
                  }}
                />
              </Box>
            </Box>

            {/* Fourth Line */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 10,
                marginBottom: 3,
              }}
            >
              <Box sx={{ flex: 1 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("role")}
                </Typography>
                <TextField
                  fullWidth
                  variant="outlined"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  disabled={!isEditing}
                  sx={{
                    background: "white",
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2, // Ensures input field also has rounded corners
                    },
                  }}
                />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("country")}
                </Typography>
                <TextField
                  fullWidth
                  variant="outlined"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  disabled={!isEditing}
                  sx={{
                    background: "white",
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2, // Ensures input field also has rounded corners
                    },
                  }}
                />
              </Box>
            </Box>

            {/* Fifth Line */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 10,
                marginBottom: 3,
              }}
            >
              <Box sx={{ flex: 1 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("state")}
                </Typography>
                <TextField
                  fullWidth
                  variant="outlined"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  disabled={!isEditing}
                  sx={{
                    background: "white",
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2, // Ensures input field also has rounded corners
                    },
                  }}
                />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("tahsil")}
                </Typography>
                <TextField
                  fullWidth
                  variant="outlined"
                  name="tahsil"
                  value={formData.tahsil}
                  onChange={handleChange}
                  disabled={!isEditing}
                  sx={{
                    background: "white",
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2, // Ensures input field also has rounded corners
                    },
                  }}
                />
              </Box>
            </Box>

            {/* Save Button */}
            {isEditing && (
              <>
                {" "}
                <Box sx={{ textAlign: "end", marginTop: 2 }}>
                  <Button
                    variant="contained"
                    onClick={() => {
                      setIsEditing((prev) => !prev);
                    }}
                    sx={{
                      fontFamily: fonts.poppins,
                      backgroundImage: colors.button,
                      borderRadius: 2,
                      padding: "8px 20px",
                      fontSize: size.formLabel,
                      textTransform: "none", // Prevents uppercase text
                    }}
                  >
                    Cancel
                  </Button>{" "}
                </Box>
                <Box sx={{ textAlign: "end", marginTop: 2 }}>
                  <Button
                    variant="contained"
                    onClick={handleSubmit}
                    sx={{
                      fontFamily: fonts.poppins,
                      backgroundImage: colors.button,
                      borderRadius: 2,
                      padding: "8px 20px",
                      fontSize: size.formLabel,
                      textTransform: "none", // Prevents uppercase text
                    }}
                  >
                    Save Changes
                  </Button>
                </Box>
              </>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default Profile;
