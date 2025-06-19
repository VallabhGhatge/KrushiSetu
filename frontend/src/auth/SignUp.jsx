import React, { useState } from "react";
import {
  Button,
  Box,
  Typography,
  CircularProgress,
  Paper,
  TextField,
} from "@mui/material";
import { Google } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { signInWithPopup } from "@firebase/auth";
import { auth, googleProvider } from "./firebase-config/firebase";
import { url } from "../ConstUrl/Url";
import { colors, fonts, size } from "../ColorFont/color";
import { useTranslation } from "react-i18next";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "@firebase/auth";

const SignUp = () => {
  const { t } = useTranslation();

  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");
  const [showRoleSelection, setShowRoleSelection] = useState(false);
  const [showGoogleLogin, setShowGoogleLogin] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false); // State to toggle between Login and Sign Up
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState(""); // For Sign Up

  const handleLogIn = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;
      navigate("/home", {
        state: { username: user.displayName || email },
      });
    } catch (error) {
      alert(`Login failed: ${error.message}`);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;
      navigate("/home", {
        state: { username: user.displayName || email },
      });
      alert("Sign up successful!");
    } catch (error) {
      alert(`Sign up failed: ${error.message}`);
    }
  };

  const signInWithGoogle = async () => {
    setLoadingGoogle(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const response = await fetch(`${url}/api/check-user/${user.email}`);
      const data = await response.json();

      if (data.exists) {
        navigate("/home");
      } else {
        navigate(`/userform?role=${selectedRole}`);
      }
    } catch (error) {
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
      {/* <div>or</div>
      <div>
        <Typography
          sx={{
            fontFamily: fonts.poppins,
            fontWeight: 600,
            fontSize: size.label,
            textAlign: "center",
            mt: 3,
            mb: 1,
          }}
        >
          {isSignUp ? "signUpWithEmail" : "log In With Email"}
        </Typography>
        <TextField
          label="Email"
          type="email"
          variant="outlined"
          placeholder="enterYourEmail"
          fullWidth
          required
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="Password"
          type="password"
          variant="outlined"
          placeholder="enterYourPassword"
          fullWidth
          required
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {isSignUp && (
          <TextField
            label="confirmYourPassword"
            type="password"
            variant="outlined"
            placeholder="confirmYourPassword"
            fullWidth
            required
            margin="normal"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        )}
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          onClick={isSignUp ? handleSignUp : handleLogIn}
          sx={{ mt: 2, backgroundImage: colors.button }}
        >
          {isSignUp ? "signUp" : "logIn"}
        </Button>
        <Button onClick={() => setIsSignUp(!isSignUp)} sx={{ mt: 1 }}>
          {isSignUp ? "already Account" : "create account"}
        </Button>
      </div> */}
    </Box>
  );
};

export default SignUp;
