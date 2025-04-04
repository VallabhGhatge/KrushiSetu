import React, { useState } from "react";
import {
  Button,
  Box,
  Typography,
  CircularProgress,
  Paper,
} from "@mui/material";
import { ArrowBack, Google } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { signInWithPopup } from "@firebase/auth";
import { auth, googleProvider } from "./firebase-config/firebase";
import { url } from "../ConstUrl/Url";
import { colors, fonts, size } from "../ColorFont/color";
import { useTranslation } from "react-i18next";

const SignUp = () => {
    const { t } = useTranslation();
  
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");
  const [showRoleSelection, setShowRoleSelection] = useState(false);
  const [showGoogleLogin, setShowGoogleLogin] = useState(false);
  const navigate = useNavigate();

  const signInWithGoogle = async () => {
    setLoadingGoogle(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      console.log("Google login success:", user);

      const response = await fetch(`${url}/api/check-user/${user.email}`);
      const data = await response.json();

      if (data.exists) {
        navigate("/home");
      } else {
        navigate(`/userform?role=${selectedRole}`);
      }
    } catch (error) {
      console.error("Google login error:", error.message);
      alert("Error logging in with Google. Please try again.");
    } finally {
      setLoadingGoogle(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        padding: 2,
      }}
    >
      {!showRoleSelection && !showGoogleLogin ? (
        <>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontWeight: 600,
              fontSize: size.title,
              textAlign: "center",
            }}
          >
            {t("loginOptions")}
          </Typography>
          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              variant="contained"
              sx={{
                backgroundImage: colors.button,
                color: "white",
                borderRadius: 2,
                padding: "8px 30px",
                textTransform: "none",
              }}
              onClick={() => setShowRoleSelection(true)}
            >
              {t("yes")}
            </Button>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#c21717",
                color: "white",
                borderRadius: 2,
                padding: "8px 30px",
                textTransform: "none",
              }}
              onClick={() => setShowGoogleLogin(true)}
            >
              {t("no")}
            </Button>
          </Box>
        </>
      ) : showRoleSelection ? (
        <>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.label,
              fontWeight: 600,
              color: "#555",
              textAlign: "center",
            }}
          >
            {t("selectRole")}
          </Typography>
          <Box sx={{ display: "flex", gap: 2 }}>
            <Paper
              elevation={3}
              sx={{
                padding: "10px 30px ",
                borderRadius: 3,
                cursor: "pointer",
                fontFamily: fonts.poppins,
                fontWeight: 600,
                border:
                  selectedRole === "Seller"
                    ? "2px solid #49A74C"
                    : "2px solid gray",
                transition: "all 0.3s ease",
                "&:hover": { backgroundColor: "#f0f0f0" },
              }}
              onClick={() => setSelectedRole("Seller")}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <img
                  src="farmer.png"
                  alt=""
                  style={{ width: 60, height: 60 }}
                />
                {t("farmer")}
              </Box>
            </Paper>
            <Paper
              elevation={3}
              sx={{
                padding: "10px 30px ",
                borderRadius: 3,
                cursor: "pointer",
                fontFamily: fonts.poppins,
                fontWeight: 600,
                border:
                  selectedRole === "Buyer"
                    ? "2px solid #49A74C"
                    : "2px solid gray",
                transition: "all 0.3s ease",
                "&:hover": { backgroundColor: "#f0f0f0" },
              }}
              onClick={() => setSelectedRole("Buyer")}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <img
                  src="supplier.png"
                  alt=""
                  style={{ width: 60, height: 60 }}
                />
                {t("supplier")}
              </Box>
            </Paper>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {/* <Button
              startIcon={<ArrowBack />}
              onClick={() => setShowRoleSelection(false)}
            /> */}
            <Button
              variant="contained"
              sx={{
                backgroundImage: colors.button,
                color: "white",
                borderRadius: 2,
                textTransform: "none",
                padding: "8px 20px",
                display: "flex", // Use Flexbox
                alignItems: "center", // Vertically center items
                justifyContent: "center", // Horizontally center items
                gap: 1, // Add spacing between icon and text
              }}
              onClick={signInWithGoogle}
              disabled={loadingGoogle || !selectedRole}
            >
              <Google sx={{ fontSize: 20 }} />
              <Typography
                sx={{ textAlign: "center", fontFamily: fonts.poppins }}
              >
                {loadingGoogle ? (
                  <CircularProgress size={24} style={{ color: "white" }} />
                ) : (
                  t("google")
                )}
              </Typography>
            </Button>
          </Box>
        </>
      ) : (
        <>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontWeight: 600,
              fontSize: size.title,
              textAlign: "center",
            }}
          >
            {t("continueGoogle")}
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* <Button
              startIcon={<ArrowBack />}
              onClick={() => setShowGoogleLogin(false)}
            /> */}
            <Button
              variant="contained"
              sx={{
                backgroundImage: colors.button,
                color: "white",
                borderRadius: 2,
                textTransform: "none",
                padding: "8px 20px",
                display: "flex", // Use Flexbox
                alignItems: "center", // Vertically center items
                justifyContent: "center", // Horizontally center items
                gap: 1, // Add spacing between icon and text
              }}
              onClick={signInWithGoogle}
              disabled={loadingGoogle}
            >
              <Google sx={{ fontSize: 20 }} />
              <Typography
                sx={{ textAlign: "center", fontFamily: fonts.poppins }}
              >
                {loadingGoogle ? (
                  <CircularProgress size={24} style={{ color: "white" }} />
                ) : (
                  t("google")
                )}
              </Typography>
            </Button>
          </Box>
        </>
      )}
    </Box>
  );
};

export default SignUp;
