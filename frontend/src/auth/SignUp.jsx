import React, { useRef, useState } from "react";
import {
  Avatar,
  Button,
  Grid,
  Paper,
  TextField,
  Typography,
  IconButton,
  Box,
  Divider,
  FormControl,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  Radio,
} from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
import firebase from "./firebase-config/firebase";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { auth, googleProvider } from "./firebase-config/firebase";
import { useNavigate } from "react-router-dom";
import "react-phone-input-2/lib/style.css";
import SendIcon from "@mui/icons-material/Send";
import {
  Check,
  CheckCircleOutline,
  Flare,
  Google,
  Language,
  Toys,
} from "@mui/icons-material";
import { signInWithPopup } from "@firebase/auth";
import { useTranslation } from "react-i18next";
import { colors, fonts, size } from "../ColorFont/color";
import { url } from "../ConstUrl/Url";

const SignUp = () => {
  const [role, setRole] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [verificationId, setVerificationId] = useState("");
  const [showOtpField, setShowOtpField] = useState(false);
  const [loadingOTP, setLoadingOTP] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const recaptchaRef = useRef(null);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleRoleChange = (role) => {
    setSelectedRole(role);
  };

  // const handleRoleChange = (event) => {
  //   setRole(event.target.value);
  // };

  const requestOTP = async () => {
    if (!phone) {
      alert("Please enter a valid phone number.");
      return;
    }

    setLoadingOTP(true);
    if (recaptchaRef.current) {
      recaptchaRef.current.innerHTML = '<div id="recaptcha"></div>';
    }

    const verifier = new firebase.auth.RecaptchaVerifier("recaptcha", {
      size: "invisible",
    });

    try {
      const confirmationResult = await firebase
        .auth()
        .signInWithPhoneNumber(phone, verifier);
      setVerificationId(confirmationResult.verificationId);
      alert("OTP sent to your phone number.");
      setShowOtpField(true);
    } catch (error) {
      console.error("Error requesting OTP:", error.message);
      alert("Failed to send OTP. Please try again.");
    } finally {
      setLoadingOTP(false);
    }
  };

  const verifyOTP = async () => {
    if (!otp || !verificationId) {
      alert("Please enter the OTP.");
      return;
    }

    const credential = firebase.auth.PhoneAuthProvider.credential(
      verificationId,
      otp
    );

    try {
      const userCredential = await firebase
        .auth()
        .signInWithCredential(credential);
      const user = userCredential.user;
      console.log("User logged in successfully!", user.phoneNumber);

      const response = await fetch(
        ` ${url}/api/check-user-by-phone/${user.phoneNumber}`
      );
      const data = await response.json();

      if (data.exists) {
        navigate("/home");
      } else {
        navigate(`/userform?role=${role}`);
      }
    } catch (error) {
      console.error("Error verifying OTP:", error.message);
      alert("Invalid OTP. Please try again.");
    }
  };

  const signInWithGoogle = async () => {
    setLoadingGoogle(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      console.log("Google login success:", user);

      const response = await fetch(` ${url}/api/check-user/${user.email}`);
      const data = await response.json();

      if (data.exists) {
        navigate("/home");
      } else {
        navigate(`/userform?role=${role}`);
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
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        // height: "100vh",
        marginBottom: 5,
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: 20,
        }}
      >
        {/* //left content */}
        {/* <Box>
          <Box sx={{ marginLeft: 3, marginBottom: 1 }}>
            <img src="fruit.png" alt="" style={{ width: 70, height: 70 }} />
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontSize: size.subtitle,
                fontWeight: 600,
              }}
            >
              SignUp
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1,
              padding: 2,
            }}
          >
            <Typography
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "flex-start",
                fontFamily: fonts.poppins,
                fontSize: size.formLabel,
                color: "gray",
              }}
            >
              <Check />
              Zero Brokerage
            </Typography>
            <Typography
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "flex-start",
                fontFamily: fonts.poppins,
                fontSize: size.formLabel,
                color: "gray",
              }}
            >
              <Check />
              Hundreds of New Listing Daily
            </Typography>
            <Typography
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "flex-start",
                fontFamily: fonts.poppins,
                fontSize: size.formLabel,
                color: "gray",
              }}
            >
              <Check />
              10Lakh+ Brokerage saved monthly
            </Typography>
          </Box>
        </Box> */}
        {/* right content */}
        <Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: 2,
            }}
          >
            <FormControl component="fieldset" margin="normal" fullWidth>
              <Box>
                <Typography
                  sx={{
                    fontFamily: "Poppins", // Adjust your font if needed
                    fontSize: "24px", // Adjust your size if needed
                    fontWeight: 600,
                    color: "#333", // Adjust color as needed
                    marginBottom: 3,
                  }}
                >
                  Welcome to KrushiSetu
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontSize: "18px", // Adjust size if needed
                    marginBottom: 1,
                  }}
                >
                  Are you a Farmer/Supplier?
                </Typography>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 2,
                  marginBottom: 4,
                }}
              >
                <Paper
                  elevation={3}
                  sx={{
                    padding: 2,
                    borderRadius: 5,
                    cursor: "pointer",
                    backgroundColor:
                      selectedRole === "Seller" ? "#49A74C" : "white",
                    border:
                      selectedRole === "Seller"
                        ? "2px solid #49A74C"
                        : "2px solid gray",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor:
                        selectedRole === "Seller" ? "#49A74C" : "#f0f0f0",
                      borderColor: "#49A74C",
                    },
                  }}
                  onClick={() => handleRoleChange("Seller")}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <img src="farmer1.png" alt="" style={{ width: 50 }} />
                  </Box>
                  <Box
                    sx={{
                      textAlign: "center",
                      color: selectedRole === "Seller" ? "white" : "gray",
                    }}
                  >
                    Farmer
                  </Box>
                </Paper>

                <Paper
                  elevation={3}
                  sx={{
                    padding: 2,
                    borderRadius: 5,
                    cursor: "pointer",
                    backgroundColor:
                      selectedRole === "Buyer" ? "#49A74C" : "white",
                    border:
                      selectedRole === "Buyer"
                        ? "2px solid #49A74C"
                        : "2px solid gray",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor:
                        selectedRole === "Buyer" ? "#49A74C" : "#f0f0f0",
                      borderColor: "#49A74C",
                    },
                  }}
                  onClick={() => handleRoleChange("Buyer")}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <img src="supplier.png" alt="" style={{ width: 50 }} />
                  </Box>
                  <Box
                    sx={{
                      textAlign: "center",
                      color: selectedRole === "Buyer" ? "white" : "gray",
                    }}
                  >
                    Supplier
                  </Box>
                </Paper>
              </Box>

              {/* Conditionally render Google button only if a role is selected */}
              {selectedRole && (
                <Box>
                  <Button
                    variant="contained"
                    onClick={signInWithGoogle}
                    disabled={loadingGoogle}
                    sx={{
                      width: "100%",
                      gap: 1,
                      fontFamily: "Poppins",
                      borderRadius: 5,
                      backgroundImage:
                        "linear-gradient(45deg, #49A74C, #33A44C)",
                    }}
                  >
                    {loadingGoogle ? (
                      <CircularProgress size={24} style={{ color: "white" }} />
                    ) : (
                      <>
                        <Google />
                        {t("google")}
                      </>
                    )}
                  </Button>
                </Box>
              )}
            </FormControl>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default SignUp;

{
  /* <RadioGroup
  row
  name="role"
  value={role}
  onChange={handleRoleChange}
  sx={{ gap: 2, marginBottom: 4 }}
>
  <Paper elevation={3} sx={{ padding: 2, borderRadius: 5 }}>
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <img src="farmer1.png" alt="" style={{ width: 50 }} />
    </Box>
    <FormControlLabel
      value="Seller"
      control={<Radio />}
      label="Farmer"
      sx={{ color: "gray" }}
    />
  </Paper>

  <Paper elevation={3} sx={{ padding: 2, borderRadius: 5 }}>
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <img src="supplier.png" alt="" style={{ width: 50 }} />
    </Box>
    <FormControlLabel
      value="Buyer"
      control={<Radio />}
      label="Supplier"
      sx={{ color: "gray" }}
    />
  </Paper>
</RadioGroup>; */
}
