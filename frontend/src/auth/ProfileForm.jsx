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
  Card,
  CardContent,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { useLocation, useNavigate, useParams } from "react-router-dom";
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
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const { t } = useTranslation();
  const navigate = useNavigate();
  const [region, setRegion] = useState("");
  const [countryid, setCountryid] = useState(101);
  const [stateid, setstateid] = useState(0);
  const location = useLocation();
  const { role } = useParams();
  const [userDetails, setUserDetails] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    age: "",
    country: "India",
    state: "",
    tahsil: "",
    role: location.search.split("=")[1] || "",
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
      navigate("/");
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
          role: location.state?.role, //Nikhil - why u are updating role?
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
        flexDirection: isMobile ? "column" : "row", // Use isMobile instead of breakpoints
        alignItems: isMobile ? "center" : "flex-start",
        justifyContent: "center",
        marginTop: isMobile ? 3 : 5,
        gap: isMobile ? 4 : 20,
        marginBottom: isMobile ? 3 : 5,
        padding: isMobile ? 1 : 2,
        maxWidth: 1200,
        margin: "0 auto",
        width: "100%",
      }}
    >
      <Box
        sx={{
          width: isMobile ? "100%" : 350,
          position: isMobile ? "static" : "sticky",
          top: isMobile ? 0 : 100,
          mb: isMobile ? 2 : 0,
        }}
      >
        {/* Left Profile Card */}
        <Card
          sx={{
            width: "100%",
            maxWidth: 350,
            borderRadius: "20px",
            boxShadow: isMobile
              ? "0 5px 15px rgba(0, 0, 0, 0.1)"
              : "0 10px 30px rgba(0, 0, 0, 0.1)",
            padding: isMobile ? "15px" : "20px",
            backgroundColor: colors.background3,
            textAlign: "center",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            "&:hover": {
              transform: "translateY(-10px)",
              boxShadow: "0 12px 40px rgba(0, 0, 0, 0.2)",
            },
          }}
        >
          {/* Logo Section */}
          <Box sx={{ mb: 3 }}>
            <img
              src="KrushiSetu.png"
              alt="logo"
              style={{
                width: 150,
              }}
            />
          </Box>

          {/* Avatar */}
          <Avatar
            src={userDetails.photoURL}
            sx={{
              width: 100,
              height: 100,
              margin: "0 auto",
              mb: 2,
              backgroundColor: colors.button,
              fontSize: 40,
              fontFamily: fonts.poppins,
              boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
            }}
          >
            {userDetails.username.charAt(0).toUpperCase()}
          </Avatar>

          {/* User Information */}
          <CardContent>
            <Typography
              sx={{
                fontFamily: fonts.poppins,
                fontWeight: "bold",
                color: colors.primary_dark,
                fontSize: size.title,
              }}
            >
              {t("welcome")} {userDetails.username}
            </Typography>

            <Typography
              variant="body2"
              sx={{
                fontFamily: fonts.poppins,
                color: colors.text,
                mt: 1,
              }}
            >
              {userDetails.phoneNumber
                ? `${t("phone")}: ${userDetails.phoneNumber}`
                : `${t("Email")}: ${userDetails.email}`}
            </Typography>
          </CardContent>

          {/* Sign Out Button */}
          <Button
            variant="contained"
            color="error"
            sx={{
              mt: 3,
              width: "100%",
              fontFamily: fonts.poppins,
              borderRadius: 2,
              padding: "8px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              backgroundImage: colors.button,
              boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
              transition: "background 0.3s ease",
              "&:hover": {
                backgroundColor: colors.primary_dark,
              },
              textTransform: "none",
              fontSize: size.formLabel,
            }}
            onClick={handleSignOut}
          >
            {t("signout")}
            <Logout />
          </Button>
        </Card>
      </Box>

      {/* Right Form Section */}
      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          width: "100%",
          px: isMobile ? 1 : 0,
        }}
      >
        <Paper
          elevation={5}
          sx={{
            padding: isMobile ? "10px" : "14px",
            borderRadius: isMobile ? 3 : 5, // Slightly smaller radius on mobile
            width: "100%",
            maxWidth: isMobile ? "100%" : 800,
          }}
        >
          <Box>
            <Typography
              gutterBottom
              sx={{
                color: colors.primary_dark,
                fontFamily: fonts.poppins,
                fontWeight: 600,
                fontSize: isMobile ? 24 : 30, // Smaller font on mobile
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: isMobile ? 2 : 4,
              }}
            >
              {t("updateDetails")}
            </Typography>
          </Box>

          <Box
            component="form"
            onSubmit={handleFormSubmit}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: isMobile ? 2 : 3,
            }}
          >
            {/* Personal Details Section */}
            <Paper
              sx={{
                padding: isMobile ? "15px" : "20px",
                borderRadius: isMobile ? 2 : 3,
              }}
            >
              <Typography
                sx={{
                  fontWeight: 600,
                  mb: 3,
                  fontFamily: fonts.poppins,
                  fontSize: size.subtitle,
                  color: colors.primary_dark,
                }}
              >
                {t("personalDetail")}
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", md: "row" },
                  gap: 3,
                }}
              >
                {/* Left Column */}
                <Box
                  sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  <TextField
                    label={t("firstname")}
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    fullWidth
                    margin="dense"
                    InputProps={{ style: { borderRadius: "8px" } }}
                  />

                  <TextField
                    label={t("phone")}
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    fullWidth
                    margin="dense"
                    InputProps={{ style: { borderRadius: "8px" } }}
                  />

                  <TextField
                    label={t("age")}
                    name="age"
                    type="number"
                    value={formData.age}
                    onChange={handleInputChange}
                    fullWidth
                    margin="dense"
                    InputProps={{ style: { borderRadius: "8px" } }}
                  />
                </Box>

                {/* Right Column */}
                <Box
                  sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  <TextField
                    label={t("lastname")}
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    fullWidth
                    margin="dense"
                    InputProps={{ style: { borderRadius: "8px" } }}
                  />

                  <TextField
                    label={t("email")}
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    fullWidth
                    margin="dense"
                    disabled={!userDetails.phoneNumber}
                    InputProps={{ style: { borderRadius: "8px" } }}
                  />

                  <FormControl fullWidth margin="dense">
                    <InputLabel id="role-label">{t("role")}</InputLabel>
                    <Select
                      labelId="role-label"
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      sx={{ borderRadius: "8px" }}
                    >
                      <MenuItem value="Seller">{t("seller")}</MenuItem>
                      <MenuItem value="Buyer">{t("buyer")}</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </Box>

              <Box sx={{ mt: 3 }}>
                <Typography
                  component="legend"
                  sx={{ fontFamily: fonts.poppins, color: colors.text, mb: 1 }}
                >
                  {t("gender")}
                </Typography>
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
                </RadioGroup>
              </Box>
            </Paper>

            {/* Address Details Section */}
            <Paper sx={{ padding: "20px", borderRadius: 3 }}>
              <Typography
                sx={{
                  fontWeight: 600,
                  mb: 3,
                  fontFamily: fonts.poppins,
                  fontSize: size.subtitle,
                  color: colors.primary_dark,
                }}
              >
                {t("addressDetails")}
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", md: "row" },
                  gap: 3,
                }}
              >
                {/* Left Column */}
                <Box
                  sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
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
                      borderRadius: "8px",
                      fontFamily: "Roboto, sans-serif",
                      height: "40px",
                      width: "100%",
                      fontSize: "16px",
                      padding: "8px 12px",
                    }}
                    name="country"
                    value={formData.country}
                    disabled
                  />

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
                      borderRadius: "8px",
                      fontFamily: "Roboto, sans-serif",
                      height: "40px",
                      width: "100%",
                      fontSize: "16px",
                      padding: "8px 12px",
                    }}
                    name="tahsil"
                    value={formData.tahsil}
                  />
                </Box>

                {/* Right Column */}
                <Box
                  sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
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
                      borderRadius: "8px",
                      fontFamily: "Roboto, sans-serif",
                      height: "40px",
                      width: "100%",
                      fontSize: "16px",
                      padding: "8px 12px",
                    }}
                    name="state"
                    value={formData.state}
                  />
                </Box>
              </Box>
            </Paper>

            {/* Submit Button */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mt: isMobile ? 2 : 3,
              }}
            >
              <Button
                variant="contained"
                type="submit"
                sx={{
                  backgroundImage: colors.button,
                  color: "white",
                  width: isMobile ? "100%" : "80%",
                  maxWidth: 300,
                  fontFamily: fonts.poppins,
                  borderRadius: 2,
                  padding: isMobile ? "8px 16px" : "10px 20px",
                  textTransform: "none",
                  fontSize: isMobile ? size.smallLabel : size.formLabel,
                  "&:hover": {
                    opacity: 0.9,
                  },
                }}
              >
                {t("submit")}
              </Button>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
};

export default Profile;
