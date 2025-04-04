/* eslint-disable jsx-a11y/img-redundant-alt */
import React, { useState, useEffect } from "react";
import {
  Box,
  Checkbox,
  FormControl,
  ListItemText,
  Pagination,
  Skeleton,
} from "@mui/material";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import Chip from "@mui/material/Chip";
import { colors, fonts, size } from "../../ColorFont/color";
import Carousel from "react-material-ui-carousel";
import AddPlots from "../../components/AddPlots";
import AddIcon from "@mui/icons-material/Add";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import OutlinedInput from "@mui/material/OutlinedInput";
import TuneIcon from "@mui/icons-material/Tune";
import { CitySelect, StateSelect } from "react-country-state-city";
import {
  Favorite,
  FavoriteBorder,
  RestartAlt,
  SwapVert,
} from "@mui/icons-material";
import { url } from "../../ConstUrl/Url";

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

const ListPlots = ({ userData }) => {
  const role = userData?.role;
  // const URI = `${url}`;
  const [wishlist, setWishlist] = useState([]);

  const [addPlots, setAddPlots] = useState(false);
  const [showBtn, setShowBtn] = useState(true);
  const [showCard, setShowCard] = useState(true);
  const [plots, setPlots] = useState([]);
  const [isSeller, setIsSeller] = useState(false);
  const [isBuyer, setIsBuyer] = useState(false);
  const [filterCategory, setFilterCategory] = useState([]);
  const [countryid, setCountryid] = useState(101);
  const [stateid, setstateid] = useState(0);
  const [state, setState] = useState("");
  const [showDetails, setShowDetails] = useState(false);
  const [search, setSearch] = useState("");
  const [tehsil, setTehsil] = useState("");
  const [page, setPage] = useState(1);
  const [pageData, setPageData] = useState(null);
  const [sortBy, setSortBy] = useState("");
  const [disabledPlots, setDisabledPlots] = useState({});

  const handleClearFilter = (event) => {
    setFilterCategory([]);
    setState("");
    setTehsil("");
    setPage(1);
  };

  const handleAddPlotClick = () => {
    setAddPlots(true);
    setShowBtn(false);
    setShowCard(false);
    setShowDetails(true);
  };

  // Fetch data from the backend
  useEffect(() => {
    // console.log("User Role: ", role);

    //modify when we add some fuctionality in same page for admin
    if (role == "Seller") {
      setIsSeller(true);
    } else if (role == "Buyer") {
      setIsBuyer(true);
    }

    // Construct the URL dynamically
    let URI = `${url}/api/plots?category=${filterCategory.join(",")}&state=${state}&tehsil=${tehsil}&page=${page}&sortby=${sortBy}`;

    // console.log("Url: " + url);
    //filter data according to category
    fetch(URI)
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error("Failed to fetch plots.");
        }
      })
      .then((data) => {
        setPlots(data.paginatedPlots);
        setPageData(data);
        // console.log("Output of API CALL", data);
        const disabledPlotsObj = {};
        data.paginatedPlots.forEach((plot) => {
          disabledPlotsObj[plot._id] = plot.isDisabled;
        });
        setDisabledPlots(disabledPlotsObj);
      })
      .catch((error) => console.error(error));
  }, [filterCategory, state, tehsil, page, sortBy, disabledPlots]);

  // ******for testing purposes ****
  useEffect(() => {
    if (userData?._id) {
      fetch(`${url}/api/user-data/${userData._id}`)
        .then((response) => response.json())
        .then((data) => setWishlist(data.wishlist || []))
        .catch((error) => console.error(error));
    }
  }, [userData]);

  const handleDisable = (plotId, isDisabled) => {
    setDisabledPlots((prevDisabledPlots) => ({
      ...prevDisabledPlots,
      [plotId]: isDisabled,
    }));

    fetch(`${url}/api/plots/${plotId}/disable`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Methods": "PUT",
        "Access-Control-Allow-Origin": "https://krushisetu.com",
      },
      body: JSON.stringify({ isDisabled }),
    })
      .then((response) => response.json())
      .then((data) => console.log(data))
      .catch((error) => console.error(error));
  };

  // ********************

  // delete btn
  // const handleDelete = (id) => {
  //   fetch(`${URI}/api/plots/${id}`, {
  //     method: "DELETE",
  //   })
  //     .then((response) => {
  //       if (response.ok) {
  //         return response.json();
  //       } else {
  //         throw new Error("Failed to delete plot.");
  //       }
  //     })
  //     .then(() => {
  //       console.log("Plot deleted successfully");
  //       setPlots(plots.filter((plot) => plot.id !== id));
  //     })
  //     .catch((error) => console.error(error));
  // };

  // pagination
  const handleChange = (event, value) => {
    setPage(value);

    // console.log("Page changed", value);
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
  const handleSort = (event) => {
    const {
      target: { value },
    } = event;
    setSortBy(value);
    setPage(1);
  };

  if (!pageData) {
    return (
      <>
        <Box sx={{ margin: "20px" }}>
          {isSeller && showBtn && (
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "flex-end",
              }}
            >
              <Button>
                <Skeleton variant="text" sx={{ width: 60, height: 30 }} />
              </Button>
            </Box>
          )}

          {addPlots && (
            <AddPlots
              setShowBtn={setShowBtn}
              setShowCard={setShowCard}
              setAddPlots={setAddPlots}
            />
          )}
        </Box>

        {showCard && (
          <>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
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
                  <Skeleton variant="text" sx={{ width: 200, height: 70 }} />
                </Box>

                <Box>
                  <Skeleton variant="text" sx={{ width: 200, height: 70 }} />
                </Box>

                <Box sx={{ display: "flex", flexDirection: "row" }}>
                  <Skeleton variant="text" sx={{ width: 200, height: 70 }} />
                </Box>
                <Box>
                  <Button>
                    <Skeleton
                      variant="text"
                      sx={{ width: 60, height: 60, borderRadius: 5 }}
                    />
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
                    marginBottom: 3,
                    alignItems: "center",
                    gap: 1.5,
                  }}
                >
                  <Skeleton variant="text" sx={{ width: 200, height: 70 }} />
                </Box>
              </Box>
            </Box>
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
                <Card>
                  <Box>
                    <Skeleton variant="text" sx={{ width: 250, height: 200 }} />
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
                        <Skeleton
                          variant="text"
                          sx={{ width: 200, height: 40 }}
                        />

                        <Skeleton
                          variant="text"
                          sx={{ width: 50, height: 40 }}
                        />
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                        }}
                      >
                        <Skeleton
                          variant="text"
                          sx={{ width: 300, height: 50 }}
                        />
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
                        <Skeleton
                          variant="text"
                          sx={{ width: 80, height: 30 }}
                        />
                        <Skeleton
                          variant="text"
                          sx={{ width: 80, height: 30 }}
                        />
                      </Box>
                    </CardContent>
                    <CardActions
                      sx={{
                        fontWeight: 600,
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                      }}
                    >
                      <Skeleton variant="text" sx={{ width: 50, height: 40 }} />

                      <Button>
                        <Skeleton
                          variant="text"
                          sx={{ width: 100, height: 50 }}
                        />
                      </Button>
                    </CardActions>
                  </Box>
                </Card>
              ))}
            </Box>
          </>
        )}
      </>
    );
  }

  return (
    <>
      <Box sx={{ margin: "20px" }}>
        {isSeller && showBtn && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "flex-end",
            }}
          >
            <Button
              variant="contained"
              sx={{ backgroundImage: colors.button, fontFamily: fonts.poppins }}
              startIcon={<AddIcon />}
              onClick={handleAddPlotClick}
            >
              Add Plot
            </Button>
          </Box>
        )}

        {addPlots && (
          <AddPlots
            setShowBtn={setShowBtn}
            setShowCard={setShowCard}
            setAddPlots={setAddPlots}
          />
        )}
      </Box>

      {showCard && (
        <>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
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
              <Box>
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
                  marginBottom: 3,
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
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 5,
              justifyContent: "center",
              margin: "20px",
              marginTop: 0,
            }}
          >
            {plots.map((plot, index) => (
              <Card
                key={index}
                sx={{
                  width: "30%",
                  borderRadius: "30px",
                  background: colors.background,
                  boxShadow: 10,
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
                            padding: 3,
                          },
                        }}
                      >
                        {plot.photos.map((photo, idx) => (
                          <img
                            key={idx}
                            src={`${url}/${photo}`}
                            alt={`Plot ${index} - Image ${idx}`}
                            style={{
                              width: "100%",
                              height: "200px",
                              objectFit: "cover",
                              borderRadius: "30px",
                              padding: "16px",
                            }}
                          />
                        ))}
                      </Carousel>
                    ) : (
                      <img
                        src={`${url}/${plot.photos[0]}`}
                        alt={`Plot ${index} - Image`}
                        style={{
                          width: "100%",
                          height: "200px",
                          objectFit: "cover",
                          borderRadius: "30px",
                          padding: "16px",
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
                        borderRadius: "30px",
                        padding: "16px",
                      }}
                    />
                  )}

                  <Box
                    sx={{
                      position: "absolute",
                      zIndex: 10,
                      top: 15,
                      right: 15,
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      padding: 1,
                    }}
                  >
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
                          fontFamily: fonts.poppins,
                          fontSize: size.title,
                        }}
                      >
                        {plot.category.map((category, i) => {
                          return (
                            <>
                              {category}
                              {i < plot.category.length - 1 && ", "}{" "}
                            </>
                          );
                        })}
                      </Typography>
                    </Box>

                    <Box>
                      <Typography
                        sx={{
                          fontFamily: fonts.poppins,
                          fontWeight: 600,
                          fontSize: size.formLabel,
                        }}
                      >
                        Address:
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: 12,
                          fontFamily: fonts.poppins,
                          marginLeft: 1,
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
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "center",
                          marginTop: 1,
                          gap: 1,
                        }}
                      >
                        <Typography
                          sx={{
                            fontWeight: 600,
                            fontFamily: fonts.poppins,
                            fontSize: size.formLabel,
                          }}
                        >
                          Area:
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: 12,
                            fontFamily: fonts.poppins,
                          }}
                        >
                          {plot.area || "N/A"} Ghuntas
                        </Typography>
                      </Box>
                      <Box sx={{ marginTop: 1 }}>
                        <Typography
                          sx={{
                            fontFamily: fonts.poppins,
                            color: colors.primary_dark,
                            fontWeight: 600,
                            fontSize: 30,
                          }}
                        >
                          ₹{plot.amount || "N/A"}
                        </Typography>
                      </Box>
                      <Button
                        onClick={() =>
                          handleDisable(plot._id, !plot.isDisabled)
                        }
                        variant="contained"
                        sx={{
                          backgroundImage: colors.button,
                          fontFamily: fonts.poppins,
                        }}
                      >
                        {plot.isDisabled ? "Enable Plot" : "Disable Plot"}
                      </Button>
                    </Box>
                  </CardContent>
                </Box>
              </Card>
            ))}
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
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
        </>
      )}
    </>
  );
};

export default ListPlots;
