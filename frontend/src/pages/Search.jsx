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
  Skeleton,
} from "@mui/material";
import ContactPopup from "../components/ViewDetails";
import SearchIcon from "@mui/icons-material/Search";
import TuneIcon from "@mui/icons-material/Tune";
import OutlinedInput from "@mui/material/OutlinedInput";
import { colors, fonts, size } from "../ColorFont/color";

import LocationOnIcon from "@mui/icons-material/LocationOn";
import Carousel from "react-material-ui-carousel";
import { useLocation } from "react-router-dom";
import { CitySelect, StateSelect } from "react-country-state-city";
import {
  Favorite,
  FavoriteBorder,
  RestartAlt,
  SwapVert,
} from "@mui/icons-material";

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

const Search = ({ userData, keyword, setUserData }) => {
  const userId = userData?._id;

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
  const [openPopup, setOpenPopup] = useState(false);
  const [selectedPlot, setSelectedPlot] = useState(null);
  const [isUpgradePopupOpen, setOpenUpgradePopup] = useState(false);
  const [plotDetails, setPlotDetails] = useState();
  const [isChange, setIsChange] = useState(false);
  

  const role = userData?.role;
  const [wishlist, setWishlist] = useState(userData?.wishlist);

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

  const handleWishlist = (plotId) => {
    const action = wishlist?.includes(plotId) ? "remove" : "add";
    fetch("http://localhost:5000/api/wishlist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId: userData?._id,
        plotId,
        action,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (action === "add") {
          setWishlist([...wishlist, plotId]);
        } else {
          setWishlist(wishlist.filter((id) => id !== plotId));
        }
      })
      .catch((error) => console.error(error));
  };

  const handleGetContact = (plot) => {
    const userId = userData?._id;
    const plotId = plot?._id;

    if (!userData) {
      alert("Please login to view plot details.");
      return;
    } else if (userData.noOfContacts <= 0) {
      // If no contacts and plot details are not already viewed, show upgrade popup
      if (!userData?.purchasedPlots?.includes(plotId)) {
        setOpenUpgradePopup(true);
        return;
      }
    }

    fetch("http://localhost:5000/api/view-plot-details", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId,
        plotId,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log("userdaata", data);
        if (data.message === "Plot details already viewed") {
          setSelectedPlot(plot);

          setOpenPopup(true);
        } else {
          // Decrement noOfContacts and update userData

          console.log("before update", data.user);
          setUserData(data.user);
          setSelectedPlot(plot);

          setOpenPopup(true);
        }
      })
      .catch((error) => console.error(error));
  };

  if (!pageData) {
    return (
      <Box sx={{ margin: "20px" }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            margin: "20px",
            gap: 2,
            marginBottom: 5,
          }}
        >
          <Box>
            <Skeleton variant="text" sx={{ width: 200, height: 80 }} />
          </Box>

          <Box>
            <Skeleton variant="text" sx={{ width: 200, height: 80 }} />
          </Box>

          <Box sx={{ display: "flex", flexDirection: "row" }}>
            <FormControl size="small" sx={{ width: 200 }}>
              <Skeleton variant="text" sx={{ width: 200, height: 80 }} />
            </FormControl>
          </Box>
          <Box>
            <Button sx={{ borderRadius: 6 }}>
              <Skeleton sx={{ width: 80, height: 40 }} />
            </Button>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            gap: 4,
          }}
        >
          <Card
            sx={{
              width: 320,
              borderRadius: 3,
              background: colors.background,
              boxShadow: 1,
            }}
          >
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
                  <Skeleton variant="text" sx={{ width: 200, height: 170 }} />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    marginTop: 2,
                    gap: 1,
                  }}
                >
                  <Skeleton variant="text" sx={{ width: 100, height: 20 }} />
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
                <Skeleton sx={{ width: 200, height: 100 }} />
                <Button>
                  <Skeleton sx={{ width: 100, height: 50 }} />
                </Button>
              </CardActions>
            </Box>
          </Card>

          <Card
            sx={{
              width: 320,
              borderRadius: 3,
              background: colors.background,
              boxShadow: 1,
            }}
          >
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
                  <Skeleton variant="text" sx={{ width: 200, height: 170 }} />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    marginTop: 2,
                    gap: 1,
                  }}
                >
                  <Skeleton variant="text" sx={{ width: 100, height: 20 }} />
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
                <Skeleton sx={{ width: 200, height: 100 }} />
                <Button>
                  <Skeleton sx={{ width: 100, height: 50 }} />
                </Button>
              </CardActions>
            </Box>
          </Card>

          <Card
            sx={{
              width: 320,
              borderRadius: 3,
              background: colors.background,
              boxShadow: 1,
            }}
          >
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
                  <Skeleton variant="text" sx={{ width: 200, height: 170 }} />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Skeleton variant="text" sx={{ width: 200, height: 40 }} />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    marginTop: 2,
                    gap: 1,
                  }}
                >
                  <Skeleton variant="text" sx={{ width: 100, height: 20 }} />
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
                <Skeleton sx={{ width: 200, height: 100 }} />
                <Button>
                  <Skeleton sx={{ width: 100, height: 50 }} />
                </Button>
              </CardActions>
            </Box>
          </Card>
        </Box>
      </Box>
    );
  }

  return (
    <div>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 4,
          marginTop: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            margin: "20px",
            gap: 2,
          }}
        >
          <TuneIcon sx={{ color: colors.primary_dark }} />
          <Box>
            <StateSelect
              countryid={countryid}
              onChange={(e) => {
                setState(e.name);
                setstateid(e.id);
                setPage(1);
              }}
              style={{ fontFamily: fonts.poppins }}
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
              style={{ fontFamily: fonts.poppins }}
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
              sx={{
                background: "transparent",
                backgroundImage: colors.button,
                borderRadius: 6,
              }}
              onClick={handleClearFilter}
              variant="contained"
            >
              <RestartAlt sx={{ size: 200 }} />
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
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <SwapVert
              sx={{ color: colors.primary_dark, width: 24, height: 24 }}
            />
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
              background: colors.background,
              boxShadow: 1,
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
                        backgroundColor: colors.background,
                        opacity: "30%",
                        color: colors.primary_dark,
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
                      color: colors.primary_dark,
                      fontWeight: 600,
                      display: "inline",
                      fontFamily: fonts.poppins,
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
                    sx={{
                      background: colors.primary,
                      color: "black",
                      fontFamily: fonts.poppins,
                    }}
                  />
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <LocationOnIcon
                    sx={{ width: 18, color: colors.primary_dark }}
                  />
                  <Typography
                    sx={{
                      fontSize: size.formLabel,
                      color: colors.primary_dark,
                      fontFamily: fonts.poppins,
                    }}
                  >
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
                    justifyContent: "space-between",
                    marginTop: 2,
                    gap: 1,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 600,
                        color: colors.primary_dark,
                        fontFamily: fonts.poppins,
                      }}
                    >
                      Area:
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: size.formLabel,
                        fontFamily: fonts.poppins,
                        color: colors.primary_dark,
                      }}
                    >
                      {plot.area || "N/A"} Ghuntas
                    </Typography>
                  </Box>
                  <Button
                    onClick={() => handleWishlist(plot._id)}
                    sx={{ minWidth: 0, padding: 0.5 }}
                  >
                    {wishlist?.includes(plot._id) ? (
                      <Favorite sx={{ color: "red" }} /> // Red if plot is in wishlist
                    ) : (
                      <FavoriteBorder sx={{ color: "green" }} /> // Green if plot is not in wishlist
                    )}
                  </Button>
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
                <Typography
                  sx={{
                    fontFamily: fonts.poppins,
                    color: colors.primary_dark,
                    fontWeight: 600,
                  }}
                >
                  ₹{plot.amount || "N/A"}
                </Typography>

                <Button
                  variant="contained"
                  size="small"
                  sx={{ backgroundImage: colors.button }}
                  onClick={handleGetContact}
                >
                  Get Contact
                </Button>
              </CardActions>
            </Box>
          </Card>
        ))}
        <ContactPopup
          open={openPopup}
          onClose={() => {
            setIsChange(!isChange);
            setOpenPopup(false);
            setSelectedPlot(null);
          }}
          contactNumber={selectedPlot?.contactNumber}
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          margin: 4,
        }}
      >
        <Pagination
          count={pageData?.pageCount}
          variant="outlined"
          shape="rounded"
          onChange={handleChange}
          page={page}
        />
      </Box>
    </div>
  );
};

export default Search;
