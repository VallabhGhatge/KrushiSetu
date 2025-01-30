import React, { useEffect } from "react";
import { useState } from "react";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import {
  Box,
  Checkbox,
  Divider,
  ListItemText,
  Typography,
} from "@mui/material";
import Button from "@mui/material/Button";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { styled } from "@mui/material/styles";
import { useTheme } from "@mui/material/styles";
import MenuItem from "@mui/material/MenuItem";
import Chip from "@mui/material/Chip";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import {
  CitySelect,
  CountrySelect,
  StateSelect,
} from "react-country-state-city";
import "react-country-state-city/dist/react-country-state-city.css";
import { colors, fonts, size } from "../ColorFont/color";
import ListPlots from "../pages/ListPlots";
import ClearIcon from "@mui/icons-material/Clear";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import { url } from "../ConstUrl/Url";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250,
    },
  },
};

const AddPlots = ({ setShowCard, setShowBtn, setAddPlots, userData }) => {
  const [address, setAddress] = useState("");
  const [category, setCategory] = useState("");
  const [area, setArea] = useState("");
  const [amount, setAmount] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [region, setRegion] = useState("");
  const [countryid, setCountryid] = useState(101);
  const [stateid, setstateid] = useState(0);
  // const [country, setCountry] = useState("");
  const [country, setCountry] = useState("India");
  const [state, setState] = useState("");
  const [taluka, setTaluka] = useState("");
  const [village, setVillage] = useState("");

  const theme = useTheme();
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [categories, setCategories] = useState([]); // To store fetched categories
  const [selectedCategory, setSelectedCategory] = useState(""); // Selected category
  const [selectedAreaUnit, setSelectedAreaUnit] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${url}/api/get-crops`);
        if (!response.ok) {
          throw new Error("Failed to fetch categories");
        }
        const data = await response.json();
        setCategories(data.map((crop) => crop.categoryType));
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  const handleChange = (event) => {
    const { target } = event;
    const value = target.value;
    const name = target.name;
    // setSelectedFiles([...event.target.files]);
    switch (name) {
      case "village":
        setVillage(value);
        break;
      case "category":
        setSelectedCategory(value);
        break;
      case "area":
        setArea(value);
        break;
      case "areaUnit":
        setSelectedAreaUnit(value);
      case "amount":
        setAmount(value);
        break;
      case "contactNumber":
        setContactNumber(value);
        break;
      default:
        break;
    }
  };
  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append("country", country);
    formData.append("state", state);
    formData.append("taluka", taluka);
    formData.append("village", village);
    formData.append("area", area);
    formData.append("areaUnit", selectedAreaUnit);
    formData.append("amount", amount);
    formData.append("contactNumber", userData.phoneNumber);
    formData.append("user", userData?._id);
    formData.append("category", selectedCategory);
    selectedFiles.forEach((file) => {
      formData.append("photos", file);
    });

    try {
      // for live server *********************************

      // const response = await fetch(`${url}/api/plots`, {

      // ******************************************* ^^^

      // for local server **********************************
      const response = await fetch(`http://localhost:5000/api/plots`, {
        // ******************************************* ^^^

        method: "POST",
        body: formData,
      });

      if (response.ok) {
        console.log("Form submitted successfully!");
        console.log("details entered ", formData);
        alert("Plot details submitted successfully!");
      } else {
        console.log("Form submission failed:", response.status);
        const errorData = await response.json();
        console.log("Error data:", errorData);
        alert(`Failed to submit: ${errorData.error}`);
      }
    } catch (error) {
      console.log("Error submitting form:", error);
      alert("An error occurred while submitting the form.");
    }
  };
  const handleCancelButton = () => {
    setAddPlots(false);
    setShowBtn(true);
    setShowCard(true);
  };

  const handleFileChange = (event) => {
    setSelectedFiles([...event.target.files]);
  };

  const handleCancelFile = (index) => {
    const newSelectedFiles = [...selectedFiles];
    newSelectedFiles.splice(index, 1);
    setSelectedFiles(newSelectedFiles);
  };

  const renderUploadedFiles = () => {
    if (selectedFiles.length === 0) {
      return null;
    }

    return (
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
        {selectedFiles.map((file, index) => (
          <Box key={index} sx={{ display: "flex", alignItems: "center" }}>
            <Typography sx={{ fontSize: 12 }}>{file.name}</Typography>
            <IconButton
              aria-label="delete"
              onClick={() => handleCancelFile(index)}
              sx={{ marginLeft: 1 }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        ))}
      </Box>
    );
  };

  return (
    <form onSubmit={handleSubmit} method="post" enctype="multipart/form-data">
      <Box>
        <Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                color: colors.primary_dark,
                fontSize: size.subtitle,
                fontWeight: 600,
                marginBottom: 1,
              }}
            >
              Plot Details
            </Typography>
            <ClearIcon
              sx={{ color: colors.red }}
              onClick={handleCancelButton}
            />
          </Box>
          <Divider />

          <Box sx={{ marginTop: 2 }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 2,
                marginBottom: 2,
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    fontWeight: 500,
                    marginBottom: "4px",
                    color: colors.text,
                  }}
                >
                  Country
                </Typography>
                <CountrySelect
                  onChange={(e) => {
                    setCountry(e.name);
                    setCountryid(e.id);
                  }}
                  placeHolder="Select Country"
                  defaultValue={{ id: 101, name: "India" }}
                  value={"India"}
                  required
                />
              </Box>
              <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    fontWeight: 500,
                    marginBottom: "4px",
                    color: colors.text,
                  }}
                >
                  State
                </Typography>

                <StateSelect
                  countryid={countryid}
                  onChange={(e) => {
                    setState(e.name);
                    setstateid(e.id);
                  }}
                  placeHolder="Select State"
                  required
                />
              </Box>
              <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    fontWeight: 500,
                    marginBottom: "4px",
                    color: colors.text,
                  }}
                >
                  Tehsil
                </Typography>
                <CitySelect
                  countryid={countryid}
                  stateid={stateid}
                  onChange={(e) => {
                    setTaluka(e.name);
                  }}
                  placeHolder="Select City"
                  required
                />
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 2,
                marginBottom: 2,
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    fontWeight: 500,
                    marginBottom: "4px",
                    color: colors.text,
                  }}
                >
                  Village
                </Typography>
                <TextField
                  placeholder="Enter Village"
                  onChange={(event) => setVillage(event.target.value)}
                  name="village"
                  size="small"
                  required
                />
              </Box>
              <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    fontWeight: 500,
                    marginBottom: "4px",
                    color: colors.primary_dark,
                  }}
                >
                  Select Crop
                </Typography>
                <FormControl size="small">
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={selectedCategory}
                    onChange={handleChange}
                    name="category"
                  >
                    {categories.map((name) => (
                      <MenuItem key={name} value={name}>
                        <ListItemText primary={name} />
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    fontWeight: 500,
                    marginBottom: "4px",
                    color: colors.text,
                  }}
                >
                  Plot Area*
                </Typography>
                <FormControl variant="outlined" size="small">
                  <OutlinedInput
                    id="outlined-adornment-weight"
                    endAdornment={
                      <InputAdornment position="end">Gunthas</InputAdornment>
                    }
                    aria-describedby="outlined-weight-helper-text"
                    inputProps={{
                      "aria-label": "area",
                    }}
                    placeholder="Area in Gunthas"
                    onChange={handleChange}
                    name="area"
                  />
                </FormControl>
                <FormControl fullWidth>
                  <InputLabel id="demo-simple-select-label">
                    Area Unit
                  </InputLabel>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    value={selectedAreaUnit}
                    label="Unit"
                    onChange={handleChange}
                    name="areaUnit"
                  >
                    <MenuItem value="Acre">Acre</MenuItem>
                    <MenuItem value="Hector">Hector</MenuItem>
                    <MenuItem value="Ghuntas">Ghuntas</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                gap: 2,
                marginBottom: 2,
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    fontWeight: 500,
                    marginBottom: "4px",
                    color: colors.text,
                  }}
                >
                  Amount
                </Typography>
                <FormControl size="small">
                  <OutlinedInput
                    id="outlined-adornment-amount"
                    startAdornment={
                      <InputAdornment
                        position="start"
                        sx={{ fontFamily: fonts.poppins }}
                      >
                        ₹
                      </InputAdornment>
                    }
                    onChange={handleChange}
                    name="amount"
                  />
                </FormControl>
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    fontSize: size.formLabel,
                    fontWeight: 500,
                    marginBottom: "4px",
                    color: colors.text,
                  }}
                >
                  Contact No
                </Typography>
                <TextField
                  id="outlined-basic"
                  size="small"
                  value={userData.phoneNumber}
                  onChange={handleChange}
                  name="contactNumber"
                />
              </Box>
              <Box
                sx={{ display: "flex", flexDirection: "column", flex: 1 }}
              ></Box>
            </Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: 2,
              marginBottom: 2,
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Typography
                sx={{
                  fontFamily: fonts.poppins,
                  fontSize: size.formLabel,
                  fontWeight: 500,
                  marginBottom: "4px",
                  color: colors.text,
                }}
              >
                Add Photos*
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 2,
                }}
              >
                <Button
                  component="label"
                  variant="contained"
                  startIcon={<CloudUploadIcon />}
                >
                  Upload files
                  <VisuallyHiddenInput
                    type="file"
                    onChange={handleFileChange}
                    multiple
                    accept="image/*"
                  />
                </Button>
                {renderUploadedFiles()}
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: 2,
              marginTop: 4,
              marginBottom: 1,
            }}
          >
            <Box sx={{ flex: 1 }}></Box>
            <Box sx={{ flex: 1 }}>
              <Button
                sx={{ backgroundImage: colors.button, width: "100%" }}
                variant="contained"
                onClick={handleSubmit}
              >
                Submit
              </Button>
            </Box>

            <Box sx={{ flex: 1 }}></Box>
          </Box>
        </Box>
      </Box>
    </form>
  );
};

export default AddPlots;
