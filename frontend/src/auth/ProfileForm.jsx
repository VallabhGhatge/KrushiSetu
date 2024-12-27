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
  const navigate = useNavigate();

  const [userDetails, setUserDetails] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    gender: "",
    age: "",
    role: "",
  });

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setUserDetails({
        username: user.displayName || "User",
        email: user.email,
        photoURL: user.photoURL,
      });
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

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log("User Details Submitted:", formData);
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
          Welcome, {userDetails.username}!
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Email: {userDetails.email}
        </Typography>
        <Button
          variant="contained"
          color="error"
          style={profileStyles.button}
          onClick={handleSignOut}
        >
          Sign Out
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
          Update Your Details
        </Typography>
        <form onSubmit={handleFormSubmit} style={profileStyles.form}>
          <TextField
            label="First Name"
            name="firstName"
            value={formData.firstName}
            onChange={handleInputChange}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Middle Name"
            name="middleName"
            value={formData.middleName}
            onChange={handleInputChange}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            fullWidth
            margin="normal"
          />
          <FormControl component="fieldset" margin="normal" fullWidth>
            <FormLabel component="legend">Gender</FormLabel>
            <RadioGroup
              row
              name="gender"
              value={formData.gender}
              onChange={handleInputChange}
            >
              <FormControlLabel
                value="female"
                control={<Radio />}
                label="Female"
              />
              <FormControlLabel value="male" control={<Radio />} label="Male" />
              <FormControlLabel
                value="other"
                control={<Radio />}
                label="Other"
              />
            </RadioGroup>
          </FormControl>
          <FormControl fullWidth margin="normal">
            <InputLabel id="role-label">Role</InputLabel>
            <Select
              labelId="role-label"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
            >
              <MenuItem value="Buyer">Buyer</MenuItem>
              <MenuItem value="Seller">Seller</MenuItem>
            </Select>
          </FormControl>
          <TextField
            label="Age"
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
            Submit
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default Profile;
