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
          // role:"",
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
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 5,
        gap: 20,
        marginBottom: 5,
      }}
    >
      {/* Left content */}
      <Card
        sx={{
          maxWidth: 350,
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
          padding: "20px",
          backgroundColor: colors.background,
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
            borderRadius: "12px",
            padding: "10px",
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
          }}
          onClick={handleSignOut}
        >
          {t("signout")}
          <Logout />
        </Button>
      </Card>

      {/* right content */}
      <Box>
        <Paper
          elevation={5}
          sx={{ padding: "14px", borderRadius: 5, width: 700 }}
        >
          <Box>
            <Typography
              gutterBottom
              sx={{
                color: colors.primary_dark,
                fontFamily: fonts.poppins,
                fontWeight: 600,
                fontSize: 30,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 4,
              }}
            >
              {t("updateDetails")}
            </Typography>
          </Box>

          <Box
            component="form"
            onSubmit={handleFormSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 4 }}
          >
            <Paper sx={{ padding: "14px", borderRadius: 5 }}>
              <Typography
                sx={{
                  fontWeight: 600,
                  mb: 2,
                  fontFamily: fonts.poppins,
                  fontSize: size.subtitle,
                }}
              >
                Personal Details
              </Typography>
              <Box sx={{ display: "flex", gap: 4 }}>
                {/* Left Column */}
                <Box
                  sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                  }}
                >
                  <TextField
                    label={t("firstname")}
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    fullWidth
                    // size="small"
                    margin="dense"
                    InputProps={{ style: { borderRadius: "8px" } }}
                  />

                  <TextField
                    label={t("phone")}
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    fullWidth
                    // size="small"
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
                    // size="small"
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
                    gap: 3,
                  }}
                >
                  <TextField
                    label={t("lastname")}
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    fullWidth
                    // size="small"
                    margin="dense"
                    InputProps={{ style: { borderRadius: "8px" } }}
                  />

                  <TextField
                    label={t("email")}
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    fullWidth
                    // size="small"
                    margin="dense"
                    disabled={!userDetails.phoneNumber}
                    InputProps={{ style: { borderRadius: "8px" } }}
                  />

                  {/* <TextField
                    label={t("role")}
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    fullWidth
                    // size="small"
                    margin="dense"
                    // disabled
                    InputProps={{ style: { borderRadius: "8px" } }}
                  /> */}
                  {/* dropdown for Seller and Buyer role */}
                  <FormControl sx={{ m: 1, minWidth: 120 }}>
                    <InputLabel id="demo-simple-select-label">Role</InputLabel>
                    <Select
                      labelId="demo-simple-select-label"
                      id="demo-simple-select"
                      value={formData.role}
                      onChange={handleInputChange}
                      name="role"
                    >
                      <MenuItem value={"Seller"}>Seller</MenuItem>
                      <MenuItem value={"Buyer"}>Buyer</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </Box>
              <Box sx={{ mt: 2 }}>
                <Typography
                  component="legend"
                  sx={{ fontFamily: fonts.poppins, color: colors.text }}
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

            <Paper sx={{ padding: "14px", borderRadius: 5 }}>
              <Typography
                sx={{
                  fontWeight: 600,
                  mb: 2,
                  fontFamily: fonts.poppins,
                  fontSize: size.subtitle,
                }}
              >
                Address Details
              </Typography>
              <Box sx={{ display: "flex", gap: 4 }}>
                {/* Left Column */}
                <Box
                  sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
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
                      borderRadius: "4px",
                      fontFamily: "Roboto, sans-serif",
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
                      borderRadius: "4px",
                      fontFamily: "Roboto, sans-serif",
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
                    gap: 3,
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
                      borderRadius: "4px",
                      fontFamily: "Roboto, sans-serif",
                    }}
                    name="state"
                    value={formData.state}
                  />
                </Box>
              </Box>
            </Paper>

            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <Button
                variant="contained"
                type="submit"
                sx={{
                  backgroundImage: colors.button,
                  marginTop: 4,
                  color: "white",
                  width: "80%",
                  maxWidth: "300px",
                  fontFamily: fonts.poppins,
                  borderRadius: 5,
                }}
                onClick={handleFormSubmit}
              >
                {t("submit")}
              </Button>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>

    // <Box
    //   sx={{
    //     display: "flex",
    //     flexDirection: "row",
    //     alignItems: "start",
    //     justifyContent: "space-between",
    //     margin: 10,
    //     // backgroundImage: "url(background.jpg)"
    //   }}
    // >
    //   <Box sx={{ margin: 10 }}>
    //     <Box
    //       sx={{
    //         position: "fixed",
    //         display: "flex",
    //         flexDirection: "column",
    //         alignItems: "center",
    //         // marginTop: 5,
    //         // justifyContent: "center",
    //       }}
    //     >
    //   <Box>
    //     <Paper
    //       elevation={3}
    //       sx={{
    //         padding: "24px",
    //         borderRadius: "12px",
    //         width: "600px",
    //       }}
    //     >
    //       <Typography
    //         gutterBottom
    //         sx={{
    //           color: colors.primary_dark,
    //           fontFamily: fonts.poppins,
    //           fontWeight: 600,
    //           fontSize: 30,
    //           display: "flex",
    //           alignItems: "center",
    //           justifyContent: "center",
    //           marginBottom: 4,
    //         }}
    //       >
    //         {t("updateDetails")}
    //       </Typography>

    //       <Box
    //         component="form"
    //         onSubmit={handleFormSubmit}
    //         sx={{ display: "flex", flexDirection: "column", gap: 4 }}
    //       >
    //         {/* Section 1: Personal Details */}
    //         <Paper sx={{ padding: "14px", borderRadius: 5 }}>
    //           <Typography
    //             sx={{
    //               fontWeight: 600,
    //               mb: 2,
    //               fontFamily: fonts.poppins,
    //               fontSize: size.subtitle,
    //             }}
    //           >
    //             Personal Details
    //           </Typography>

    //           <Box sx={{ display: "flex", gap: 4 }}>
    //             {/* Left Column */}
    //             <Box
    //               sx={{
    //                 flex: 1,
    //                 display: "flex",
    //                 flexDirection: "column",
    //                 gap: 3,
    //               }}
    //             >
    //               <TextField
    //                 label={t("firstname")}
    //                 name="firstName"
    //                 value={formData.firstName}
    //                 onChange={handleInputChange}
    //                 fullWidth
    //                 // size="small"
    //                 margin="dense"
    //                 InputProps={{ style: { borderRadius: "8px" } }}
    //               />

    //               <TextField
    //                 label={t("phone")}
    //                 name="phoneNumber"
    //                 value={formData.phoneNumber}
    //                 onChange={handleInputChange}
    //                 fullWidth
    //                 // size="small"
    //                 margin="dense"
    //                 InputProps={{ style: { borderRadius: "8px" } }}
    //               />

    //               <TextField
    //                 label={t("age")}
    //                 name="age"
    //                 type="number"
    //                 value={formData.age}
    //                 onChange={handleInputChange}
    //                 fullWidth
    //                 // size="small"
    //                 margin="dense"
    //                 InputProps={{ style: { borderRadius: "8px" } }}
    //               />
    //             </Box>

    //             {/* Right Column */}
    //             <Box
    //               sx={{
    //                 flex: 1,
    //                 display: "flex",
    //                 flexDirection: "column",
    //                 gap: 3,
    //               }}
    //             >
    //               <TextField
    //                 label={t("lastname")}
    //                 name="lastName"
    //                 value={formData.lastName}
    //                 onChange={handleInputChange}
    //                 fullWidth
    //                 // size="small"
    //                 margin="dense"
    //                 InputProps={{ style: { borderRadius: "8px" } }}
    //               />

    //               <TextField
    //                 label={t("email")}
    //                 name="email"
    //                 value={formData.email}
    //                 onChange={handleInputChange}
    //                 fullWidth
    //                 // size="small"
    //                 margin="dense"
    //                 disabled={!userDetails.phoneNumber}
    //                 InputProps={{ style: { borderRadius: "8px" } }}
    //               />

    //               <TextField
    //                 label={t("role")}
    //                 name="role"
    //                 value={formData.role}
    //                 onChange={handleInputChange}
    //                 fullWidth
    //                 // size="small"
    //                 margin="dense"
    //                 disabled
    //                 InputProps={{ style: { borderRadius: "8px" } }}
    //               />
    //             </Box>
    //           </Box>

    //           <Box sx={{ mt: 2 }}>
    //             <Typography
    //               component="legend"
    //               sx={{ fontFamily: fonts.poppins, color: colors.text }}
    //             >
    //               {t("gender")}
    //             </Typography>
    //             <RadioGroup
    //               row
    //               name="gender"
    //               value={formData.gender}
    //               onChange={handleInputChange}
    //             >
    //               <FormControlLabel
    //                 value="female"
    //                 control={<Radio />}
    //                 label={t("female")}
    //                 sx={{ color: "gray" }}
    //               />
    //               <FormControlLabel
    //                 value="male"
    //                 control={<Radio />}
    //                 label={t("male")}
    //                 sx={{ color: "gray" }}
    //               />
    //             </RadioGroup>
    //           </Box>
    //         </Paper>

    //         {/* Section 2: Address Details */}
    //         <Paper sx={{ padding: "14px", borderRadius: 5 }}>
    //           <Typography
    //             sx={{
    //               fontWeight: 600,
    //               mb: 2,
    //               fontFamily: fonts.poppins,
    //               fontSize: size.subtitle,
    //             }}
    //           >
    //             Address Details
    //           </Typography>

    //           <Box sx={{ display: "flex", gap: 4 }}>
    //             {/* Left Column */}
    //             <Box
    //               sx={{
    //                 flex: 1,
    //                 display: "flex",
    //                 flexDirection: "column",
    //                 gap: 3,
    //               }}
    //             >
    //               <CountrySelect
    //                 onChange={(e) => {
    //                   setCountryid(e.id);
    //                   setFormData((prevData) => ({
    //                     ...prevData,
    //                     country: e.name,
    //                   }));
    //                 }}
    //                 placeHolder={t("selectCountry")}
    //                 region={region}
    //                 defaultValue={{ id: 101, name: "India" }}
    //                 style={{
    //                   borderRadius: "4px",
    //                   fontFamily: "Roboto, sans-serif",
    //                 }}
    //                 name="country"
    //                 value={formData.country}
    //                 disabled
    //               />

    //               <CitySelect
    //                 countryid={countryid}
    //                 stateid={stateid}
    //                 onChange={(e) => {
    //                   setFormData((prevData) => ({
    //                     ...prevData,
    //                     tahsil: e.name,
    //                   }));
    //                 }}
    //                 placeHolder={t("selectTahsil")}
    //                 style={{
    //                   borderRadius: "4px",
    //                   fontFamily: "Roboto, sans-serif",
    //                 }}
    //                 name="tahsil"
    //                 value={formData.tahsil}
    //               />
    //             </Box>

    //             {/* Right Column */}
    //             <Box
    //               sx={{
    //                 flex: 1,
    //                 display: "flex",
    //                 flexDirection: "column",
    //                 gap: 3,
    //               }}
    //             >
    //               <StateSelect
    //                 countryid={countryid}
    //                 onChange={(e) => {
    //                   setstateid(e.id);
    //                   setFormData((prevData) => ({
    //                     ...prevData,
    //                     state: e.name,
    //                   }));
    //                 }}
    //                 placeHolder={t("selectState")}
    //                 style={{
    //                   borderRadius: "4px",
    //                   fontFamily: "Roboto, sans-serif",
    //                 }}
    //                 name="state"
    //                 value={formData.state}
    //               />
    //             </Box>
    //           </Box>
    //         </Paper>

    //         {/* Submit Button */}
    //         <Box sx={{ display: "flex", justifyContent: "center" }}>
    //           <Button
    //             variant="contained"
    //             type="submit"
    //             sx={{
    //               backgroundImage: colors.button,
    //               marginTop: 4,
    //               color: "white",
    //               width: "80%",
    //               maxWidth: "300px",
    //               fontFamily: fonts.poppins,
    //               borderRadius: 5,
    //             }}
    //             onClick={handleFormSubmit}
    //           >
    //             {t("submit")}
    //           </Button>
    //         </Box>
    //       </Box>
    //     </Paper>
    //   </Box>
    // </Box>
  );
};

export default Profile;
