import React, { useState } from "react";
import {
  Button,
  Box,
  Typography,
  CircularProgress,
  Paper,
} from "@mui/material";
import { ArrowBack, Google, PersonAdd } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { signInWithPopup } from "@firebase/auth";
import { auth, googleProvider } from "./firebase-config/firebase";
import { url } from "../ConstUrl/Url";
import { colors, fonts, size } from "../ColorFont/color";

const SignUp = (onClose) => {
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");
  const [showRoleSelection, setShowRoleSelection] = useState(false);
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

  const handleBack = () => {
    setShowRoleSelection(false); // Show the first page with options again
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
        padding: 2,
      }}
    >
      {/* <Typography
        sx={{
          fontFamily: "Poppins, sans-serif",
          fontSize: "24px",
          fontWeight: 600,
          color: "#333",
          marginBottom: 0, // Remove space between the texts
        }}
      >
        Welcome to KrushiSetu
      </Typography> */}

      {!showRoleSelection ? (
        <>
          <Button
            variant="contained"
            sx={{
              width: "50%",
              borderRadius: 2,
              padding: "8px 20px",
              backgroundImage: colors.button,
              boxShadow: 2,
              transition: "all 0.3s ease",
              "&:hover": { backgroundColor: "#33A44C" },
              fontSize: size.formLabel,
              fontFamily: fonts.poppins,
              textTransform: "none",
              display: "flex", // Ensures flex layout
              alignItems: "center", // Centers content vertically
              justifyContent: "center", // Centers content horizontally
              gap: 1, // Adds space between icon and text
            }}
            onClick={() => setShowRoleSelection(true)}
          >
            <PersonAdd sx={{ fontSize: size.label }} />
              New User
          </Button>

          <Button
            variant="contained"
            sx={{
              width: "50%",
              display: "flex", // Ensures proper alignment
              alignItems: "center", // Centers icon and text vertically
              justifyContent: "center", // Centers content horizontally
              gap: 1, // Ensures spacing between icon and text
              borderRadius: 2,
              padding: "8px 20px ",
              backgroundImage: colors.button,
              boxShadow: 2,
              transition: "all 0.3s ease",
              "&:hover": { backgroundColor: "#33A44C" },
              fontSize: size.formLabel,
              fontFamily: fonts.poppins,
              textTransform: "none",
            }}
            onClick={signInWithGoogle}
            disabled={loadingGoogle}
          >
            {loadingGoogle ? (
              <CircularProgress size={24} style={{ color: "white" }} />
            ) : (
              <>
                <Google sx={{ fontSize: size.label }} />
                  Continue with Google
              </>
            )}
          </Button>
        </>
      ) : (
        <>
          <Typography
            sx={{
              fontFamily: fonts.poppins,
              fontSize: size.label,
              fontWeight: 500,
              color: "#555",
            }}
          >
            Are you Farmer/Supplier ?
          </Typography>
          <Box sx={{ display: "flex", gap: 2, marginBottom: 3 }}>
            <Paper
              elevation={3}
              sx={{
                padding: 2,
                borderRadius: 5,
                cursor: "pointer",
                fontFamily: fonts.poppins,
                fontWeight: 600,
                backgroundColor:
                  selectedRole === "Seller" ? "#49A74C" : "white",
                border:
                  selectedRole === "Seller"
                    ? "2px solid #49A74C"
                    : "2px solid gray",
                transition: "all 0.3s ease",
                "&:hover": { backgroundColor: "#f0f0f0" },
              }}
              onClick={() => setSelectedRole("Seller")}
            >
              <img src="farmer1.png" alt="" style={{ width: 50, height: 50 }} />
              Farmer
            </Paper>

            <Paper
              elevation={3}
              sx={{
                padding: 2,
                borderRadius: 5,
                cursor: "pointer",
                fontFamily: fonts.poppins,
                fontWeight: 600,
                backgroundColor: selectedRole === "Buyer" ? "#49A74C" : "white",
                border:
                  selectedRole === "Buyer"
                    ? "2px solid #49A74C"
                    : "2px solid gray",
                transition: "all 0.3s ease",
                "&:hover": { backgroundColor: "#f0f0f0" },
              }}
              onClick={() => setSelectedRole("Buyer")}
            >
              <img
                src="supplier.png"
                alt=""
                style={{ width: 50, height: 50 }}
              />
              Supplier
            </Paper>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 3,
            }}
          >
            {/* <Button
              variant="contained"
              sx={{
                borderRadius: 5,
                padding: 1.5,
                backgroundColor: "#d32f2f",
                boxShadow: 2,
                transition: "all 0.3s ease",
                "&:hover": { backgroundColor: "#c62828" },
              }}
              onClick={handleBack} // Go back to the first page
            >
              Back
            </Button> */}

            <ArrowBack onClick={handleBack} />

            <Button
              variant="contained"
              sx={{
                width: "100%",
                gap: 1,
                borderRadius: 2,
                padding: '8px 40px',
                backgroundImage: colors.button,
                boxShadow: 2,
                transition: "all 0.3s ease",
                "&:hover": { backgroundColor: "#33A44C" },
                fontSize: size.formLabel,
                fontFamily: fonts.poppins,
                textTransform: "none",
              }}
              onClick={signInWithGoogle}
              disabled={!selectedRole || loadingGoogle}
            >
              {loadingGoogle ? (
                <CircularProgress size={24} style={{ color: "white" }} />
              ) : (
                <>
                  <Google sx={{fontSize:size.label}}/> Continue with Google
                </>
              )}
            </Button>
          </Box>
        </>
      )}
    </Box>
  );
};

export default SignUp;
