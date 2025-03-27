/* eslint-disable jsx-a11y/img-redundant-alt */
import React, { useState, useEffect } from "react";
import {
  Box,
  Checkbox,
  Divider,
  Fade,
  FormControl,
  Grid,
  ListItemText,
  Pagination,
  Paper,
  Popper,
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
  Tune,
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
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [open, setOpen] = React.useState(false);
  const [placement, setPlacement] = React.useState();
  const [selectedCategory, setSelectedCategory] = useState(""); // Selected category
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [filterSubCategory, setFilterSubCategory] = useState([]);
  const handleCancel = () => {
    setOpen(false); // Assuming 'open' is a state variable controlling the modal visibility
  };
  const [showResult, setShowResult] = useState(false);
  const [subCategories, setSubCategories] = useState([]);
  const [categories, setCategories] = useState([]); // To store
  useEffect(() => {
    // ***********************Local Server***********************

    // fetch(`http://localhost:5000/api/get-categories`)

    // ***********************Live Server***********************

    fetch(`${url}/api/get-categories`)
      .then((response) => response.json())
      .then((data) => {
        setCategories(data);
      })
      .catch((error) => console.error(error));
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      const category = categories.find(
        (category) => category.categoryType === selectedCategory
      );
      if (category) {
        setSubCategories(category.subCategories);
      }
    }
  }, [selectedCategory]);
  const handleShowResult = () => {
    setShowResult(true);

    if (selectedCategory && selectedSubCategory) {
      setFilterCategory([selectedCategory]);
      setFilterSubCategory(selectedSubCategory);
    } else if (selectedCategory) {
      setFilterCategory([selectedCategory]);
    } else if (selectedSubCategory) {
      setFilterSubCategory(selectedSubCategory);
    }
    setPage(1);
  };
  const handleClearFilter = (event) => {
    setShowResult(true);

    setFilterCategory([]);
    setFilterSubCategory([]);
    setState("");
    setTehsil("");
    setSelectedCategory("");
    setSelectedSubCategory("");
    setPage(1);
    // setSortBy("");
  };
  const handleClick = (newPlacement) => (event) => {
    setAnchorEl(event.currentTarget);
    setOpen((prev) => placement !== newPlacement || !prev);
    setPlacement(newPlacement);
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
    let URI = `${url}/api/plots?category=${filterCategory.join(",")}&subCategory=${filterSubCategory}&state=${state}&tehsil=${tehsil}&page=${page}&sortby=${sortBy}`;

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
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              marginBottom: 4,
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                margin: "14px",
                gap: 2,
              }}
            >
              <Popper
                // Note: The following zIndex style is specifically for documentation purposes and may not be necessary in your application.
                sx={{ zIndex: 1200 }}
                open={open}
                anchorEl={anchorEl}
                placement={placement}
                transition
              >
                {({ TransitionProps }) => (
                  <Fade {...TransitionProps} timeout={350}>
                    <Paper elevation={20}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          flexDirection: "column",
                        }}
                      >
                        {/* ... your existing filter/sort select and button components */}
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            margin: "14px",
                            gap: 2,
                            // marginBottom: 5,
                          }}
                        >
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "row",
                              alignItems: "center",
                              gap: 20,
                            }}
                          >
                            <Typography
                              onClick={handleCancel}
                              sx={{
                                cursor: "pointer",
                                fontFamily: fonts.poppins,
                                fontWeight: 600,
                                color: colors.primary_dark,
                              }}
                            >
                              Cancel
                            </Typography>
                            <Typography
                              sx={{
                                cursor: "pointer",
                                fontFamily: fonts.poppins,
                                fontWeight: 600,
                                color: colors.primary_dark,
                              }}
                              onClick={handleClearFilter}
                            >
                              Reset
                            </Typography>
                          </Box>
                          <Divider flexItem />

                          <Box>
                            <Typography sx={{ fontFamily: fonts.poppins }}>
                              {" "}
                              Select State
                            </Typography>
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
                            <Typography sx={{ fontFamily: fonts.poppins }}>
                              Select State
                            </Typography>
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

                          {/* Category */}
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              width: "48%",
                            }}
                          >
                            <Typography sx={{ fontFamily: fonts.poppins }}>
                              Category
                            </Typography>
                            <FormControl size="small">
                              <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={selectedCategory}
                                onChange={(event) =>
                                  setSelectedCategory(event.target.value)
                                }
                              >
                                {categories.map((category) => (
                                  <MenuItem
                                    key={category._id}
                                    value={category.categoryType}
                                  >
                                    {category.categoryType}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          </Box>

                          {/* Sub Category */}
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              width: "48%",
                            }}
                          >
                            <Typography sx={{ fontFamily: fonts.poppins }}>
                              Sub Category
                            </Typography>
                            <FormControl size="small">
                              <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={selectedSubCategory}
                                onChange={(event) =>
                                  setSelectedSubCategory(event.target.value)
                                }
                              >
                                {subCategories.map((subcategory) => (
                                  <MenuItem
                                    key={subcategory}
                                    value={subcategory}
                                  >
                                    {subcategory}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          </Box>

                          <Box
                            sx={{ display: "flex", flexDirection: "column" }}
                          >
                            <Typography sx={{ fontFamily: fonts.poppins }}>
                              Sort By
                            </Typography>
                            <FormControl size="small" sx={{ width: 200 }}>
                              <Select
                                labelId="demo-simple-select-label"
                                id="demo-simple-select"
                                value={sortBy}
                                onChange={handleSort}
                                placeHolder="Select"
                              >
                                <MenuItem value={""}>Default</MenuItem>
                                <MenuItem value={"area"}>
                                  Area:Low To High
                                </MenuItem>
                                <MenuItem value={"-area"}>
                                  Area:High To Low{" "}
                                </MenuItem>
                                <MenuItem value={"amount"}>
                                  Amount: Low To High
                                </MenuItem>
                                <MenuItem value={"-amount"}>
                                  Amount: High To Low{" "}
                                </MenuItem>
                              </Select>
                            </FormControl>
                          </Box>
                          <Box>
                            <Button
                              variant="contaied"
                              size="small"
                              sx={{
                                fontFamily: fonts.poppins,
                                backgroundImage: colors.button,
                                color: "white",
                                width: 250,
                                marginTop: 3,
                              }}
                              onClick={handleShowResult}
                            >
                              Show Result
                            </Button>
                          </Box>
                        </Box>
                      </Box>
                    </Paper>
                  </Fade>
                )}
              </Popper>

              <Grid container sx={{ justifyContent: "center" }}>
                <Grid item>
                  <Box
                    sx={{ display: "flex", flexDirection: "row", gap: 0.5 }}
                    onClick={handleClick("bottom-end")}
                  >
                    <Tune
                      sx={{ color: colors.primary_dark, cursor: "pointer" }}
                    />
                    <Typography
                      sx={{
                        fontFamily: fonts.poppins,
                        fontWeight: 600,
                        color: colors.primary_dark,
                        cursor: "pointer",
                      }}
                    >
                      Filter
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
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
             <Box sx={{ margin: "14px" }}>
             {/* For desktop view - grid layout */}
             <Box sx={{ display: { xs: "none", md: "flex" }, flexWrap: "wrap", gap: 4 }}>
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
                              opacity: "50%",
                              color: colors.primary_dark,
                              padding: 5,
                              marginInline: 20,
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
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "flex-end",
                          }}
                        >
                          <Button
                            onClick={() =>
                              handleDisable(plot._id, !plot.isDisabled)
                            }
                            variant="contained"
                            sx={{
                              backgroundImage: plot.isDisabled
                                ? "#49a74c"
                                : colors.primary_dark,
  
                              // backgroundImage: colors.button,
                              fontFamily: fonts.poppins,
                            }}
                          >
                            {plot.isDisabled ? "Enable Plot" : "Disable Plot"}
                          </Button>
                        </Box>
                      </Box>
                    </CardContent>
                  </Box>
                </Card>
               ))}
             </Box>
           
             {/* For mobile view - slider */}
             <Box sx={{ display: { xs: "block", md: "none" }, width: "100%", py: 2 }}>
               <Slider
                 slidesToShow={1}
                 slidesToScroll={1}
                 infinite={false}
                 arrows={true}
                 dots={true}
                 responsive={[
                   {
                     breakpoint: 600,
                     settings: {
                       slidesToShow: 1,
                       slidesToScroll: 1
                     }
                   }
                 ]}
                 sx={{
                   ".slick-slide": {
                     padding: "0 8px",
                     boxSizing: "border-box"
                   },
                   ".slick-list": {
                     margin: "0 -8px"
                   }
                 }}
               >
                 {plots.map((plot, index) => (
                   <Box key={index} sx={{ px: 1 }}>
                     <Card
                       sx={{
                         borderRadius: "30px",
                         background: colors.background,
                         boxShadow: 10,
                         width: "100%",
                         mx: "auto"
                       }}
                     >
                       {/* Mobile-optimized card content */}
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
                                   opacity: "50%",
                                   color: colors.primary_dark,
                                   padding: 5,
                                   marginInline: 10, // Reduced margin for mobile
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
                                     height: "180px", // Slightly reduced height for mobile
                                     objectFit: "cover",
                                     borderRadius: "30px 30px 0 0", // Only round top corners
                                     padding: "8px", // Reduced padding for mobile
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
                                 height: "180px",
                                 objectFit: "cover",
                                 borderRadius: "30px 30px 0 0",
                                 padding: "8px",
                               }}
                             />
                           )
                         ) : (
                           <img
                             src="default/default.png"
                             alt="Default Placeholder"
                             style={{
                               width: "100%",
                               height: "180px",
                               objectFit: "cover",
                               borderRadius: "30px 30px 0 0",
                               padding: "8px",
                             }}
                           />
                         )}
           
                         <Box
                           sx={{
                             position: "absolute",
                             zIndex: 10,
                             top: 8, // Adjusted for mobile
                             right: 8, // Adjusted for mobile
                             display: "flex",
                             flexDirection: "row",
                             alignItems: "center",
                             padding: 0.5, // Reduced padding
                           }}
                         >
                           <Chip
                             size="small"
                             label="For Sale"
                             sx={{
                               background: colors.primary,
                               color: "black",
                               fontFamily: fonts.poppins,
                               fontSize: "0.7rem", // Smaller font for mobile
                             }}
                           />
                         </Box>
                       </Box>
           
                       <Box>
                         <CardContent sx={{ padding: 2 }}> {/* Reduced padding */}
                           <Box
                             sx={{
                               display: "flex",
                               flexDirection: "row",
                               alignItems: "center",
                               justifyContent: "space-between",
                               marginBottom: 1, // Reduced margin
                             }}
                           >
                             <Typography
                               sx={{
                                 color: colors.primary_dark,
                                 fontWeight: 600,
                                 fontFamily: fonts.poppins,
                                 fontSize: size.mobileTitle, // Mobile-specific size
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
                                 fontSize: size.mobileFormLabel, // Mobile-specific size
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
                                 fontSize: "0.75rem", // Smaller font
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
                               flexDirection: "column", // Stack vertically on mobile
                               gap: 1,
                               marginTop: 1,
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
                                   fontFamily: fonts.poppins,
                                   fontSize: size.mobileFormLabel,
                                 }}
                               >
                                 Area:
                               </Typography>
                               <Typography
                                 sx={{
                                   fontSize: "0.75rem",
                                   fontFamily: fonts.poppins,
                                 }}
                               >
                                 {plot.area || "N/A"} Ghuntas
                               </Typography>
                             </Box>
                             
                             <Typography
                               sx={{
                                 fontFamily: fonts.poppins,
                                 color: colors.primary_dark,
                                 fontWeight: 600,
                                 fontSize: "1.5rem", // Reduced size
                               }}
                             >
                               ₹{plot.amount || "N/A"}
                             </Typography>
                             
                             <Button
                               onClick={() => handleDisable(plot._id, !plot.isDisabled)}
                               variant="contained"
                               fullWidth // Full width on mobile
                               sx={{
                                 backgroundImage: plot.isDisabled
                                   ? "#49a74c"
                                   : colors.primary_dark,
                                 fontFamily: fonts.poppins,
                                 fontSize: "0.8rem", // Smaller font
                                 padding: "6px 12px", // Smaller button
                                 mt: 1
                               }}
                             >
                               {plot.isDisabled ? "Enable Plot" : "Disable Plot"}
                             </Button>
                           </Box>
                         </CardContent>
                       </Box>
                     </Card>
                   </Box>
                 ))}
               </Slider>
             </Box>
           </Box>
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
