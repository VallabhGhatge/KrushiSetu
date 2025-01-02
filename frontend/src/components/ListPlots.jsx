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
import {
  CitySelect,
  CountrySelect,
  StateSelect,
} from "react-country-state-city";
// import "react-country-state-city/dist/react-country-state-city.css";

const ListPlots = () => {
  const [address, setAddress] = useState("");
  const [category, setCategory] = useState("");
  const [area, setArea] = useState("");
  const [amount, setAmount] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [region, setRegion] = useState("");
  const [countryid, setCountryid] = useState(101);
  const [stateid, setstateid] = useState(0);

  const handleChange = (event) => {
    const { target } = event;
    const value = target.value;
    const name = target.name;

    console.log("data submited", name, value);

    switch (name) {
      case "address":
        setAddress(value);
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
      address,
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

      <Box sx={{ marginBottom: 4 }}>
        <Typography
          sx={{
            m: 1,
            marginTop: 4,
            fontSize: 15,
            fontWeight: 500,
          }}
        >
          Add Photo*
        </Typography>
        <TextField
          id="outlined-basic"
          size="small"
          type="file"
          onChange={handleChange}
        />
      </Box>

      <Box>
        <Typography sx={{ m: 1, fontSize: 15, fontWeight: 500 }}>
          Select State, District, Taluka & Village*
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
            style={{
              marginTop: "8px",
              padding: "12px",
              borderRadius: "4px",
              border: "1px solid rgba(0, 0, 0, 0.23)",
              fontFamily: "Roboto, sans-serif",
              width: "90%",
            }}
          />

          <StateSelect
            countryid={countryid}
            onChange={(e) => {
              setstateid(e.id);
            }}
            placeHolder="Select State"
            onClick={handleChange}
            name="state"
            style={{
              marginTop: "8px",
              padding: "12px",
              borderRadius: "4px",
              border: "1px solid rgba(0, 0, 0, 0.23)",
              fontFamily: "Roboto, sans-serif",
              width: "90%",
            }}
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
            style={{
              marginTop: "8px",
              padding: "12px",
              borderRadius: "4px",
              border: "1px solid rgba(0, 0, 0, 0.23)",
              fontFamily: "Roboto, sans-serif",
              width: "90%",
            }}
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
          <FormControl sx={{ m: 1, width: "25ch" }} size="small">
            <InputLabel
              htmlFor="grouped-native-select"
              onChange={handleChange}
              name="category"
            >
              Category
            </InputLabel>
            <Select
              native
              defaultValue=""
              id="grouped-native-select"
              label="Catrgory"
            >
              <option value="" label="Category" />
              <optgroup label="Category 1">
                <option value={1}>Option 1</option>
                <option value={2}>Option 2</option>
              </optgroup>
              <optgroup label="Category 2">
                <option value={3}>Option 3</option>
                <option value={4}>Option 4</option>
              </optgroup>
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

      <Box sx={{ display: "flex", gap: 12.5 }}>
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
