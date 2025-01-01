import {
  Avatar,
  Typography,
  Button,
  Paper,
  Grid2,
  TextField,
  Box,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "./firebase-config/firebase";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  CitySelect,
  CountrySelect,
  StateSelect,
} from "react-country-state-city";
// import "react-country-state-city/dist/react-country-state-city.css";

const profileStyles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px",
    maxWidth: "450px",
    margin: "50px auto",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  avatar: {
    backgroundColor: "#4CAF50",
    width: 90,
    height: 90,
    fontSize: "32px",
    marginBottom: "15px",
  },
  form: {
    marginTop: "20px",
  },
  button: {
    marginTop: "20px",
    padding: "10px",
    fontSize: "16px",
    borderRadius: "8px",
  },
};

const Profile = () => {
  const { t } = useTranslation();

  const navigate = useNavigate();
  const [region, setRegion] = useState("");
  const [countryid, setCountryid] = useState(101);
  const [stateid, setstateid] = useState(0);

  const [userDetails, setUserDetails] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    age: "",

    country: "",
    state: "",
    tahsil: "",

    role: "",
    email: userDetails?.email || "",
    phoneNumber: userDetails?.phoneNumber || "",
  });

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      const isPhoneLogin = user.providerData.some(
        (provider) => provider.providerId === "phone"
      );

      setUserDetails({
        username: user.displayName || "User",
        email: isPhoneLogin ? null : user.email,
        phoneNumber: isPhoneLogin ? user.phoneNumber : null,
        photoURL: user.photoURL,
      });

      setFormData((prevData) => ({
        ...prevData,
        email: isPhoneLogin ? "" : user.email,
        phoneNumber: isPhoneLogin ? "" : user.phoneNumber,
      }));
    }
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate("/signup");
    } catch (error) {
      console.error("Error signing out:", error.message);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/user-data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        alert(data.message);
        setFormData({
          firstName: "",
          lastName: "",
          gender: "",
          country: "",
          state: "",
          tahsil: "",
          age: "",
          role: "",
          email: userDetails?.email || "",
          phoneNumber: userDetails?.phoneNumber || "",
        });
        navigate("/home");
      } else {
        throw new Error("Failed to submit form");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("There was an error submitting the form");
    }
  };

  if (!userDetails) {
    return (
      <Typography variant="h6" textAlign="center" sx={{ marginTop: "20px" }}>
        Loading...
      </Typography>
    );
  }

  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}
    >
      <Paper elevation={3} style={profileStyles.container}>
        <Avatar src={userDetails.photoURL} style={profileStyles.avatar}>
          {userDetails.username.charAt(0).toUpperCase()}
        </Avatar>
        <Typography variant="h5" gutterBottom>
          {t("welcome")}, {userDetails.username}!
        </Typography>
        <Typography variant="body1" color="textSecondary">
          {userDetails.phoneNumber
            ? `${t("phone")}: ${userDetails.phoneNumber}`
            : `${t("email")}: ${userDetails.email}`}
        </Typography>

        <Button
          variant="contained"
          color="error"
          style={profileStyles.button}
          onClick={handleSignOut}
        >
          {t("signout")}
        </Button>
      </Paper>

      <Paper
        elevation={3}
        sx={{
          padding: "20px",
          marginTop: "30px",
          borderRadius: "12px",
          maxWidth: "450px",
        }}
      >
        <Typography variant="h6" gutterBottom>
          {t("updateDetails")}
        </Typography>
        <form onSubmit={handleFormSubmit} style={profileStyles.form}>
          <TextField
            label={t("firstname")}
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            fullWidth
            margin="normal"
          />

          <TextField
            label={t("lastname")}
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            fullWidth
            margin="normal"
          />
          {userDetails.phoneNumber ? (
            <TextField
              label={t("phone")}
              name="phoneNumber"
              value={userDetails.phoneNumber}
              fullWidth
              margin="normal"
              disabled
            />
          ) : (
            <TextField
              label={t("email")}
              name="email"
              value={userDetails.email}
              fullWidth
              margin="normal"
              disabled
            />
          )}
          <div>
            <FormControl fullWidth margin="normal">
              <CountrySelect
                onChange={(e) => {
                  setCountryid(e.id);
                  setFormData((prevData) => ({
                    ...prevData,
                    country: e.name,
                  }));
                }}
                placeHolder={t("selectCountry")}
                region={region}
                defaultValue={{ id: 101, name: "India" }}
                style={{
                  marginTop: "8px",
                  padding: "20px",
                  borderRadius: "4px",
                  border: "1px solid rgba(0, 0, 0, 0.23)",
                  fontFamily: "Roboto, sans-serif",
                  width: "90%",
                }}
                name="country"
                value={formData.country}
              />
            </FormControl>

            <FormControl fullWidth margin="normal">
              <FormLabel>{t("state")}</FormLabel>
              <StateSelect
                countryid={countryid}
                onChange={(e) => {
                  setstateid(e.id);
                  setFormData((prevData) => ({
                    ...prevData,
                    state: e.name,
                  }));
                }}
                placeHolder={t("selectState")}
                style={{
                  marginTop: "8px",
                  padding: "20px",
                  borderRadius: "4px",
                  border: "1px solid rgba(0, 0, 0, 0.23)",
                  fontFamily: "Roboto, sans-serif",
                  width: "90%",
                }}
                name="state"
                value={formData.state}
              />
            </FormControl>

            <FormControl fullWidth margin="normal">
              <FormLabel>{t("tahsil")}</FormLabel>
              <CitySelect
                countryid={countryid}
                stateid={stateid}
                onChange={(e) => {
                  setFormData((prevData) => ({
                    ...prevData,
                    tahsil: e.name,
                  }));
                }}
                placeHolder={t("selectTahsil")}
                style={{
                  marginTop: "8px",
                  padding: "20px",
                  borderRadius: "4px",
                  border: "1px solid rgba(0, 0, 0, 0.23)",
                  fontFamily: "Roboto, sans-serif",
                  width: "90%",
                }}
                name="tahsil"
                value={formData.tahsil}
              />
            </FormControl>
          </div>

          <FormControl component="fieldset" margin="normal" fullWidth>
            <FormLabel component="legend">{t("gender")}</FormLabel>
            <RadioGroup
              row
              name="gender"
              value={formData.gender}
              onChange={handleInputChange}
            >
              <FormControlLabel
                value="female"
                control={<Radio />}
                label={t("female")}
              />
              <FormControlLabel
                value="male"
                control={<Radio />}
                label={t("male")}
              />
              <FormControlLabel
                value="other"
                control={<Radio />}
                label={t("others")}
              />
            </RadioGroup>
          </FormControl>
          <FormControl fullWidth margin="normal">
            <InputLabel id="role-label">{t("role")}</InputLabel>
            <Select
              labelId="role-label"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
            >
              <MenuItem value="Buyer">{t("buyer")}</MenuItem>
              <MenuItem value="Seller">{t("seller")}</MenuItem>
            </Select>
          </FormControl>
          <TextField
            label={t("age")}
            name="age"
            type="number"
            value={formData.age}
            onChange={handleInputChange}
            fullWidth
            margin="normal"
          />
          <Button
            variant="contained"
            color="primary"
            type="submit"
            style={profileStyles.button}
          >
            {t("submit")}
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default Profile;
