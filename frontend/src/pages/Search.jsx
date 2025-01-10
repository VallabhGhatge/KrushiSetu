import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  TextField,
  IconButton,
  FormControl,
  Select,
  MenuItem,
  Checkbox,
  ListItemText,
  Pagination,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import TuneIcon from "@mui/icons-material/Tune";
import OutlinedInput from "@mui/material/OutlinedInput";
import { colors, fonts } from "../ColorFont/color";

import LocationOnIcon from "@mui/icons-material/LocationOn";
import Carousel from "react-material-ui-carousel";
import { useLocation } from "react-router-dom";
import { CitySelect, StateSelect } from "react-country-state-city";
const categories = ["Apple Farm", "Pomegranate Farm", "Orange Farm"];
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
const Search = ({ userData, keyword }) => {
  const [plots, setPlots] = useState([]);
  const location = useLocation();
  const [filterCategory, setFilterCategory] = useState([]);
  const [state, setState] = useState("");
  const [tehsil, setTehsil] = useState("");
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("");
  const [isSeller, setIsSeller] = useState(false);
  const [isBuyer, setIsBuyer] = useState(false);
  const [pageData, setPageData] = useState(null);
  const [countryid, setCountryid] = useState(101);
  const [stateid, setstateid] = useState(0);
  const role = userData?.role;

  const handleSearch = async () => {
    // if (keyword.trim() === "") {
    //   setPlots([]);
    //   setPageData(null);
    //   return;
    // }

    try {
      let url = `http://localhost:5000/api/plots?category=${filterCategory.join(",")}&state=${state}&tehsil=${tehsil}&page=${page}&sortby=${sortBy}&search=${keyword}`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setPlots(data.paginatedPlots);
      setPageData(data);
      console.log("Output of API CALL", data);
    } catch (error) {
      console.error("Error fetching search results:", error);
    }
  };

  useEffect(() => {
    console.log("User Role: ", role);

    if (role == "Seller") {
      setIsSeller(true);
    } else if (role == "Buyer") {
      setIsBuyer(true);
    }
    handleSearch();
  }, [keyword, filterCategory, state, tehsil, page, sortBy]);

  const handleSort = (event) => {
    const {
      target: { value },
    } = event;
    setSortBy(value);
    setPage(1);
  };

  const handleChangeCat = (event) => {
    const {
      target: { value },
    } = event;
    setFilterCategory(
      // On autofill we get a stringified value.
      typeof value === "string" ? value.split(",") : value
    );
    setPage(1);
  };

  const handleClearFilter = (event) => {
    setFilterCategory([]);
    setState("");
    setTehsil("");
    setPage(1);
  };
  const handleChange = (event, value) => {
    setPage(value);

    console.log("Page changed", value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            margin: "20px",
            gap: 2,
          }}
        >
          <TuneIcon />
          <Box>
            <StateSelect
              countryid={countryid}
              onChange={(e) => {
                setState(e.name);
                setstateid(e.id);
                setPage(1);
              }}
              placeHolder="Select State"
              
              required
            />
          </Box>

          <Box>
            <CitySelect
              countryid={countryid}
              stateid={stateid}
              onChange={(e) => {
                setTehsil(e.name);
                setPage(1);
              }}
              placeHolder="Select City"
              required
            />
          </Box>

          <Box sx={{ display: "flex", flexDirection: "row" }}>
            <FormControl size="small" sx={{ width: 200 }}>
              <Select
                labelId="demo-multiple-checkbox-label"
                id="demo-multiple-checkbox"
                multiple
                value={filterCategory}
                onChange={handleChangeCat}
                input={<OutlinedInput />}
                renderValue={(selected) => selected.join(", ")}
                MenuProps={MenuProps}
              >
                {categories.map((name) => (
                  <MenuItem key={name} value={name}>
                    <Checkbox checked={filterCategory.includes(name)} />
                    <ListItemText primary={name} />
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
          <Box sx={{ display: "flex", flexDirection: "row" }}>
            <Button
              sx={{ background: "transparent", color: colors.red }}
              onClick={handleClearFilter}
            >
              Clear Filter
            </Button>
          </Box>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            margin: "20px",
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "row" }}>
            <FormControl size="small" sx={{ width: 200 }}>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={sortBy}
                onChange={handleSort}
                placeHolder="Select"
              >
                <MenuItem value={""}>Default</MenuItem>
                <MenuItem value={"area"}>Area:Low To High</MenuItem>
                <MenuItem value={"-area"}>Area:High To Low </MenuItem>
                <MenuItem value={"amount"}>Amount: Low To High</MenuItem>
                <MenuItem value={"-amount"}>Amount: High To Low </MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>
      </Box>

      {/* <TextField
        label="search"
        variant="outlined"
        size="small"
        color="#01AA4F"
        value={keyword}
        onChange={(e) => {
          setKeyword(e.target.value);
          handleSearch();
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSearch();
          }
        }}
        slotProps={{
          input: {
            endAdornment: (
              <IconButton type="button" aria-label="search" size="small">
                <SearchIcon />
              </IconButton>
            ),
            sx: { pr: 0.5, width: "500px" },
          },
        }}
        sx={{
          display: { xs: "none", md: "inline-block", width: "68ch" },
          mr: 1,
        }}
      /> */}

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 3,
          justifyContent: "space-between",
          margin: "20px",
          marginTop: 0,
        }}
      >
        {plots.map((plot, index) => (
          <Card
            key={index}
            sx={{
              width: 320,
              borderRadius: 3,
              boxShadow: "1px solid black",
            }}
          >
            <Box sx={{ position: "relative" }}>
              {Array.isArray(plot.photos) && plot.photos.length > 0 ? (
                plot.photos.length > 1 ? (
                  <Carousel
                    autoPlay={false}
                    indicators={false}
                    navButtonsAlwaysVisible
                    navButtonsProps={{
                      style: {
                        backgroundColor: "rgba(0,0,0,0.5)",
                        color: "white",
                      },
                    }}
                  >
                    {plot.photos.map((photo, idx) => (
                      <img
                        key={idx}
                        src={`http://localhost:5000/${photo}`}
                        alt={`Plot ${index} - Image ${idx}`}
                        style={{
                          width: "100%",
                          height: "200px",
                          objectFit: "cover",
                          borderRadius: "8px",
                        }}
                      />
                    ))}
                  </Carousel>
                ) : (
                  <img
                    src={`http://localhost:5000/${plot.photos[0]}`}
                    alt={`Plot ${index} - Image`}
                    style={{
                      width: "100%",
                      height: "200px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                )
              ) : (
                <img
                  src="default/default.png"
                  alt="Default Placeholder"
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "8px",
                  }}
                />
              )}
            </Box>

            <Box>
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 2,
                  }}
                >
                  <Typography
                    sx={{
                      color: "#01AA4F",
                      fontWeight: 550,
                      display: "inline",
                    }}
                  >
                    {plot.category.map((category, i) => {
                      return (
                        <span key={i}>
                          {category}
                          {i < plot.category.length - 1 && ", "}
                        </span>
                      );
                    })}
                  </Typography>

                  <Chip
                    size="small"
                    label="For Sale"
                    sx={{ background: "#01AA4F", color: "white" }}
                  />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <LocationOnIcon size="small" />
                  <Typography sx={{ fontSize: 13 }}>
                    {plot.state || "Unknown State"},{" "}
                    {plot.taluka || "Unknown Taluka"},{" "}
                    {plot.village || "Unknown Village"}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    marginTop: 2,
                    gap: 2,
                  }}
                >
                  <Typography sx={{ fontWeight: 550 }}>Area:</Typography>
                  <Typography>{plot.area || "N/A"} Ghuntas</Typography>
                </Box>
              </CardContent>
              <CardActions
                disableSpacing
                sx={{
                  fontWeight: 600,
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  borderTop: "0.5px solid gray",
                }}
              >
                <Typography>₹{plot.amount || "N/A"}</Typography>

                <Button
                  variant="contained"
                  size="small"
                  sx={{ background: "#01AA4F" }}
                >
                  View Details
                </Button>
              </CardActions>
            </Box>
          </Card>
        ))}
      </Box>
      <Pagination
        count={pageData?.pageCount}
        variant="outlined"
        shape="rounded"
        onChange={handleChange}
        page={page}
      />
    </div>
  );
};

export default Search;
