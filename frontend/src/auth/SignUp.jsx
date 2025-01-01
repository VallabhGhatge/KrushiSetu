import React, { useRef, useState } from "react";
import {
  Avatar,
  Button,
  Grid2,
  Paper,
  TextField,
  Typography,
  IconButton,
} from "@mui/material";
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
  width: 350,
};
const avatarStyle = {
  backgroundColor: "#4CAF50",
  marginBottom: "20px",
};
const buttonStyle = {
  marginTop: "20px",
  borderRadius: "30px",
  fontSize: "16px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  cursor: "pointer",
  marginLeft: "auto",
  marginRight: "auto",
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
  const recaptchaRef = useRef(null);
  const navigate = useNavigate();

  const requestOTP = () => {
    if (!phone) {
      alert("Please enter a valid phone number.");
      return;
    }

    if (recaptchaRef.current) {
      recaptchaRef.current.innerHTML = '<div id="recaptcha"></div>';
    }
    const verifier = new firebase.auth.RecaptchaVerifier("recaptcha", {
      size: "invisible",
    });

    firebase
      .auth()
      .signInWithPhoneNumber(phone, verifier)
      .then((confirmationResult) => {
        setVerificationId(confirmationResult.verificationId);
        alert("OTP sent to your phone number.");
        setShowOtpField(true);
      })
      .catch((error) => {
        console.error("Error requesting OTP:", error.message);
        alert("Failed to send OTP. Please try again.");
      });
  };

  const verifyOTP = () => {
    if (!otp || !verificationId) {
      alert("Please enter the OTP.");
      return;
    }

    const credential = firebase.auth.PhoneAuthProvider.credential(
      verificationId,
      otp
    );
    firebase
      .auth()
      .signInWithCredential(credential)
      .then(async (userCredential) => {
        const user = userCredential.user;
        console.log("User logged in successfully!", user);

        const response = await fetch(
          `http://localhost:5000/api/check-user/${user.phoneNumber}`
        );
        const data = await response.json();

        if (data.exists) {
          navigate("/home");
        } else {
          navigate("/userform");
        }
      })
      .catch((error) => {
        console.error("Error verifying OTP:", error.message);
        alert("Invalid OTP. Please try again.");
      });
  };

  const signInWithGoogle = async () => {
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
    }
  };

  const { t } = useTranslation();

  return (
    <div style={{ position: "relative" }}>
      <IconButton
        style={languageIconStyle}
        onClick={() => navigate("/")}
        title={t("changeLanguage")}
      >
        <Language fontSize="large" />
      </IconButton>
      <Grid2 container justifyContent="center">
        <Paper elevation={6} style={paperStyle}>
          <Grid2 align="center">
            <Avatar style={avatarStyle}>
              <LockOutlinedIcon />
            </Avatar>
            <Typography variant="h5" fontWeight="bold">
              {t("signup")}
            </Typography>
          </Grid2>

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
          >
            {t("otp")}
            <SendIcon style={{ marginLeft: "5px" }} />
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
          >
            <Google style={{ marginRight: "5px" }} />
            {t("google")}
          </Button>
        </Paper>
      </Grid2>
    </div>
  );
};

export default SignUp;
