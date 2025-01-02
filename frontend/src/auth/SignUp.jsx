import React, { useRef, useState } from "react";
import {
  Avatar,
  Button,
  Grid,
  Paper,
  TextField,
  Typography,
  IconButton,
} from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
import firebase from "./firebase-config/firebase";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { auth, googleProvider } from "./firebase-config/firebase";
import { useNavigate } from "react-router-dom";
import "react-phone-input-2/lib/style.css";
import SendIcon from "@mui/icons-material/Send";
import { CheckCircleOutline, Google, Language } from "@mui/icons-material";
import { signInWithPopup } from "@firebase/auth";
import { useTranslation } from "react-i18next";

const paperStyle = {
  padding: "30px",
  margin: "50px auto",
  borderRadius: "15px",
  backgroundColor: "#ffffff",
  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
  width: "100%",
  maxWidth: "400px",
};
const avatarStyle = {
  backgroundColor: "#4CAF50",
  marginBottom: "20px",
};
const buttonStyle = {
  marginTop: "20px",
  borderRadius: "30px",
  fontSize: "16px",
  width: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  cursor: "pointer",
};
const languageIconStyle = {
  position: "absolute",
  top: "10px",
  right: "10px",
  color: "#4CAF50",
};

const SignUp = () => {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [verificationId, setVerificationId] = useState("");
  const [showOtpField, setShowOtpField] = useState(false);
  const [loadingOTP, setLoadingOTP] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const recaptchaRef = useRef(null);
  const navigate = useNavigate();
  const { t } = useTranslation();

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
        `http://localhost:5000/api/check-user-by-phone/${user.phoneNumber}`
      );
      const data = await response.json();

      if (data.exists) {
        navigate("/home");
      } else {
        navigate("/userform");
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

      const response = await fetch(
        `http://localhost:5000/api/check-user/${user.email}`
      );
      const data = await response.json();

      if (data.exists) {
        navigate("/home");
      } else {
        navigate("/userform");
      }
    } catch (error) {
      console.error("Google login error:", error.message);
      alert("Error logging in with Google. Please try again.");
    } finally {
      setLoadingGoogle(false);
    }
  };

  return (
    <div style={{ position: "relative" }}>
      <IconButton
        style={languageIconStyle}
        onClick={() => navigate("/")}
        title={t("changeLanguage")}
      >
        <Language fontSize="large" />
      </IconButton>
      <Grid container justifyContent="center">
        <Paper elevation={6} style={paperStyle}>
          <Grid align="center">
            <Avatar style={avatarStyle}>
              <LockOutlinedIcon />
            </Avatar>
            <Typography variant="h5" fontWeight="bold">
              {t("signup")}
            </Typography>
          </Grid>

          <TextField
            label={t("phone")}
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={{ marginTop: "20px" }}
            fullWidth
            placeholder="+919988776655"
          />

          <div ref={recaptchaRef} style={{ marginTop: "10px" }}></div>
          <Button
            variant="contained"
            color="primary"
            style={buttonStyle}
            onClick={requestOTP}
            disabled={loadingOTP}
          >
            {loadingOTP ? (
              <CircularProgress size={24} style={{ color: "white" }} />
            ) : (
              <>
                {t("otp")}
                <SendIcon style={{ marginLeft: "5px" }} />
              </>
            )}
          </Button>

          {showOtpField && (
            <>
              <TextField
                label={t("enterotp")}
                type="number"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                style={{ marginTop: "20px" }}
                fullWidth
              />
              <Button
                variant="contained"
                color="success"
                style={buttonStyle}
                onClick={verifyOTP}
              >
                {t("verify")}
                <CheckCircleOutline style={{ marginLeft: "5px" }} />
              </Button>
            </>
          )}

          <Typography align="center" style={{ marginTop: "20px" }}>
            {t("or")}
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            style={buttonStyle}
            onClick={signInWithGoogle}
            disabled={loadingGoogle}
          >
            {loadingGoogle ? (
              <CircularProgress size={24} style={{ color: "white" }} />
            ) : (
              <>
                <Google style={{ marginRight: "5px" }} />
                {t("google")}
              </>
            )}
          </Button>
        </Paper>
      </Grid>
    </div>
  );
};

export default SignUp;
