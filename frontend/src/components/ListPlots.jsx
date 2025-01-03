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
import {
  CitySelect,
  CountrySelect,
  StateSelect,
} from "react-country-state-city";
import "react-country-state-city/dist/react-country-state-city.css";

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

const names = [
  "Pomegranate Farm",
  "Apple Farm",
  "Ornage Farm",
];

function getStyles(name, personName, theme) {
  return {
    fontWeight: personName.includes(name)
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
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [village, setVillage] = useState("");

  const theme = useTheme();
  const [personName, setPersonName] = useState([]);

  const handleChange = (event) => {
    const { target } = event;
    const value = target.value;
    const name = target.name;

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

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = {
      country,
      state,
      city,
      village,
      category,
      area,
      amount,
      contactNumber,
    };

    // Process data (e.g., validation)
    console.log("Submitted data:", formData);

    // Display confirmation or redirect (optional)
    alert("Plot details submitted successfully!");
  };

  const handleChangeEvent = (event) => {
    const {
      target: { value },
    } = event;
    setPersonName(
      // On autofill we get a stringified value.
      typeof value === "string" ? value.split(",") : value
    );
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
        }}
      >
        Plot Details
      </Typography>

      <Typography sx={{ m: 1, marginBottom: 1, fontSize: 15, fontWeight: 500 }}>
        Add Photos*
      </Typography>
      <Button
        component="label"
        role={undefined}
        variant="contained"
        tabIndex={-1}
        startIcon={<CloudUploadIcon />}
        sx={{ m: 1, marginBottom: 4 }}
      >
        Upload files
        <VisuallyHiddenInput
          type="file"
          onChange={(event) => console.log(event.target.files)}
          multiple
          onClick={handleChange}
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
              setCountryid(e.id);
            }}
            placeHolder="Select Country"
            region={region}
            defaultValue={{ id: 101, name: "India" }}
            onClick={handleChange}
            name="country"
          />

          <StateSelect
            countryid={countryid}
            onChange={(e) => {
              setstateid(e.id);
            }}
            placeHolder="Select State"
            onClick={handleChange}
            name="state"
          />

          <CitySelect
            countryid={countryid}
            stateid={stateid}
            onChange={(e) => {
              console.log(e);
            }}
            placeHolder="Select City"
            onClick={handleChange}
            name="city"
          />

          <CitySelect
            placeHolder="Add Village"
            onClick={handleChange}
            name="village"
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
              value={personName}
              onChange={handleChangeEvent}
              name="personName"
              input={<OutlinedInput id="select-multiple-chip" label="category" />}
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
                  style={getStyles(name, personName, theme)}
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
      </Box>
    </Box>
  );
};

export default ListPlots;
