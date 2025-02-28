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

  const handleEditClick = () => {
    setShowEditModal(true);
    setUserDataForEdit(userData);
  };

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
    <Box sx={{background:colors.background3}}>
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
          onClick={handleSignOut}
          sx={{
            fontFamily: fonts.poppins,
            backgroundImage: colors.button,
            borderRadius: 20,
            padding: "8px 20px",
            gap: 1,
          }}
        >
          <LogoutIcon sx={{ fontSize: 20 }} />
          {t("sign_out")}
        </Button>
      </Box>

      <Paper
        elevation={3}
        sx={{ padding: 3, borderRadius: 3, marginBottom: 4 }}
      >
        <Box>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.subtitle,
              fontWeight: 600,
            }}
          >
            My Profile
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Tooltip title="Edit">
              <Edit
              onClick={handleEditClick}
              sx={{ color: colors.primary_dark }}
            />
            </Tooltip>
            
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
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
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Avatar
                src={userDetails.photoURL}
                sx={{
                  width: 60,
                  height: 60,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {userDetails.username.charAt(0).toUpperCase()}
              </Avatar>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  color: colors.primary_dark,
                }}
              >
                {userData.role}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Paper>

      {userData && (
        <>
          <Paper elevation={3} sx={{ padding: 3, borderRadius: 3 }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 3,
              }}
            >
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.subtitle,
                  fontWeight: 600,
                }}
              >
                Personal information
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 2,
                marginBottom: 3,
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("firstname")}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    color: colors.text,
                  }}
                >
                  {userData.firstName}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("lastname")}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    color: colors.text,
                  }}
                >
                  {userData.lastName}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column", flex: 2 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("phone")}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    color: colors.text,
                  }}
                >
                  {userData.phoneNumber}
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                marginBottom: 3,
                flex: 1,
                gap: 2,
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("gender")}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    color: colors.text,
                  }}
                >
                  {userData.gender}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("role")}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    color: colors.text,
                  }}
                >
                  {userData.role}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column", flex: 2 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("age")}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    color: colors.text,
                  }}
                >
                  {userData.age}
                </Typography>
              </Box>
            </Box>

            <Box>
              <Box sx={{ display: "flex", flexDirection: "column", flex: 2 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("Email")}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    color: colors.text,
                  }}
                >
                  {userData.email}
                </Typography>
              </Box>
            </Box>
          </Paper>

          <Paper
            elevation={3}
            sx={{ padding: 3, borderRadius: 3, marginTop: 4 }}
          >
            <Box
              sx={{
                marginBottom: 3,
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.subtitle,
                  fontWeight: 600,
                }}
              >
                Address
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 2,
                marginBottom: 3,
                flex: 1,
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("country")}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    color: colors.text,
                  }}
                >
                  {userData.country}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("state")}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    color: colors.text,
                  }}
                >
                  {userData.state}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column", flex: 2 }}>
                <Typography
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
                >
                  {t("tahsil")}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    color: colors.text,
                  }}
                >
                  {userData.tahsil}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </>
      )}

      {/* Edit Modal */}
      <Modal
        open={showEditModal}
        onClose={closeModal}
        // closeAfterTransition
        // slots={{ backdrop: Backdrop }}
        // slotProps={{
        //   backdrop: {
        //     timeout: 500,
        //   },
        // }}
      >
        <Fade in={showEditModal}>
          <Box sx={{ width: 400, margin: "auto", padding: 3 }}>
            <EditProfile
              userData={userDataForEdit} // Pass the data to the edit component
              closeModal={closeModal}
            />
          </Box>
        </Fade>
      </Modal>
    </Box>
    </Box>
    
  );
};

export default Profile;
