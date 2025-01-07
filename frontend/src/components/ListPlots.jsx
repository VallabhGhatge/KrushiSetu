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
  const [city, setCity] = useState("");
  const [village, setVillage] = useState("");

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
      case "city":
        setCity(value);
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
    formData.append("city", city);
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
  };

  const handleChangeEvent = (event) => {
    const {
      target: { value },
    } = event;
    setplotCategory(typeof value === "string" ? value.split(",") : value);
  };


  return (
    <Box>
      <Typography
        sx={{
          color: "#01AA4F",
          fontSize: 20,
          fontWeight: 600,
          marginBottom: 5,
          borderBottom: "1px solid gray",
          fontFamily:fonts.heading
        }}
      >
        Plot Details
      </Typography>

      <Typography sx={{ m: 1, marginBottom: 1, fontSize: 15, fontWeight: 500 ,fontFamily:fonts.heading }}>
        Add Photos*
      </Typography>
      <Button
        component="label"
        variant="contained"
        startIcon={<CloudUploadIcon />}
        sx={{ m: 1, marginBottom: 4,backgroundImage:colors.button,fontFamily:fonts.heading}}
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
          sx={{ m: 1, fontSize: 15, fontWeight: 500, marginBottom: 2 ,fontFamily:fonts.heading}}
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
          />

          <StateSelect
            countryid={countryid}
            onChange={(e) => {
              setState(e.name);
              setstateid(e.id);
            }}
            placeHolder="Select State"
          />

          <CitySelect
            countryid={countryid}
            stateid={stateid}
            onChange={(e) => {
              setCity(e.name);
            }}
            placeHolder="Select City"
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
              fontFamily:fonts.heading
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
              fontFamily:fonts.heading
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
              fontFamily:fonts.heading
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
              fontFamily:fonts.heading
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

      <Box sx={{ margin: 1, display:'flex', flexDirection:'row', justifyContent:'space-between',  alignItems:'center' }}>
        <Button
          sx={{backgroundImage:colors.button,fontFamily:fonts.heading}}
          variant="contained"
          onClick={handleSubmit}
        >
          Submit
        </Button>
      </Box>
    </Box>
  );
};

export default ListPlots;
