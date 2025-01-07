import React, { useEffect } from "react";
import { useState } from "react";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { Box, Typography } from "@mui/material";
import Button from "@mui/material/Button";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { styled } from "@mui/material/styles";
import { useTheme } from "@mui/material/styles";
import MenuItem from "@mui/material/MenuItem";
import Chip from "@mui/material/Chip";
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import {
  CitySelect,
  CountrySelect,
  StateSelect,
} from "react-country-state-city";
import "react-country-state-city/dist/react-country-state-city.css";
import {colors, fonts} from "../ColorFont/color"
import ListProperty from "../pages/ListProperty";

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

const names = ["Pomegranate Farm", "Apple Farm", "Ornage Farm"];

function getStyles(name, plotCategory, theme) {
  return {
    fontWeight: plotCategory.includes(name)
      ? theme.typography.fontWeightMedium
      : theme.typography.fontWeightRegular,
  };
}

const ListPlots = () => {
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

  const [showForm, setShowForm] = useState(true);
  const [showCards, setShowCards] = useState(false);

  const theme = useTheme();
  const [plotCategory, setplotCategory] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);

  const handleChange = (event) => {
    const { target } = event;
    const value = target.value;
    const name = target.name;
    // setSelectedFiles([...event.target.files]);

    console.log("data submited", name, value);

    switch (name) {
      case "country":
        setCountry(value);
        break;
      case "state":
        setState(value);
        break;
      case "taluka":
        setTaluka(value);
        break;
      case "village":
        setVillage(value);
        break;
      case "category":
        setCategory(value);
        break;
      case "area":
        setArea(value);
        break;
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
    formData.append("category", plotCategory.join(","));
    formData.append("area", area);
    formData.append("amount", amount);
    formData.append("contactNumber", contactNumber);

    selectedFiles.forEach((file) => {
      formData.append("photos", file);
    });

    try {
      const response = await fetch("http://localhost:5000/api/plots", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        alert("Plot details submitted successfully!");
      } else {
        const errorData = await response.json();
        alert(`Failed to submit: ${errorData.error}`);
      }
    } catch (error) {
      console.error("Error submitting plot details:", error);
      alert("An error occurred while submitting the plot details.");
    }
    setShowForm(false);
    setShowCards(true);
  };
  const handleCancelButton = () => {
    setShowForm(false);
    setShowCards(true);
  };

  const handleChangeEvent = (event) => {
    const {
      target: { value },
    } = event;
    setplotCategory(typeof value === "string" ? value.split(",") : value);
  };

  return (
    <Box>
      <Box>{showCards && <ListProperty />}</Box>

      {showForm && (
        <Box>
          <Typography
            sx={{
              color: "#01AA4F",
              fontSize: 20,
              fontWeight: 600,
              marginBottom: 5,
              borderBottom: "1px solid gray",
            }}
          >
            Plot Details
          </Typography>

          <Typography
            sx={{ m: 1, marginBottom: 1, fontSize: 15, fontWeight: 500 }}
          >
            Add Photos*
          </Typography>
          <Button
            component="label"
            variant="contained"
            startIcon={<CloudUploadIcon />}
            sx={{ m: 1, marginBottom: 4 }}
          >
            Upload files
            <VisuallyHiddenInput
              type="file"
              onChange={(event) => setSelectedFiles([...event.target.files])}
              multiple
              accept="image/*"
            />
          </Button>

          <Box>
            <Typography
              sx={{ m: 1, fontSize: 15, fontWeight: 500, marginBottom: 2 }}
            >
              Select Country, State, City & Village*
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "row", m: 1, gap: 5 }}>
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

              <StateSelect
                countryid={countryid}
                onChange={(e) => {
                  setState(e.name);
                  setstateid(e.id);
                }}
                placeHolder="Select State"
                required
              />

              <CitySelect
                countryid={countryid}
                stateid={stateid}
                onChange={(e) => {
                  setTaluka(e.name);
                }}
                placeHolder="Select City"
                required
              />

              {/* <CitySelect
             placeHolder="Add Village"
             onClick={handleChange}
             name="village"
           /> */}
              <TextField
                placeholder="Add Village"
                onChange={(event) => setVillage(event.target.value)}
                name="village"
                label="Village"
                size="small"
                required
              />
            </Box>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "row", gap: 15 }}>
            <Box>
              <Typography
                sx={{
                  m: 1,
                  marginTop: 4,
                  fontSize: 15,
                  fontWeight: 500,
                }}
              >
                Select Category*
              </Typography>
              <FormControl sx={{ m: 1, width: 250 }} size="small">
                <InputLabel id="demo-multiple-chip-label">Category</InputLabel>
                <Select
                  labelId="demo-multiple-chip-label"
                  id="demo-multiple-chip"
                  multiple
                  value={plotCategory}
                  onChange={handleChangeEvent}
                  name="plotCategory"
                  input={
                    <OutlinedInput id="select-multiple-chip" label="category" />
                  }
                  renderValue={(selected) => (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip key={value} label={value} />
                      ))}
                    </Box>
                  )}
                  MenuProps={MenuProps}
                >
                  {names.map((name) => (
                    <MenuItem
                      key={name}
                      value={name}
                      style={getStyles(name, plotCategory, theme)}
                    >
                      {name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>

            <Box>
              <Typography
                sx={{
                  m: 1,
                  marginTop: 4,
                  fontSize: 15,
                  fontWeight: 500,
                }}
              >
                Plot Area*
              </Typography>
              <FormControl
                sx={{ m: 1, width: "25ch" }}
                variant="outlined"
                size="small"
              >
                <OutlinedInput
                  id="outlined-adornment-weight"
                  endAdornment={
                    <InputAdornment position="end">Sq.ft</InputAdornment>
                  }
                  aria-describedby="outlined-weight-helper-text"
                  inputProps={{
                    "aria-label": "area",
                  }}
                  placeholder="Area in Sq.ft"
                  onChange={handleChange}
                  name="area"
                />
              </FormControl>
            </Box>
          </Box>

          <Box sx={{ display: "flex", gap: 16 }}>
            <Box>
              <Typography
                sx={{
                  m: 1,
                  marginTop: 4,
                  fontSize: 15,
                  fontWeight: 500,
                }}
              >
                Amount*
              </Typography>
              <FormControl sx={{ m: 1 }} size="small">
                <OutlinedInput
                  id="outlined-adornment-amount"
                  startAdornment={
                    <InputAdornment position="start">Rs</InputAdornment>
                  }
                  onChange={handleChange}
                  name="amount"
                />
              </FormControl>
            </Box>

            <Box sx={{ marginBottom: 5 }}>
              <Typography
                sx={{
                  marginTop: 4,
                  marginBottom: 2,
                  fontSize: 15,
                  fontWeight: 500,
                }}
              >
                Contact no*
              </Typography>
              <TextField
                id="outlined-basic"
                size="small"
                onChange={handleChange}
                name="contactNumber"
              />
            </Box>
          </Box>

          <Box sx={{ margin: 1 }}>
            <Button
              sx={{ background: "#01AA4F" }}
              variant="contained"
              onClick={handleSubmit}
            >
              Submit
            </Button>

            {/* button to go back to the display card page */}

            <Button
              sx={{ marginLeft: 5, background: "#d15a40" }}
              variant="contained"
              onClick={handleCancelButton}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default ListPlots;
