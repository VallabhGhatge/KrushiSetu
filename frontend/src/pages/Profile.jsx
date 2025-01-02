import React, { useEffect, useState } from "react";
import {
  Avatar,
  Typography,
  Button,
  Paper,
  Box,
  Skeleton,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../auth/firebase-config/firebase";
import { useTranslation } from "react-i18next";

const Profile = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [userDetails, setUserDetails] = useState(null);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      const identifier = user.email || user.phoneNumber;

      setUserDetails({
        username: user.displayName || "User",
        email: user.email || "N/A",
        phoneNumber: user.phoneNumber || "N/A",
        photoURL: user.photoURL,
      });

      fetch(
        `http://localhost:5000/api/user-data/${encodeURIComponent(identifier)}`
      )
        .then((response) => {
          if (response.ok) {
            return response.json();
          } else {
            throw new Error("Failed to fetch user data.");
          }
        })
        .then((data) => setUserData(data))
        .catch((error) => console.error("Error:", error));
    }
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate("/home");
    } catch (error) {
      console.error("Error signing out:", error.message);
    }
  };

  if (!userDetails) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "20px",
        }}
      >
        <Paper
          elevation={3}
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "20px",
            borderRadius: "12px",
            maxWidth: "450px",
            width: "100%",
          }}
        >
          <Skeleton variant="circular" width={90} height={90} sx={{ mb: 2 }} />
          <Skeleton variant="text" width="60%" height={40} />
          <Skeleton variant="text" width="80%" height={30} sx={{ mt: 2 }} />
          <Skeleton
            variant="rectangular"
            width="100%"
            height={60}
            sx={{ mt: 2 }}
          />
        </Paper>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "20px",
          borderRadius: "12px",
          maxWidth: "450px",
        }}
      >
        <Avatar
          src={userDetails.photoURL}
          sx={{ width: 90, height: 90, mb: 2 }}
        >
          {userDetails.username.charAt(0).toUpperCase()}
        </Avatar>
        <Typography variant="h5" gutterBottom>
          {t("welcome")}, {userDetails.username}!
        </Typography>

        {userData && (
          <>
            <Typography variant="body1" color="textSecondary" gutterBottom>
              {t("email")}: {userData.email}
            </Typography>
            <Typography variant="body1" color="textSecondary" gutterBottom>
              {t("firstname")}: {userData.firstName}
            </Typography>
            <Typography variant="body1" color="textSecondary" gutterBottom>
              {t("lastname")}: {userData.lastName}
            </Typography>
            <Typography variant="body1" color="textSecondary" gutterBottom>
              {t("gender")}: {userData.gender}
            </Typography>
            <Typography variant="body1" color="textSecondary" gutterBottom>
              {t("age")}: {userData.age}
            </Typography>
            <Typography variant="body1" color="textSecondary" gutterBottom>
              {t("country")}: {userData.country}
            </Typography>
            <Typography variant="body1" color="textSecondary" gutterBottom>
              {t("state")}: {userData.state}
            </Typography>
            <Typography variant="body1" color="textSecondary" gutterBottom>
              {t("tahsil")}: {userData.tahsil}
            </Typography>
            <Typography variant="body1" color="textSecondary" gutterBottom>
              {t("phone")}: + {userData.phoneNumber}
            </Typography>
          </>
        )}

        <Button
          variant="contained"
          color="error"
          sx={{ mt: 2 }}
          onClick={handleSignOut}
        >
          {t("signout")}
        </Button>
      </Paper>
    </Box>
  );
};

export default Profile;
