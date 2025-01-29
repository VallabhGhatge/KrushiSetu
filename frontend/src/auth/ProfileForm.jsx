import {
  Avatar,
  Typography,
  Button,
  Paper,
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
import { fonts, colors, size } from "../ColorFont/color";
import { Logout } from "@mui/icons-material";
import { url } from "../ConstUrl/Url";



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
    country: "India",
    state: "",
    tahsil: "",
    role: "",
    email: "",
    phoneNumber: "",
  });

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      const isPhoneLogin = user.providerData.some(
        (provider) => provider.providerId === "phone"
      );

      setUserDetails({
        username: user.displayName || "User",
        email: user.email || "",
        phoneNumber: isPhoneLogin ? user.phoneNumber : "",
        photoURL: user.photoURL,
      });

      setFormData((prevData) => ({
        ...prevData,
        email: user.email || "",
        phoneNumber: isPhoneLogin ? user.phoneNumber : "",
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
      const response = await fetch(`${url}/api/user-data`, {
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
          country: "India",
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
      <Typography
        variant="h6"
        textAlign="center"
        sx={{
          marginTop: "20px",
          fontFamily: fonts.poppins,
          color: colors.primary_dark,
        }}
      >
        Loading...
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        alignItems: "start",
        justifyContent: "space-between",
        margin: 10,
        // backgroundImage: "url(background.jpg)"
      }}
    >
      <Box>
        <Box
          sx={{
            position: "fixed",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: 5,
            // justifyContent: "center",
          }}
        >
          <img
            src="KrushiSetu.png"
            alt=""
            style={{ width: 200, marginBottom: 10 }}
          />
          <Avatar
            src={userDetails.photoURL}
            sx={{
              width: 90,
              height: 90,
              backgroundImage: colors.button,
              marginBottom: 2,
              fontSize: 40,
              fontFamily: fonts.poppins,
            }}
          >
            {userDetails.username.charAt(0).toUpperCase()}
          </Avatar>
          <Typography
            sx={{
              fontSize: 30,
              fontFamily: fonts.poppins,
              color: colors.primary_dark,
            }}
          >
            {t("welcome")} {userDetails.username}
          </Typography>
          <Typography
            sx={{ fontFamily: fonts.poppins, color: colors.primary_dark }}
          >
            {userDetails.phoneNumber
              ? `${t("phone")}: ${userDetails.phoneNumber}`
              : `${t("Email")}: ${userDetails.email}`}
          </Typography>
          <Button
            variant="contained"
            color="error"
            style={profileStyles.button}
            onClick={handleSignOut}
            sx={{ gap: 1, fontFamily: fonts.poppins }}
          >
            {t("signout")}
            <Logout />
          </Button>
        </Box>
      </Box>
      <Paper
        elevation={3}
        sx={{
          padding: "20px",
          borderRadius: "12px",
          maxWidth: "450px",
          // marginRight:15,
        }}
      >
        {/* <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
          marginTop: "30px",
          borderRadius: "12px",
          maxWidth: "450px",
          color:'white',
          marginRight:15
        }}
      > */}
        <Typography
          variant="h6"
          gutterBottom
          sx={{
            color: colors.primary_dark,
            fontFamily: fonts.poppins,
            fontWeight: 600,
            fontSize: 25,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {t("updateDetails")}
        </Typography>
        <Box onSubmit={handleFormSubmit}>
          <TextField
            label={t("firstname")}
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            fullWidth
            margin="normal"
            size="small"
          />

          <TextField
            label={t("lastname")}
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            fullWidth
            margin="normal"
            size="small"
          />

          <TextField
            label={t("phone")}
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleInputChange}
            fullWidth
            margin="normal"
            size="small"
          />

          <TextField
            label={t("email")}
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            fullWidth
            margin="normal"
            size="small"
            disabled={!userDetails.phoneNumber}
          />

          <div>
            <FormControl fullWidth margin="normal">
              <FormLabel sx={{ fontFamily: fonts.poppins }}>
                {t("country")}
              </FormLabel>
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
                  // marginTop: "8px",
                  // padding: "20px",
                  borderRadius: "4px",
                  // border: "1px solid rgba(0, 0, 0, 0.23)",
                  fontFamily: "Roboto, sans-serif",
                  // width: "90%",
                }}
                name="country"
                value={formData.country}
                disabled
              />
            </FormControl>

            <FormControl fullWidth margin="normal">
              <FormLabel sx={{ fontFamily: fonts.poppins }}>
                {t("state")}
              </FormLabel>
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
                  // marginTop: "8px",
                  // padding: "20px",
                  borderRadius: "4px",
                  // border: "1px solid rgba(0, 0, 0, 0.23)",
                  fontFamily: "Roboto, sans-serif",
                  // width: "90%",
                }}
                name="state"
                value={formData.state}
              />
            </FormControl>

            <FormControl fullWidth margin="normal">
              <FormLabel sx={{ fontFamily: fonts.poppins }}>
                {t("tahsil")}
              </FormLabel>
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
                  // marginTop: "8px",
                  // padding: "20px",
                  borderRadius: "4px",
                  // border: "1px solid rgba(0, 0, 0, 0.23)",
                  fontFamily: "Roboto, sans-serif",
                  // width: "90%",
                }}
                name="tahsil"
                value={formData.tahsil}
              />
            </FormControl>
          </div>
          <FormControl component="fieldset" margin="normal" fullWidth>
            <FormLabel component="legend" sx={{ fontFamily: fonts.poppins }}>
              {t("gender")}
            </FormLabel>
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
                sx={{ color: "gray" }}
              />
              <FormControlLabel
                value="male"
                control={<Radio />}
                label={t("male")}
                sx={{ color: "gray" }}
              />
              <FormControlLabel
                value="other"
                control={<Radio />}
                label={t("others")}
                sx={{ color: "gray" }}
              />
            </RadioGroup>
          </FormControl>
          <FormControl fullWidth margin="normal">
            <InputLabel id="role-label">{t("role")}</InputLabel>
            <Select
              labelId="role-label"
              label="role"
              name="role"
              value={formData.role}
              size="small"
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
            size="small"
          />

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
              type="submit"
              sx={{
                backgroundImage: colors.button,
                marginTop: 4,
                color: "white",
                width: "100%",
                fontFamily: fonts.poppins,
              }}
              onClick={handleFormSubmit}
            >
              {t("submit")}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default Profile;
